import storyData from './poi71DestinationStories.json';
import { selectDestinationStory, type DestinationStory } from './destinationStories';
import { DestinationArticle } from './DestinationArticle';
import { Text, View } from 'react-native';
import type { DestinationDetailScreenProps } from './DestinationDetailScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { IconButton } from '../../components/ui/IconButton';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { semanticTheme as t } from '../../theme';
import { selectDiscoveryPlace } from './discoveryPresentation';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { DestinationCover } from './DestinationCover';
export function HeritageDetailScreen({state,destinationId,onRetry,onBack,onOpenPlanner,onOpenMap,navigation}:DestinationDetailScreenProps){
  const type=useComponentTypography();
  const place=state.status==='ready'?selectDiscoveryPlace(state.catalog,destinationId):undefined;
  if(!place)return <HeritagePage navigation={navigation}><TextAction label="Quay lại Khám phá" onPress={onBack}/>{state.status==='ready'?<FeedbackBanner severity="unknown" message="Không tìm thấy địa điểm"/>:<DiscoveryCatalogStatus state={state} onRetry={onRetry}/>}</HeritagePage>;
  const story=selectDestinationStory(storyData.pois as readonly DestinationStory[],place.id);
  return <HeritagePage navigation={navigation} actions={<ActionButton label="Lập kế hoạch chuyến đi" onPress={onOpenPlanner}/>}>
    <View style={{flexDirection:'row',alignItems:'center',marginTop:-t.spacing.xl}}><IconButton label="Quay lại" source={require('../../assets/figma/back.png')} onPress={onBack}/><Text style={{...type.title,fontSize:18,lineHeight:25,letterSpacing:1.44,color:t.color.text.primary,flex:1,textAlign:'center',paddingEnd:t.layout.controlMinHeight}}>AI TRAVEL</Text></View>
    <View style={{height:300,borderRadius:t.radius.media,overflow:'hidden'}}><DestinationCover place={place} aspectRatio={358/300}/></View>
    <Text accessibilityRole="header" style={{...type.title,color:t.color.text.primary}}>{place.name}</Text>
    <Text style={{...type.body,color:t.color.text.secondary}}>{place.content?.category||place.tags[0]||'Điểm đến'} · {place.region}</Text>
    <Text accessibilityLabel={'Giá vé: '+place.priceText} style={{...type.section,fontSize:24,color:t.color.action.primary}}>{place.priceText}</Text>
    <View style={{gap:t.spacing.sm,paddingVertical:t.spacing.lg,borderTopWidth:1,borderBottomWidth:1,borderColor:t.color.border.subtle}}>
      <Text style={{...type.bodyStrong,color:t.color.text.primary}}>Giờ tham quan</Text>
      <Text style={{...type.body,color:t.color.text.secondary}}>{place.openingHoursText}</Text>
    </View>
    {onOpenMap&&<TextAction label="Xem vị trí trên bản đồ" onPress={onOpenMap}/>}
    <DestinationArticle key={place.id} story={story}/>
    {!story&&<><Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>Giới thiệu</Text><Text style={{...type.body,color:t.color.text.primary}}>{place.content?.summary||'Chưa có giới thiệu ngắn cho địa điểm này.'}</Text></>}
    {!story&&place.content?.paragraphs.map((paragraph,index)=><Text key={index} style={{...type.body,color:t.color.text.primary}}>{paragraph}</Text>)}
  </HeritagePage>;
}
