import {validMapCoordinates,type MapPoint,type MapPath} from './mapModel';
export type RoutingMode='car'|'foot';
export interface RouteLeg {fromKey:string;toKey:string;dayIndex:number;distanceMeters:number|null;durationSeconds:number|null;error?:string;}
export interface RouteResult {requestKey:string;legs:RouteLeg[];paths:MapPath[];fetchedAt:string;mode:RoutingMode;provider:string;complete:boolean;distanceMeters:number|null;durationSeconds:number|null;}
const PROVIDER='FOSSGIS / OSRM';
export function initialRoutingMode(transport?:string):RoutingMode|null{return transport==='Ô tô'?'car':transport==='Đi bộ'?'foot':null;}
export function routeKey(points:readonly MapPoint[],mode:RoutingMode){return JSON.stringify([mode,points.map(p=>[p.key,p.dayIndex,p.coordinates])]);}
export function routingPairs(points:readonly MapPoint[]){return points.slice(1).flatMap((to,i)=>{const from=points[i]!;return from.dayIndex!==null&&from.dayIndex===to.dayIndex?[{from,to}]:[];});}
export function routeUrl(from:MapPoint,to:MapPoint,mode:RoutingMode){if(!['car','foot'].includes(mode))throw Error('MODE_UNSUPPORTED');if(!validMapCoordinates(from.coordinates)||!validMapCoordinates(to.coordinates))throw Error('GPS_MISSING');return `https://routing.openstreetmap.de/routed-${mode}/route/v1/${mode==='car'?'driving':'foot'}/${from.coordinates.lng},${from.coordinates.lat};${to.coordinates.lng},${to.coordinates.lat}?overview=full&geometries=geojson&steps=true&alternatives=false&generate_hints=false&radiuses=500;500`;}
function numeric(v:unknown):v is number{return typeof v==='number'&&Number.isFinite(v)&&v>=0;}
export function parseRoute(value:unknown){
 const v=value as any;if(v?.code==='NoRoute')throw Error('NO_ROUTE');if(v?.code==='NoSegment')throw Error('NO_SEGMENT');
 const route=v?.routes?.[0],coords=route?.geometry?.coordinates;
 if(route?.legs?.some((leg:any)=>leg.steps?.some((step:any)=>step.mode==='ferry')))throw Error('FERRY_UNSUPPORTED');
 if(Array.isArray(v?.waypoints)&&v.waypoints.some((p:any)=>numeric(p.distance)&&p.distance>500))throw Error('SNAP_TOO_FAR');
 if(v?.code!=='Ok'||route?.geometry?.type!=='LineString'||!numeric(route.distance)||!numeric(route.duration)||!Array.isArray(coords)||coords.length<2||coords.length>50000||!coords.every((p:any)=>Array.isArray(p)&&p.length===2&&validMapCoordinates({lat:p[1],lng:p[0]}))||!Array.isArray(route.legs)||route.legs.length!==1||!Array.isArray(route.legs[0]?.steps)||!route.legs[0].steps.length||!Array.isArray(v.waypoints)||v.waypoints.length!==2||!v.waypoints.every((p:any)=>numeric(p.distance)&&p.distance<=500))throw Error('RESPONSE_INVALID');
 return {distanceMeters:route.distance as number,durationSeconds:route.duration as number,points:coords.map((p:number[])=>({lat:p[1]!,lng:p[0]!}))};
}
/** A single installation serializes all requests; public service is dev/review only, never auto-enabled in production. */
export function createRoutingClient(options:{fetcher?:typeof fetch;intervalMs?:number;timeoutMs?:number;headers?:Record<string,string>}={}){
 const fetcher=options.fetcher??fetch;let queue=Promise.resolve(),lastStart=0;
 const wait=(ms:number,signal:AbortSignal)=>new Promise<void>((resolve,reject)=>{if(signal.aborted){reject(Error('CANCELLED'));return;}const done=()=>{clearTimeout(timer);signal.removeEventListener('abort',cancel);resolve();};const cancel=()=>{clearTimeout(timer);signal.removeEventListener('abort',cancel);reject(Error('CANCELLED'));};const timer=setTimeout(done,ms);signal.addEventListener('abort',cancel,{once:true});});
 async function request(url:string,signal:AbortSignal){
  const before=queue;let release!:()=>void;queue=new Promise<void>(resolve=>release=resolve);
  try{await before;await wait(Math.max(0,(options.intervalMs??1100)-(Date.now()-lastStart)),signal);lastStart=Date.now();
   const controller=new AbortController();let rejectDeadline!:(e:Error)=>void;const deadline=new Promise<never>((_,reject)=>rejectDeadline=reject);const abort=()=>{controller.abort();rejectDeadline(Error('CANCELLED'));};signal.addEventListener('abort',abort,{once:true});const timer=setTimeout(()=>{controller.abort();rejectDeadline(Error('TIMEOUT'));},options.timeoutMs??15000);
   try{if(signal.aborted)abort();const response=await Promise.race([fetcher(url,{signal:controller.signal,headers:options.headers,referrerPolicy:'strict-origin-when-cross-origin'}),deadline]);if(response.status===429)throw Error('RATE_LIMIT');if(!response.ok){if(response.status>=500)throw Error('UPSTREAM_TEMPORARY');let body:any;try{body=await Promise.race([response.json(),deadline]);}catch{throw Error('UPSTREAM_REJECTED');}if(body?.code==='NoRoute')throw Error('NO_ROUTE');if(body?.code==='NoSegment')throw Error('NO_SEGMENT');throw Error('UPSTREAM_REJECTED');}return parseRoute(await Promise.race([response.json(),deadline]));}finally{clearTimeout(timer);signal.removeEventListener('abort',abort);}
  }finally{release();}
 }
 return {async route(points:readonly MapPoint[],mode:RoutingMode,signal:AbortSignal,retry?:{previous:RouteResult;fromKey:string;toKey:string}):Promise<RouteResult>{
  const requestKey=routeKey(points,mode),pairs=routingPairs(points);
  if(retry&&(retry.previous.requestKey!==requestKey||!pairs.some(p=>p.from.key===retry.fromKey&&p.to.key===retry.toKey)))throw Error('RETRY_INPUT_CHANGED');
  const legs:RouteLeg[]=[],paths:MapPath[]=[];
  for(const {from,to} of pairs){
   if(retry&&(from.key!==retry.fromKey||to.key!==retry.toKey)){
    const old=retry.previous.legs.find(l=>l.fromKey===from.key&&l.toKey===to.key);
    if(!old)throw Error('RETRY_INPUT_CHANGED');legs.push({...old});paths.push(...retry.previous.paths.filter(p=>p.fromKey===from.key&&p.toKey===to.key));continue;
   }
   if(signal.aborted)throw Error('CANCELLED');const base={fromKey:from.key,toKey:to.key,dayIndex:from.dayIndex!};
   if(!validMapCoordinates(from.coordinates)||!validMapCoordinates(to.coordinates)){legs.push({...base,distanceMeters:null,durationSeconds:null,error:'GPS_MISSING'});continue;}
   let success=false,lastError='NETWORK_ERROR';for(let attempt=0;attempt<2&&!success;attempt++){
    try{const route=await request(routeUrl(from,to,mode),signal);if(signal.aborted)throw Error('CANCELLED');legs.push({...base,distanceMeters:route.distanceMeters,durationSeconds:route.durationSeconds});paths.push({fromKey:from.key,toKey:to.key,dayIndex:from.dayIndex!,points:route.points,kind:'road'});success=true;}
    catch(error){lastError=error instanceof Error?error.message:'NETWORK_ERROR';if(signal.aborted||lastError==='CANCELLED')throw Error('CANCELLED');if(!['TIMEOUT','UPSTREAM_TEMPORARY','NETWORK_ERROR','Failed to fetch','Network request failed','fetch failed'].includes(lastError))break;}
   }
   if(!success)legs.push({...base,distanceMeters:null,durationSeconds:null,error:lastError});
  }
  const complete=legs.every(l=>l.distanceMeters!==null&&l.durationSeconds!==null);
  return {requestKey,legs,paths,complete,fetchedAt:new Date().toISOString(),mode,provider:PROVIDER,distanceMeters:complete?legs.reduce((s,l)=>s+l.distanceMeters!,0):null,durationSeconds:complete?legs.reduce((s,l)=>s+l.durationSeconds!,0):null};
 }};
}

