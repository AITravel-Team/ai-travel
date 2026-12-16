import type {LocationFix} from './location';
import type {MapPoint,MapPath} from './mapModel';
export type MapStatus='loading'|'ready'|'error';
export interface MapCanvasProps {points:readonly MapPoint[];paths:readonly MapPath[];selectedKey:string|null;bottomInset:number;fitRequest:number;userLocation?:LocationFix|null;locationRequest?:number;onSelect:(key:string)=>void;onStatus:(status:MapStatus)=>void;}
