import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import type { DiscoveryPlace } from './discoveryPresentation';
import { DestinationCover } from './DestinationCover';
import { poiCoverSource } from './poiCoverImages';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { v5 } from '../../theme';
import { Chip } from '../../components/ui/V5Primitives';
import { exploreCategory } from './exploreModel';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { normalizeExploreText } from './exploreModel';
import { useHoverFeedback } from '../../components/ui/useHoverFeedback';
export function r2Photo(place:DiscoveryPlace){
  const cover=poiCoverSource(place.id); if(cover)return cover;
  const name=normalizeExploreText(place.name);
  return /chua cau/.test(name)?heritagePhotos.chuaCau:/pho co hoi an/.test(name)?heritagePhotos.oldTown:/cau rong/.test(name)?heritagePhotos.bridge:undefined;
}

export function RegionPicker({value,onChange,all='Tất cả'}:{
  value:string|null; onChange:(region:string|null)=>void; all?:string;
}){
  return <View style={{flexDirection:'row',flexWrap:'wrap',gap:v5.space.sm,backgroundColor:v5.colors.low,
    padding:v5.space.sm,borderRadius:v5.radius.control}}>
    {[null,'Đà Nẵng','Hội An'].map(item=><View key={item??'all'} style={{flexGrow:1,flexBasis:82}}>
      <Chip label={item??all} selected={value===item} onPress={()=>onChange(item)}/>
    </View>)}
  </View>;
}

export function HeritageDestinationCard({place,onOpen,wide=false,tile=false}:{place:DiscoveryPlace;onOpen:(id:string)=>void;wide?:boolean;tile?:boolean}) {
  const type=useComponentTypography();
  const {colors:c,space:s}=v5;
  const {hoverProgress,lift,onHoverIn,onHoverOut}=useHoverFeedback();
  const address=place.content?.address?.trim();
  return <Animated.View style={[tile?{height:'100%'}:undefined,{transform:[{translateY:lift}]}]}>
    <Pressable accessibilityRole="button" accessibilityLabel={'Khám phá '+place.name}
      accessibilityHint={[exploreCategory(place),wide&&address?address:place.region,place.priceText].filter(Boolean).join('. ')}
      onHoverIn={onHoverIn} onHoverOut={onHoverOut}
      onPress={()=>onOpen(place.id)} style={({pressed})=>({
        flexDirection:wide?'row':'column',minHeight:v5.touch,...(tile?{height:'100%'}:{}),borderRadius:v5.radius.card,
        overflow:'hidden',position:'relative',backgroundColor:pressed?c.successSurface:c.surface,borderWidth:1,borderColor:c.divider,
      })}>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill,{
        backgroundColor:c.successSurface,
        opacity:hoverProgress.interpolate({inputRange:[0,1],outputRange:[0,0.48]}),
      }]}/>
      <View style={[{overflow:'hidden',backgroundColor:c.low},wide?{width:'31%',aspectRatio:0.84,alignSelf:'center'}:{aspectRatio:1}]}>
        <DestinationCover place={place} aspectRatio={wide?0.84:1} compact={wide}/>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill,{
          backgroundColor:c.surface,
          opacity:hoverProgress.interpolate({inputRange:[0,1],outputRange:[0,0.14]}),
        }]}/>
      </View>
      <View style={{flexGrow:1,flexShrink:1,minWidth:0,padding:s.md,gap:s.xs,justifyContent:'center',
        ...(tile?{height:v5.layout.destinationTileDetailsHeight}:{})}}>
        <Text numberOfLines={tile?1:undefined} style={{...type.caption,color:c.brand}}>{exploreCategory(place)}</Text>
        <Text numberOfLines={tile?2:undefined} style={{...type.section,...v5.type.headlineSmall,color:c.text}}>{place.name}</Text>
        <Text numberOfLines={tile?1:undefined} style={{...type.caption,color:c.secondary}}>{wide&&address?address:place.region}</Text>
        <Text numberOfLines={tile?2:undefined} style={{...type.label,color:c.primary}}>{place.priceText}</Text>
      </View>
    </Pressable>
  </Animated.View>;
}

export function HeritageDestinationGrid({items,onOpen,tiles=false,maxTileWidth}:{
  items:readonly DiscoveryPlace[];onOpen:(id:string)=>void;tiles?:boolean;maxTileWidth?:number;
}) {
  return <View style={{gap:v5.space.md,flexDirection:tiles?'row':'column',flexWrap:tiles?'wrap':'nowrap',
    alignItems:tiles?'stretch':undefined}}>
    {items.map(place=><View key={place.id} style={tiles?{flexBasis:'23%',flexGrow:0,flexShrink:0,...(maxTileWidth?{maxWidth:maxTileWidth}:{})}:undefined}>
      <HeritageDestinationCard place={place} onOpen={onOpen} wide={!tiles} tile={tiles}/>
    </View>)}
  </View>;
}
