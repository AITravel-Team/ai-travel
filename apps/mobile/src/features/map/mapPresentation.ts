import type {DiscoveryPoi} from '../discovery/discoveryContent';
import {presentDiscoveryPlace} from '../discovery/discoveryPresentation';
import type {MapPoint} from './mapModel';
export function mapPoiDetails(poi:DiscoveryPoi){
 const place=presentDiscoveryPlace(poi),snapshot=poi.catalogSnapshot;
 const free=!!snapshot?.costItems.length&&snapshot.costItems.every(c=>c.lowVnd===0&&c.highVnd===0)&&!place.priceText.startsWith('Chưa');
 return {...place,priceText:free?'Miễn phí'+(snapshot!.costItems.some(c=>c.evidence.status==='estimated')?' · ước tính':''):place.priceText==='Chưa có thông tin giá'?'Chưa có thông tin giá vé':place.priceText,
 costNotes:snapshot?[...snapshot.costCoverage.included.map(x=>'Bao gồm: '+x),...snapshot.costCoverage.excluded.map(x=>'Không gồm: '+x),...snapshot.costCoverage.unknown.map(x=>'Chưa rõ: '+x),...snapshot.costItems.filter(c=>c.basis==='group'&&c.maxGroupSize).map(c=>'Áp dụng nhóm tối đa '+c.maxGroupSize+' người')]:[]};
}
export function mapDayColor(day:number|null,colors:readonly string[]){return colors[day===null?0:Math.abs(day-1)%colors.length]!;}
export function sheetDetents(height:number,fontScale:number){const peek=Math.min(height,Math.max(176,128*fontScale));return [peek,Math.max(peek,height*.5),Math.max(peek,height-48)] as const;}
export function nearestDetent(values:readonly number[],height:number){return values.reduce((best,value,index)=>Math.abs(value-height)<Math.abs(values[best]!-height)?index:best,0);}
export function routeLegLabel(meters:number,seconds:number){return `${meters<1000?Math.round(meters)+' m':(meters/1000).toLocaleString('vi-VN',{maximumFractionDigits:1})+' km'} · khoảng ${Math.max(1,Math.round(seconds/60))} phút`;}
export function stopTime(point:MapPoint){return point.start&&point.end?`${point.start}–${point.end}`:'Chưa có giờ tham quan trong lịch';}

export function transferNote(end?:string|null,start?:string|null,seconds?:number|null){
 const minutes=(time?:string|null)=>{
   if(!time || !/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(time)) return null;
   return Number(time.slice(0,2))*60+Number(time.slice(3));
 };
 const from=minutes(end),to=minutes(start);
 if(from===null || to===null || seconds==null || !Number.isFinite(seconds) || seconds<0)
   return 'Chưa đủ dữ liệu để đối chiếu thời gian chuyển điểm.';
 const gap=to-from;
 if(gap<0) return 'Hai điểm bị trùng giờ. Hãy xem lại lịch.';
 const short=Math.ceil((seconds+10*60-gap*60)/60);
 return short>0 ? 'Thiếu khoảng '+short+' phút khi cộng 10 phút dự phòng. Hãy xem lại lịch.'
   : 'Khoảng chuyển điểm '+gap+' phút, đủ theo ước tính gồm 10 phút dự phòng.';
}
