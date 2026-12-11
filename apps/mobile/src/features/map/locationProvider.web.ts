import {MapLocationError,type LocationPort} from './location';
export const locationProvider:LocationPort={
 async authorize(){if(!globalThis.isSecureContext)throw new MapLocationError('insecure');if(typeof navigator==='undefined'||!navigator.geolocation)throw new MapLocationError('unsupported');try{const p=await navigator.permissions?.query({name:'geolocation'});if(p?.state==='denied')return {proceed:false,canAskAgain:false};}catch{/* Some browsers expose geolocation without Permissions.query. */}return {proceed:true,canAskAgain:true};},
 async servicesEnabled(){return true;},
 position:()=>new Promise((resolve,reject)=>navigator.geolocation.getCurrentPosition(p=>resolve({lat:p.coords.latitude,lng:p.coords.longitude,accuracyMeters:p.coords.accuracy,timestamp:p.timestamp}),e=>reject(new MapLocationError(e.code===1?'denied':e.code===3?'timeout':'unavailable')),{enableHighAccuracy:false,maximumAge:0,timeout:12000}))
};
