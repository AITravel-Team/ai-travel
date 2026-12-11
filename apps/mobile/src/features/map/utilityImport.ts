import {validMapCoordinates,type MapPoint} from './mapModel';
export type UtilityKind='hospital'|'police'|'pharmacy';
export interface UtilityPoint extends MapPoint {utilityKind:UtilityKind;sourceId:string;sourceUrl:string;hasName:boolean;phone:string|null;hours:string|null;website:string|null;emergency:string|null;coordinateBasis:'center'|'point';verificationStatus:'unverified';}
export const utilityLabels:Record<UtilityKind,string>={hospital:'Cơ sở y tế',police:'Công an',pharmacy:'Nhà thuốc'};
export const utilitySymbols:Record<UtilityKind,string>={hospital:'YT',police:'CA',pharmacy:'NT'};
export function importUtilities(value:unknown){
 const root=value as any;if(root?.type!=='FeatureCollection'||!Array.isArray(root.features))throw Error('UTILITY_GEOJSON_INVALID');
 const points:UtilityPoint[]=[],review:{sourceId:string;reason:string}[]=[],seen=new Set<string>();
 const text=(v:unknown)=>typeof v==='string'&&v.trim()?v.trim():null;
 for(const feature of root.features){
  const p=feature?.properties??{},id=text(p['@id'])??text(feature?.id),kind=p.amenity as UtilityKind;
  const coords=feature?.geometry?.coordinates,gps=Array.isArray(coords)?{lng:coords[0],lat:coords[1]}:null;
  const reject=(reason:string)=>review.push({sourceId:id??'missing-id',reason});
  if(!id||!/^(node|way|relation)\/\d+$/.test(id)){reject('INVALID_ID');continue;}
  if(seen.has(id)){reject('DUPLICATE_OSM_ID');continue;}seen.add(id);
  if(!Object.hasOwn(utilityLabels,kind)){reject('UNSUPPORTED_CATEGORY');continue;}
  if(feature.geometry?.type!=='Point'||!validMapCoordinates(gps)){reject('INVALID_GPS');continue;}
  const name=text(p['name:vi'])??text(p.name);
  if(name&&/bãi\s*đậu\s*xe|bãi\s*đỗ\s*xe|parking/i.test(name)){reject('NAME_CATEGORY_CONFLICT');continue;}
  if(name&&/lang co|lăng cô/i.test(name)){reject('OUTSIDE_DANANG_HOIAN_NAMED_LOCATION');continue;}
  const street=[text(p['addr:housenumber']),text(p['addr:street'])].filter(Boolean).join(' ');
  const address=[street,...['addr:subdistrict','addr:district','addr:city','addr:province'].map(k=>text(p[k]))].filter(Boolean).join(', ');
  points.push({key:'utility:'+id,poiId:'utility:'+id,sourceId:id,sourceUrl:'https://www.openstreetmap.org/'+id,name:name??utilityLabels[kind]+' · chưa có tên',hasName:!!name,region:'Theo tập tin tiện ích',category:utilityLabels[kind],utilityKind:kind,address,coordinates:gps,order:points.length+1,dayIndex:null,phone:text(p['contact:phone'])??text(p.phone),hours:text(p.opening_hours),website:text(p['contact:website'])??text(p.website),emergency:text(p.emergency),coordinateBasis:p['@geometry']==='center'?'center':'point',verificationStatus:'unverified'});
 }
 return {points,review,source:{generator:text(root.generator),timestamp:text(root.timestamp),copyright:text(root.copyright)},inputCount:root.features.length};
}
