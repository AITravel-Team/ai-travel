import { useState } from 'react';
import { Image } from 'react-native';
import type { DiscoveryPlace } from './discoveryPresentation';
import { poiCoverSource } from './poiCoverImages';
import { DiscoveryMedia } from './DiscoveryMedia';
/** Asset errors fall back to existing media/placeholder; never substitute another POI's cover. */
export function DestinationCover({place,aspectRatio=1}:{place:DiscoveryPlace;aspectRatio?:number}) {
  const [failedId,setFailedId]=useState<string|null>(null);
  const source=poiCoverSource(place.id);
  return source && failedId!==place.id
    ? <Image source={source} accessibilityLabel={place.name} resizeMode="cover" onError={()=>setFailedId(place.id)} style={{width:'100%',height:'100%'}}/>
    : <DiscoveryMedia photo={place.photoKey} remotePhoto={place.content?.photo} name={place.name} aspectRatio={aspectRatio}/>;
}
