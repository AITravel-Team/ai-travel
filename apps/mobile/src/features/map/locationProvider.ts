import * as Location from 'expo-location';
import {MapLocationError,type LocationPort} from './location';
export const locationProvider:LocationPort={
 async authorize(){const previous=await Location.getForegroundPermissionsAsync();const p=previous.granted||!previous.canAskAgain?previous:await Location.requestForegroundPermissionsAsync();return {proceed:p.granted,canAskAgain:p.canAskAgain};},
 servicesEnabled:()=>Location.hasServicesEnabledAsync(),
 async position(){try{const cached=await Location.getLastKnownPositionAsync({maxAge:30000,requiredAccuracy:5000});const p=cached??await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced,mayShowUserSettingsDialog:false});return {lat:p.coords.latitude,lng:p.coords.longitude,accuracyMeters:p.coords.accuracy,timestamp:p.timestamp};}catch(error){const code=(error as {code?:string})?.code??'';throw new MapLocationError(/PERMISSION|UNAUTHORIZED/.test(code)?'denied':'unavailable');}}
};
