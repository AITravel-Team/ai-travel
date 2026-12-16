import { Text, View } from 'react-native';
import type { HomeScreenProps } from './HomeScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { HeritageMedia } from '../../components/ui/HeritageMedia';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t } from '../../theme';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { normalizeExploreText } from './exploreModel';
import { HeritageDestinationGrid } from './HeritageDestinationCard';
export function HeritageHomeScreen({state,onRetry,onOpenPlanner,onOpenDestination,onOpenExplore,navigation}:HomeScreenProps){
  const type=useComponentTypography();
  const places=state.status==='ready'?presentDiscoveryCatalog(state.catalog):[];
  const heritage=places.filter(p=>/chua cau|pho co hoi an/.test(normalizeExploreText(p.name))).sort((a,b)=>Number(!normalizeExploreText(a.name).includes('chua cau'))-Number(!normalizeExploreText(b.name).includes('chua cau'))).slice(0,2);
  return <HeritagePage navigation={navigation}>
    <Text style={{...type.title,fontSize:18,lineHeight:25,letterSpacing:1.44,color:t.color.text.primary}}>AI TRAVEL</Text>
    <Text accessibilityRole="header" style={{...type.title,color:t.color.text.primary}}>Đà Nẵng &amp; Hội An</Text>
    <Text style={{...type.body,color:t.color.text.secondary}}>Chọn điểm đến. Sắp xếp hành trình.</Text>
    <HeritageMedia photo="bridge" height={198}/>
    <ActionButton label="Lên kế hoạch chuyến đi" onPress={onOpenPlanner}/>
    <Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>Khám phá miền di sản</Text>
    <DiscoveryCatalogStatus state={state} onRetry={onRetry}/>
    {heritage.length>0&&<HeritageDestinationGrid items={heritage} onOpen={onOpenDestination}/>}
    <TextAction label="Khám phá tất cả địa điểm" onPress={onOpenExplore}/>
  </HeritagePage>;
}
