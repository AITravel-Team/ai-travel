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