export function routeErrorMessage(error?:string){
 switch(error){
  case 'GPS_MISSING':return 'Một trong hai điểm chưa có tọa độ hợp lệ.';
  case 'NO_ROUTE':return 'Dịch vụ không tìm được tuyến phù hợp giữa hai điểm.';
  case 'NO_SEGMENT':return 'Không tìm thấy đường phù hợp gần tọa độ một trong hai điểm.';
  case 'SNAP_TOO_FAR':return 'Đường gần nhất cách điểm tham quan quá 500 m; chưa dùng tuyến này.';
  case 'FERRY_UNSUPPORTED':return 'Tuyến có chặng phà hoặc đường biển, chưa được hỗ trợ.';
  case 'TIMEOUT':return 'Dịch vụ phản hồi quá lâu; hãy thử lại chặng này.';
  case 'RATE_LIMIT':return 'Dịch vụ đang giới hạn lượt gọi; hãy chờ rồi thử lại.';
  case 'UPSTREAM_TEMPORARY':return 'Dịch vụ tuyến đường đang tạm lỗi; hãy thử lại.';
  case 'UPSTREAM_REJECTED':return 'Dịch vụ không chấp nhận yêu cầu tuyến này.';
  case 'RESPONSE_INVALID':return 'Dịch vụ trả kết quả thiếu hoặc không hợp lệ.';
  default:return 'Chưa kết nối được dịch vụ tuyến đường; kiểm tra mạng rồi thử lại.';
 }
}

/** Only the route requested for the trip mode and the exact adjacent pair can check a gap. */
export function scheduledLegSeconds(result:RouteResult|undefined,points:readonly MapPoint[],from:MapPoint,transport?:string){
 const mode=initialRoutingMode(transport);
 if(!result || !mode || mode!==result.mode || result.provider!==PROVIDER || result.requestKey!==routeKey(points,mode))return null;
 const pair=routingPairs(points).find(p=>p.from.key===from.key);
 if(!pair || !validMapCoordinates(pair.from.coordinates) || !validMapCoordinates(pair.to.coordinates))return null;
 const leg=result.legs.find(l=>l.dayIndex===from.dayIndex && l.fromKey===from.key && l.toKey===pair.to.key);
 return leg && !leg.error && leg.durationSeconds!==null && Number.isFinite(leg.durationSeconds) && leg.durationSeconds>=0 ? leg.durationSeconds : null;
}
