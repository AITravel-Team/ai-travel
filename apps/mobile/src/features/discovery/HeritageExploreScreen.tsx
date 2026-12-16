import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { ExploreScreenProps } from './ExploreScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { TextAction } from '../../components/ui/TextAction';
import { HeritageSearchBar } from '../../components/ui/HeritageSearchBar';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { semanticTheme as t } from '../../theme';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { filterExplorePlaces, normalizeExploreText, exploreCategory } from './exploreModel';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { HeritageDestinationGrid, HeritageDestinationCard } from './HeritageDestinationCard';
export function HeritageExploreScreen({state,onRetry,onOpenDestination,onOpenMap,navigation,search}:ExploreScreenProps){
  const type=useComponentTypography();const [query,setQuery]=useState('');const [region,setRegion]=useState<string|null>(null);const [category,setCategory]=useState<string|null>(null);const [limit,setLimit]=useState(8);
  const places=state.status==='ready'?presentDiscoveryCatalog(state.catalog):[];
  const value=search?.query??query;const filtered=filterExplorePlaces(places,value,region,category);
  const results=Boolean(value.trim()||region||category);
  return <HeritagePage navigation={navigation}>
    <Text style={{...type.title,fontSize:18,lineHeight:25,letterSpacing:1.44,color:t.color.text.primary}}>AI TRAVEL</Text>
    <Text accessibilityRole="header" style={{...type.title,color:t.color.text.primary}}>Khám phá</Text>
    {onOpenMap&&<TextAction label="Xem trên bản đồ" onPress={onOpenMap}/>}
    <HeritageSearchBar value={value} onChange={v=>{setQuery(v);setLimit(8);search?.onQueryChange(v);}}/>
    <View style={{flexDirection:'row',gap:t.spacing.sm}}>{[null,'Đà Nẵng','Hội An'].map(r=><Pressable key={r??'all'} accessibilityRole="button" accessibilityLabel={r??'Tất cả khu vực'} accessibilityState={{selected:region===r}} onPress={()=>{setRegion(r);setLimit(8);}} style={{minHeight:48,flex:1,justifyContent:'center',alignItems:'center',borderBottomWidth:region===r?2:0,borderColor:t.color.action.primary}}><Text style={{...type.body,color:region===r?t.color.action.primary:t.color.text.secondary}}>{r??'Tất cả'}</Text></Pressable>)}</View>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:t.spacing.sm}}>{[...new Set(places.map(exploreCategory))].sort().map(c=><Pressable key={c} accessibilityRole="button" accessibilityLabel={'Danh mục '+c} accessibilityState={{selected:category===c}} onPress={()=>{setCategory(category===c?null:c);setLimit(8);}} style={{minHeight:48,paddingHorizontal:12,justifyContent:'center',borderBottomWidth:category===c?2:0,borderColor:t.color.action.primary}}><Text style={{...type.caption,color:category===c?t.color.action.primary:t.color.text.secondary}}>{c}</Text></Pressable>)}</View>
    {(value||region||category)&&<TextAction label="Xóa bộ lọc" onPress={()=>{setQuery('');search?.onQueryChange('');setRegion(null);setCategory(null);setLimit(8);}}/>}
    <DiscoveryCatalogStatus state={state} onRetry={onRetry}/>
    {results?<><Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>Kết quả khám phá</Text>{!filtered.length&&<FeedbackBanner severity="info" message="Chưa có địa điểm phù hợp"/>}<Text style={{...type.caption,color:t.color.text.secondary}}>{filtered.length} địa điểm phù hợp</Text><HeritageDestinationGrid items={filtered.slice(0,limit)} onOpen={onOpenDestination}/>{filtered.length>limit&&<TextAction label="Xem thêm địa điểm" onPress={()=>setLimit(limit+8)}/>}</>:<>
      {[...new Set(places.map(exploreCategory))].sort().map(c=><View key={c} style={{gap:t.spacing.lg}}><Text accessibilityRole="header" style={{...type.section,color:t.color.text.primary}}>{c}</Text><HeritageDestinationGrid items={places.filter(p=>exploreCategory(p)===c).slice(0,4)} onOpen={onOpenDestination}/><TextAction label={'Xem tất cả · '+c} onPress={()=>{setCategory(c);setLimit(8);}}/></View>)}
    </>}
  </HeritagePage>;
}
