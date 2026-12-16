import { Pressable, Text, View } from 'react-native';
import type { DiscoveryPlace } from './discoveryPresentation';
import { DestinationCover } from './DestinationCover';
import { poiCoverSource } from './poiCoverImages';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { semanticTheme as t } from '../../theme';
import { heritage as h } from '../../theme/heritage';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { normalizeExploreText } from './exploreModel';
export function r2Photo(place:DiscoveryPlace){
  const cover=poiCoverSource(place.id); if(cover)return cover;
  const name=normalizeExploreText(place.name);
  return /chua cau/.test(name)?heritagePhotos.chuaCau:/pho co hoi an/.test(name)?heritagePhotos.oldTown:/cau rong/.test(name)?heritagePhotos.bridge:undefined;
}
export function HeritageDestinationCard({place,onOpen,wide=false}:{place:DiscoveryPlace;onOpen:(id:string)=>void;wide?:boolean}) {
  const type=useComponentTypography();
  return <Pressable accessibilityRole="button" accessibilityLabel={'Khám phá '+place.name} onPress={()=>onOpen(place.id)} style={{gap:t.spacing.sm,minHeight:t.layout.controlMinHeight}}>
    <View style={{aspectRatio:wide?358/104:1,borderRadius:t.radius.media,overflow:'hidden'}}>
      <DestinationCover place={place} aspectRatio={wide?358/104:1}/>
      {!wide&&<View style={{position:'absolute',bottom:t.spacing.sm,left:t.spacing.sm,backgroundColor:h.color.overlay,borderRadius:t.spacing.xs,paddingHorizontal:t.spacing.sm,paddingVertical:t.spacing.xs,maxWidth:'90%'}}><Text numberOfLines={1} style={{...type.caption,color:'#FFFFFF'}}>{normalizeExploreText(place.name).includes('chua cau')?'Di tích':normalizeExploreText(place.name).includes('pho co hoi an')?'Phố cổ':place.content?.category||place.tags[0]||'Điểm đến'}</Text></View>}
    </View>
    <Text style={{...type.bodyStrong,color:t.color.text.primary}}>{place.name}</Text>
    {!wide&&<Text style={{...type.caption,color:t.color.text.secondary}}>{place.region}</Text>}
    {!wide&&place.priceText!=='Chưa có thông tin giá'&&<Text style={{...type.caption,color:t.color.action.primary}}>{place.priceText}</Text>}
  </Pressable>;
}
export function HeritageDestinationGrid({items,onOpen}:{items:readonly DiscoveryPlace[];onOpen:(id:string)=>void}) {
  return <View style={{gap:t.spacing.xl}}>{Array.from({length:Math.ceil(items.length/2)},(_,i)=><View key={i} style={{flexDirection:'row',gap:h.layout.gap}}>{items.slice(i*2,i*2+2).map(p=><View key={p.id} style={{flex:1,minWidth:0}}><HeritageDestinationCard place={p} onOpen={onOpen}/></View>)}{items.slice(i*2,i*2+2).length===1&&<View style={{flex:1}}/>}</View>)}</View>;
}
