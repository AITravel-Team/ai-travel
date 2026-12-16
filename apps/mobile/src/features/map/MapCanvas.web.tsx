import {createElement,useEffect,useMemo,useRef} from 'react';
import {semanticTheme as t,primitiveTokens} from '../../theme';
import {mapDocument,publicTileUrl,MAP_CHANNEL} from './mapDocument';
import type {MapCanvasProps} from './MapCanvas.types';
export function MapCanvas({points,paths,bottomInset,selectedKey,fitRequest,userLocation=null,locationRequest=0,onSelect,onStatus}:MapCanvasProps){
 const frame=useRef<HTMLIFrameElement>(null);const selected=useRef(selectedKey);selected.current=selectedKey;const inset=useRef(bottomInset);inset.current=bottomInset;
 const fix=useRef(userLocation);fix.current=userLocation;const locateRequest=useRef(locationRequest);locateRequest.current=locationRequest;const centered=useRef(-1),ready=useRef(false);
 const html=useMemo(()=>mapDocument(points,paths,bottomInset,[t.color.action.primary,primitiveTokens.color.warning,primitiveTokens.color.info],t.color.surface.canvas,publicTileUrl(process.env.EXPO_PUBLIC_MAP_TILE_URL)),[points,paths]);
 const post=(type:string,key?:unknown)=>frame.current?.contentWindow?.postMessage({channel:MAP_CHANNEL,type,key},'*');
 useEffect(()=>{ready.current=false;onStatus('loading');},[html]);
 useEffect(()=>{const handler=(event:MessageEvent)=>{if(event.source!==frame.current?.contentWindow||event.data?.channel!==MAP_CHANNEL)return;const m=event.data;if(m.type==='select'&&points.some(p=>p.key===m.key))onSelect(m.key);if(m.type==='ready'){ready.current=true;onStatus('ready');post('inset',inset.current);post('select',selected.current);post('location',{fix:fix.current,center:locateRequest.current>0&&centered.current!==locateRequest.current});centered.current=locateRequest.current;}if(m.type==='tiles-ready')onStatus('ready');if(m.type==='error')onStatus('error');};window.addEventListener('message',handler);return()=>window.removeEventListener('message',handler);},[points,onSelect,onStatus]);
 useEffect(()=>{if(ready.current){post('location',{fix:userLocation,center:!!userLocation});centered.current=locationRequest;}},[userLocation,locationRequest]);
 useEffect(()=>{post('inset',bottomInset);},[bottomInset]);
 useEffect(()=>{post('select',selectedKey);},[selectedKey]);useEffect(()=>{post('fit');},[fitRequest]);
 return createElement('iframe',{ref:frame,title:'Bản đồ địa điểm AI Travel',srcDoc:html,sandbox:'allow-scripts allow-same-origin allow-popups',referrerPolicy:'strict-origin-when-cross-origin',style:{width:'100%',height:'100%',border:0,display:'block'}});
}
