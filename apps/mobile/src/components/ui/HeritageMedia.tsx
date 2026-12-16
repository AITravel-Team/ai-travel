import { Image, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
export const heritagePhotos = {
  bridge: require('../../assets/r2/dragon-bridge.png'),
  oldTown: require('../../assets/r2/old-town.png'),
  chuaCau: require('../../assets/r2/chua-cau.png'),
};
export function HeritageMedia({photo='oldTown',height=120}:{photo?:keyof typeof heritagePhotos;height?:number}) {
  return <View style={{height,borderRadius:t.radius.media,overflow:'hidden'}}><Image source={heritagePhotos[photo]} accessibilityLabel={photo==='bridge'?'Cầu Rồng, Đà Nẵng':photo==='chuaCau'?'Chùa Cầu, Hội An':'Phố cổ Hội An'} style={{width:'100%',height:'100%'}} resizeMode="cover"/></View>;
}
