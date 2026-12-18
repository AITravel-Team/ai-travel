import { Pressable, Text, View } from 'react-native';
import type { DiscoveryPlace } from './discoveryPresentation';
import { DestinationCover } from './DestinationCover';
import { poiCoverSource } from './poiCoverImages';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { v5 } from '../../theme';
import { Chip } from '../../components/ui/V5Primitives';
import { exploreCategory } from './exploreModel';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { normalizeExploreText } from './exploreModel';
export function r2Photo(place:DiscoveryPlace){
  const cover=poiCoverSource(place.id); if(cover)return cover;
  const name=normalizeExploreText(place.name);
  return /chua cau/.test(name)?heritagePhotos.chuaCau:/pho co hoi an/.test(name)?heritagePhotos.oldTown:/cau rong/.test(name)?heritagePhotos.bridge:undefined;
}

export function RegionPicker({value,onChange,all='Tất cả'}:{
  value:string|null; onChange:(region:string|null)=>void; all?:string;
}){
  return <View style={{flexDirection:'row',flexWrap:'wrap',gap:v5.space.xs,backgroundColor:v5.colors.low,
    padding:v5.space.xs,borderRadius:v5.radius.control}}>
    {[null,'Đà Nẵng','Hội An'].map(item=><View key={item??'all'} style={{flexGrow:1,flexBasis:82}}>
      <Chip label={item??all} selected={value===item} onPress={()=>onChange(item)}/>
    </View>)}
  </View>;
}

export function HeritageDestinationCard({place,onOpen,wide=false,reason}:{place:DiscoveryPlace;onOpen:(id:string)=>void;wide?:boolean;reason?:string}) {
  const type=useComponentTypography();
  const {colors:c,space:s}=v5;
  const address=place.content?.address?.trim();
  return <Pressable accessibilityRole="button" accessibilityLabel={'Khám phá '+place.name}
    accessibilityHint={[reason,place.region,place.priceText].filter(Boolean).join('. ')}
    onPress={()=>onOpen(place.id)} style={({pressed})=>({
      flexDirection:wide?'row':'column',minHeight:v5.touch,borderRadius:v5.radius.card,
      overflow:'hidden',backgroundColor:pressed?c.successSurface:c.surface,borderWidth:1,borderColor:c.divider,
    })}>
    <View style={[{overflow:'hidden',backgroundColor:c.low},wide?{width:'31%',aspectRatio:0.84,alignSelf:'center'}:{aspectRatio:1}]}>
      <DestinationCover place={place} aspectRatio={wide?0.84:1} compact={wide}/>
    </View>
    <View style={{flexGrow:1,flexShrink:1,minWidth:0,padding:s.md,gap:s.xs,justifyContent:'center'}}>
      <Text style={{...type.caption,color:c.brand}}>{exploreCategory(place)}</Text>
      <Text style={{...type.section,...v5.type.headlineSmall,color:c.text}}>{place.name}</Text>
      {!!reason&&<Text style={{...type.caption,color:c.primary}}>{reason}</Text>}
      <Text style={{...type.caption,color:c.secondary}}>{wide&&address?address:place.region}</Text>
      <Text style={{...type.label,color:c.primary}}>{place.priceText}</Text>
    </View>
  </Pressable>;
}

export function HeritageDestinationGrid({items,onOpen,tiles=false,reasonsById}:{
  items:readonly DiscoveryPlace[];onOpen:(id:string)=>void;tiles?:boolean;reasonsById?:Readonly<Record<string,string>>;
}) {
  return <View style={{gap:v5.space.md,flexDirection:tiles?'row':'column',flexWrap:tiles?'wrap':'nowrap'}}>
    {items.map(place=><View key={place.id} style={tiles?{flexBasis:145,flexGrow:1}:undefined}>
      <HeritageDestinationCard place={place} onOpen={onOpen} wide={!tiles} reason={reasonsById?.[place.id]}/>
    </View>)}
  </View>;
}
