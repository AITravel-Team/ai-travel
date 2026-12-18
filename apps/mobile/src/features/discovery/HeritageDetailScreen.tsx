import { usePublishedContent } from '../../services/usePublishedContent';
import storyData from './poi71DestinationStories.json';
import { selectDestinationStory, type DestinationStory } from './destinationStories';
import { DestinationArticle } from './DestinationArticle';
import { Text, View } from 'react-native';
import type { DestinationDetailScreenProps } from './DestinationDetailScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { IconButton } from '../../components/ui/IconButton';
import { ActionButton } from '../../components/ui/ActionButton';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { TextAction } from '../../components/ui/TextAction';
import { Card, Badge, EmptyState } from '../../components/ui/V5Primitives';
import { v5 } from '../../theme';
import { selectDiscoveryPlace } from './discoveryPresentation';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { DestinationCover } from './DestinationCover';
function readPublishedStory(value: unknown): DestinationStory | undefined {
  if (!value || typeof value !== 'object' || !('story' in value)) return;
  const story = value.story as Partial<DestinationStory> | undefined;
  if (story && typeof story.poiId === 'string' && story.id === story.poiId
    && typeof story.summary === 'string' && typeof story.introduction === 'string'
    && Array.isArray(story.destinationStory) && Array.isArray(story.editorialSources))
    return story as DestinationStory;
}
export function HeritageDetailScreen({state,destinationId,onRetry,onBack,onOpenPlanner,onOpenMap,onAskAssistant,navigation}:DestinationDetailScreenProps){
  const type=useComponentTypography();
  const place=state.status==='ready'?selectDiscoveryPlace(state.catalog,destinationId):undefined;
  const publishedStory=usePublishedContent(place && state.status==='ready' && !state.isMock ? 'stories/'+encodeURIComponent(place.id) : null, readPublishedStory);
  const {colors:c,space:s}=v5;
  const header=<View style={{flexDirection:'row',alignItems:'center',gap:s.sm}}>
    <View><IconButton label="Quay lại" source={require('../../assets/figma/back.png')} onPress={onBack}/></View>
    <Text style={{...type.bodyStrong,color:c.primary,flex:1}}>Chi tiết điểm đến</Text>
    {place&&onOpenMap&&<TextAction label="Bản đồ" accessibilityLabel="Xem vị trí trên bản đồ" onPress={onOpenMap}/>}
  </View>;
  if(!place)return <HeritagePage navigation={navigation}>
    {header}
    {state.status==='ready'?<EmptyState title="Không tìm thấy địa điểm"
      detail="Địa điểm không còn trong danh mục hiện tại hoặc liên kết không hợp lệ."
      action={<ActionButton label="Quay lại Khám phá" onPress={onBack}/>}/>:
      <DiscoveryCatalogStatus state={state} onRetry={onRetry}/>}
  </HeritagePage>;
  const story=publishedStory?.poiId===place.id?publishedStory:selectDestinationStory(storyData.pois as readonly DestinationStory[],place.id);
  const address=place.content?.address?.trim()||story?.address?.trim();
  const coordinates=state.status==='ready'&&state.catalog.find(p=>p.id===place.id)?.coordinates;
  return <HeritagePage navigation={navigation} actions={<ActionButton label="Lập lịch trình" onPress={onOpenPlanner}/>}>
    {header}
    <View style={{aspectRatio:1.65,borderRadius:v5.radius.hero,overflow:'hidden'}}>
      <DestinationCover place={place} aspectRatio={1.65}/>
    </View>
    <View style={{gap:s.sm}}>
      <View style={{flexDirection:'row',flexWrap:'wrap',alignItems:'center',gap:s.sm}}>
        <Badge label={place.content?.category||place.tags[0]||'Điểm đến'}/>
        <Text style={{...type.label,color:c.secondary}}>{place.region}</Text>
      </View>
      <Text accessibilityRole="header" style={{...type.title,color:c.text}}>{place.name}</Text>
      <Text style={{...type.body,color:c.secondary}}>{address?'Địa chỉ tham khảo · '+address:'Chưa có địa chỉ cụ thể'}</Text>
      {!coordinates&&<Text style={{...type.caption,color:c.secondary}}>Chưa có tọa độ cho địa điểm này.</Text>}
    </View>
    <Card>
      <Text style={{...type.label,color:c.secondary}}>Chi phí tham khảo</Text>
      <Text style={{...type.bodyStrong,color:c.primary}}>{place.priceText}</Text>
      <View style={{height:1,backgroundColor:c.divider}}/>
      <Text style={{...type.label,color:c.secondary}}>Giờ tham quan tham khảo</Text>
      <Text style={{...type.body,color:c.text}}>{place.openingHoursText}</Text>
    </Card>
    <Text style={{...type.caption,color:c.secondary}}>{place.evidenceText}</Text>
    {onAskAssistant&&<ActionButton variant="outline" label="Hỏi trợ lý về điểm này" accessibilityHint="Mở trợ lý AI để hỏi về giá, giờ mở cửa và trải nghiệm tại địa điểm này" onPress={onAskAssistant}/>}
    {state.status==='ready'&&state.isMock&&<FeedbackBanner severity="info" message="Dữ liệu mẫu" detail="Nội dung và ước lượng đang dùng dữ liệu minh họa cục bộ, chưa kết nối API trực tiếp."/>}
    {story?.editorialStatus==='draft'&&<Text style={{...type.caption,color:c.secondary}}>Bài giới thiệu đang được biên tập, chưa xác minh đầy đủ.</Text>}
    <DestinationArticle key={place.id} story={story}/>
    {!story&&<>
      <Text accessibilityRole="header" style={{...type.section,color:c.primary}}>Giới thiệu</Text>
      <Text style={{...type.body,color:c.text}}>{place.content?.summary||'Chưa có giới thiệu ngắn cho địa điểm này.'}</Text>
      {place.content?.paragraphs.map((paragraph,index)=><Text key={index} style={{...type.body,color:c.text}}>{paragraph}</Text>)}
    </>}
  </HeritagePage>;
}
