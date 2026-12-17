import { useState } from 'react';
import { Text, View } from 'react-native';
import type { HomeScreenProps } from './HomeScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { HeritageMedia } from '../../components/ui/HeritageMedia';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { Card, EmptyState } from '../../components/ui/V5Primitives';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { v5 } from '../../theme';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { filterExplorePlaces, normalizeExploreText } from './exploreModel';
import { HeritageDestinationGrid, RegionPicker } from './HeritageDestinationCard';

export function HeritageHomeScreen({state,onRetry,onOpenPlanner,onOpenDestination,onOpenExplore,navigation}:HomeScreenProps){
  const type=useComponentTypography();
  const {colors:c,space:s}=v5;
  const [region,setRegion]=useState<string|null>(null);
  const places=state.status==='ready'?presentDiscoveryCatalog(state.catalog):[];
  const featured=region ? filterExplorePlaces(places,'',region,null).slice(0,2)
    : places.filter(p=>/chua cau|pho co hoi an/.test(normalizeExploreText(p.name)))
      .sort((a,b)=>Number(!normalizeExploreText(a.name).includes('chua cau'))-Number(!normalizeExploreText(b.name).includes('chua cau'))).slice(0,2);
  return <HeritagePage navigation={navigation}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:s.xs}}>
      <Text style={{...type.section,color:c.primary}}>AI Travel</Text>
      <Text style={{...type.caption,color:c.secondary}}>Đà Nẵng · Hội An</Text>
    </View>
    <View style={{gap:s.sm}}>
      <Text accessibilityRole="header" style={{...type.title,...v5.type.displayMobile,color:c.text}}>Hành trình di sản &amp; biển xanh Miền Trung</Text>
      <Text style={{...type.body,color:c.secondary}}>Khám phá Đà Nẵng – Hội An và lập lịch trình 1–3 ngày theo ngân sách của nhóm.</Text>
    </View>
    <RegionPicker value={region} onChange={setRegion} all="Cả hai"/>
    <HeritageMedia photo={region==='Hội An'?'oldTown':'bridge'} height={180}/>
    <Card>
      <Text style={{...type.label,color:c.brand}}>AI Planner</Text>
      <Text accessibilityRole="header" style={{...type.section,color:c.primary}}>Lập lịch trình theo ngân sách nhóm</Text>
      <Text style={{...type.body,color:c.secondary}}>Chọn điểm đến, ngày đi và ngân sách cho 1–10 người.</Text>
      <ActionButton label="Bắt đầu lập lịch trình" onPress={onOpenPlanner}/>
    </Card>
    <View style={{flexDirection:'row',alignItems:'center',gap:s.sm}}>
      <Text accessibilityRole="header" style={{...type.section,flex:1,color:c.text}}>Di sản &amp; Điểm nổi bật</Text>
      <TextAction label="Khám phá" accessibilityLabel="Khám phá tất cả địa điểm" onPress={onOpenExplore}/>
    </View>
    <DiscoveryCatalogStatus state={state} onRetry={onRetry}/>
    {featured.length>0 ? <>
      <HeritageDestinationGrid items={featured} onOpen={onOpenDestination} tiles/>
      <Text style={{...type.caption,color:c.secondary}}>Chi phí tham khảo từ danh mục, chưa cập nhật theo thời gian thực.</Text>
    </> : places.length>0 ? <EmptyState title="Chưa có điểm nổi bật" detail="Xem thêm địa điểm trong Khám phá."/> : null}
  </HeritagePage>;
}
