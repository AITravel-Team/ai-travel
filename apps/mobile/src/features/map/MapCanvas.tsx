import {useEffect,useMemo,useRef} from 'react';
import {Linking} from 'react-native';
import WebView from 'react-native-webview';
import {semanticTheme as t,primitiveTokens} from '../../theme';
import {mapDocument,serializeMapData,publicTileUrl,MAP_CHANNEL} from './mapDocument';
import type {MapCanvasProps} from './MapCanvas.types';
export function MapCanvas({points,paths,bottomInset,selectedKey,fitRequest,userLocation=null,locationRequest=0,onSelect,onStatus}:MapCanvasProps){
 const ref=useRef<WebView<object>>(null);const ready=useRef(false),centered=useRef(-1);
 const html=useMemo(()=>mapDocument(points,paths,bottomInset,[t.color.action.primary,primitiveTokens.color.warning,primitiveTokens.color.info],t.color.surface.canvas,publicTileUrl(process.env.EXPO_PUBLIC_MAP_TILE_URL)),[points,paths]);
 const locate=(center:boolean)=>ref.current?.injectJavaScript(`window.AITravelMap?.location(${serializeMapData({fix:userLocation,center})});true;`);
 const inset=()=>ref.current?.injectJavaScript(`window.AITravelMap?.inset(${bottomInset});true;`);
 const select=()=>ref.current?.injectJavaScript(`window.AITravelMap?.select(${serializeMapData(selectedKey)});true;`);
 useEffect(()=>{ready.current=false;onStatus('loading');},[html]);
 useEffect(()=>{if(ready.current){locate(!!userLocation);centered.current=locationRequest;}},[userLocation,locationRequest]);
 useEffect(()=>{if(ready.current)inset();},[bottomInset]);
 useEffect(()=>{if(ready.current)select();},[selectedKey]);
 useEffect(()=>{if(ready.current)ref.current?.injectJavaScript('window.AITravelMap?.fit();true;');},[fitRequest]);
 return <WebView<object> ref={ref} style={{flex:1,backgroundColor:t.color.surface.canvas}} source={{html,baseUrl:'https://github.com/AITravel-Team/ai-travel/'}} originWhitelist={['*']} applicationNameForUserAgent="AITravel/0.1 (+https://github.com/AITravel-Team/ai-travel)" javaScriptEnabled domStorageEnabled={false} geolocationEnabled={false} allowFileAccess={false} javaScriptCanOpenWindowsAutomatically={false} onError={()=>onStatus('error')} onShouldStartLoadWithRequest={request=>{if(request.url==='about:blank'||request.url==='https://github.com/AITravel-Team/ai-travel/')return true;if(['https://www.openstreetmap.org/copyright','https://www.openstreetmap.org/fixthemap','https://routing.openstreetmap.de/about.html'].includes(request.url))void Linking.openURL(request.url);return false;}} onMessage={event=>{try{const m=JSON.parse(event.nativeEvent.data);if(m.channel!==MAP_CHANNEL)return;if(m.type==='select'&&points.some(p=>p.key===m.key))onSelect(m.key);if(m.type==='ready'){ready.current=true;onStatus('ready');inset();select();locate(locationRequest>0&&centered.current!==locationRequest);centered.current=locationRequest;}if(m.type==='tiles-ready')onStatus('ready');if(m.type==='error')onStatus('error');}catch{/* Ignore malformed bridge messages. */}}}/>;
}
