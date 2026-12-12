import {validMapCoordinates} from './mapModel';
type GPS={lat:number;lng:number};
export function directionUrls(destination:GPS|null,platform:string,mode?:string){
 if(!validMapCoordinates(destination)||(destination.lat===0&&destination.lng===0))return null;
 const coord=encodeURIComponent(`${destination.lat},${destination.lng}`);
 const travel=mode==='car'?'driving':mode==='foot'?'walking':null;
 const web=`https://www.google.com/maps/dir/?api=1&destination=${coord}${travel?'&travelmode='+travel:''}`;
 const app=platform==='android'&&travel?`google.navigation:q=${coord}&mode=${mode==='foot'?'w':'d'}`:platform==='ios'&&travel?`comgooglemaps://?daddr=${coord}&directionsmode=${travel}`:null;
 return {app,web};
}
export async function openDirections(destination:GPS|null,platform:string,mode:string|undefined,opener:{canOpenURL:(url:string)=>Promise<boolean>;openURL:(url:string)=>Promise<unknown>}){
 const urls=directionUrls(destination,platform,mode);if(!urls)throw new Error('GPS_INVALID');
 if(urls.app){try{if(await opener.canOpenURL(urls.app)){await opener.openURL(urls.app);return;}}catch{/* Universal URL below opens the browser if the app is unavailable. */}}
 await opener.openURL(urls.web);
}
