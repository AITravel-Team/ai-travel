export interface LocationFix {lat:number;lng:number;accuracyMeters:number|null;timestamp:number;}
export type LocationState={status:'idle'}|{status:'requesting'}|{status:'locating'}|{status:'ready';fix:LocationFix}|{status:'denied';canAskAgain:boolean}|{status:'error';code:'services-off'|'unavailable'|'timeout'|'unsupported'|'insecure'};
export interface LocationPort {authorize():Promise<{proceed:boolean;canAskAgain:boolean}>;servicesEnabled():Promise<boolean>;position():Promise<LocationFix>;}
export class MapLocationError extends Error {constructor(readonly code:'denied'|'services-off'|'unavailable'|'timeout'|'unsupported'|'insecure',readonly canAskAgain=false){super(code);}}
export function validLocationFix(fix:LocationFix,now=Date.now()){
 return Number.isFinite(fix.lat)&&Math.abs(fix.lat)<=85&&Number.isFinite(fix.lng)&&Math.abs(fix.lng)<=180&&Number.isFinite(fix.timestamp)&&Math.abs(now-fix.timestamp)<=120000&&(fix.accuracyMeters===null||(Number.isFinite(fix.accuracyMeters)&&fix.accuracyMeters>=0));
}
export async function requestMapLocation(port:LocationPort,signal:AbortSignal,emit:(state:LocationState)=>void,timeoutMs=15000){
 const wait=<T,>(work:Promise<T>,timeout?:number)=>new Promise<T>((resolve,reject)=>{
  let timer:ReturnType<typeof setTimeout>|undefined;
  const clean=()=>{if(timer)clearTimeout(timer);signal.removeEventListener('abort',abort);};
  const abort=()=>{clean();reject(Error('CANCELLED'));};
  if(signal.aborted){reject(Error('CANCELLED'));return;}
  signal.addEventListener('abort',abort,{once:true});
  if(timeout!==undefined)timer=setTimeout(()=>{clean();reject(new MapLocationError('timeout'));},timeout);
  work.then(value=>{clean();resolve(value);},error=>{clean();reject(error);});
 });
 try{
  if(signal.aborted)return;emit({status:'requesting'});if(signal.aborted)return;
  const permission=await wait(port.authorize());if(signal.aborted)return;
  if(!permission.proceed){emit({status:'denied',canAskAgain:permission.canAskAgain});return;}
  if(!await wait(port.servicesEnabled(),timeoutMs)){if(!signal.aborted)emit({status:'error',code:'services-off'});return;}
  if(signal.aborted)return;emit({status:'locating'});if(signal.aborted)return;
  const fix=await wait(port.position(),timeoutMs);if(signal.aborted)return;
  if(!validLocationFix(fix))throw new MapLocationError('unavailable');
  emit({status:'ready',fix:{...fix}});
 }catch(error){if(signal.aborted)return;if(error instanceof MapLocationError&&error.code==='denied')emit({status:'denied',canAskAgain:error.canAskAgain});else emit({status:'error',code:error instanceof MapLocationError&&error.code!=='denied'?error.code:'unavailable'});}
}
export function locationMessage(state:LocationState){
 if(state.status==='idle')return 'Chỉ dùng vị trí khi bạn bấm; vị trí gần đúng là đủ. Không theo dõi nền.';
 if(state.status==='requesting')return 'Đang kiểm tra quyền vị trí…';
 if(state.status==='locating')return 'Đang lấy vị trí hiện tại…';
 if(state.status==='denied')return 'Chưa được phép dùng vị trí. Bạn vẫn có thể tìm địa điểm và xem lịch trình.';
 if(state.status==='ready')return 'Vị trí lúc '+new Date(state.fix.timestamp).toLocaleTimeString('vi-VN')+' · '+(state.fix.accuracyMeters===null?'chưa rõ sai số. Không cập nhật liên tục.':`sai số khoảng ${Math.round(state.fix.accuracyMeters).toLocaleString('vi-VN')} m. Không cập nhật liên tục.`);
 return ({'services-off':'Dịch vụ vị trí đang tắt. Bật Vị trí trong cài đặt thiết bị rồi thử lại.',unavailable:'Chưa xác định được vị trí. Di chuyển tới nơi thoáng hơn rồi thử lại.',timeout:'Lấy vị trí quá lâu. Hãy thử lại; danh sách địa điểm vẫn dùng được.',unsupported:'Thiết bị hoặc trình duyệt này chưa hỗ trợ lấy vị trí.',insecure:'Trình duyệt cần HTTPS hoặc localhost để dùng vị trí.'})[state.code];
}

/** Wait only for the native permission sheet to return foreground; never start GPS in background. */
export function waitLocationForeground(active:()=>boolean,subscribe:(changed:()=>void)=>()=>void,signal:AbortSignal,timeoutMs=1500):Promise<boolean>{
 if(signal.aborted)return Promise.resolve(false);if(active())return Promise.resolve(true);
 return new Promise(resolve=>{
  let unsubscribe=()=>{},timer:ReturnType<typeof setTimeout>|undefined,finished=false;
  const done=(result:boolean)=>{if(finished)return;finished=true;if(timer)clearTimeout(timer);unsubscribe();signal.removeEventListener('abort',abort);resolve(result);};
  const changed=()=>{if(active())done(true);};const abort=()=>done(false);
  unsubscribe=subscribe(changed);signal.addEventListener('abort',abort,{once:true});timer=setTimeout(()=>done(false),timeoutMs);if(signal.aborted)abort();else changed();
 });
}
