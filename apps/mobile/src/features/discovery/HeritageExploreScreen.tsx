import { useState } from 'react';
import { Text, View } from 'react-native';
import type { ExploreScreenProps } from './ExploreScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { TextAction } from '../../components/ui/TextAction';
import { HeritageSearchBar } from '../../components/ui/HeritageSearchBar';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { Chip, EmptyState } from '../../components/ui/V5Primitives';
import { v5 } from '../../theme';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import {
  EMPTY_EXPLORE_FILTERS,
  EXPLORE_PREFERENCE_OPTIONS,
  EXPLORE_PRICE_FILTER_OPTIONS,
  evaluatePriceFilterNotice,
  exploreCategory,
  filterExplorePlaces,
  recommendExplorePlaces,
  type ExploreFilterState,
  type ExplorePriceFilter,
} from './exploreModel';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { HeritageDestinationGrid, RegionPicker } from './HeritageDestinationCard';
export function HeritageExploreScreen({state,onRetry,onOpenDestination,onOpenMap,navigation,search,initialPreferences,preferenceOptions,filterState,onFilterStateChange}:ExploreScreenProps){
  const type=useComponentTypography();
  const [localFilters,setLocalFilters]=useState<ExploreFilterState>(EMPTY_EXPLORE_FILTERS);
  const activeFilters=filterState??localFilters;
  const [preferences,setPreferences]=useState<string[]>(()=>(initialPreferences?[...initialPreferences]:[]));const [limit,setLimit]=useState(8);
  const updateFilters=(patch:Partial<ExploreFilterState>)=>{
    const next:ExploreFilterState={...activeFilters,...patch};
    if(!filterState)setLocalFilters(next);
    onFilterStateChange?.(next);
  };
  const value=search?.query??activeFilters.query;
  const region=activeFilters.region;
  const category=activeFilters.category;
  const priceFilter=activeFilters.priceFilter;
  const places=state.status==='ready'?presentDiscoveryCatalog(state.catalog):[];
  const options=preferenceOptions??EXPLORE_PREFERENCE_OPTIONS;
  const filtered=filterExplorePlaces(places,value,region,category,priceFilter);
  const priceNotice=evaluatePriceFilterNotice(places,priceFilter);
  const recommendation=recommendExplorePlaces(filtered,preferences,options);
  const hasPrefs=recommendation.selectedTags.length>0;
  const results=Boolean(value.trim()||region||category||priceFilter);
  const {colors:c,space:s}=v5;
  const categories=[...new Set(places.map(exploreCategory))].sort();
  const clear=()=>{
    updateFilters(EMPTY_EXPLORE_FILTERS);search?.onQueryChange('');setPreferences([]);setLimit(8);
  };
  const togglePref=(tag:string)=>{
    setPreferences(curr=>curr.includes(tag)?curr.filter(x=>x!==tag):[...curr,tag]);
    setLimit(8);
  };
  const togglePrice=(id:ExplorePriceFilter)=>{
    updateFilters({priceFilter:priceFilter===id?null:id});
    setLimit(8);
  };
  return <HeritagePage navigation={navigation}>
    <View style={{flexDirection:'row',alignItems:'center',gap:s.sm}}>
      <View style={{flex:1,gap:s.xs}}>
        <Text accessibilityRole="header" style={{...type.title,color:c.primary}}>Khám phá</Text>
        <Text style={{...type.caption,color:c.secondary}}>{hasPrefs?'Gợi ý theo sở thích bạn đã chọn':results?'Kết quả lọc điểm đến':'Danh mục điểm đến Đà Nẵng & Hội An'}</Text>
      </View>
      {onOpenMap&&<TextAction label="Bản đồ" accessibilityLabel="Xem trên bản đồ" onPress={onOpenMap}/>}
    </View>
    <HeritageSearchBar value={value} onChange={v=>{updateFilters({query:v});setLimit(8);search?.onQueryChange(v);}}/>
    <RegionPicker value={region} onChange={r=>{updateFilters({region:r});setLimit(8);}}/>
    {places.length>0&&<View style={{gap:s.xs}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:s.sm}}>
        <Text accessibilityRole="header" style={{...type.label,color:c.secondary}}>Gợi ý theo sở thích · tùy chọn</Text>
        {hasPrefs&&<TextAction label="Bỏ sở thích" onPress={()=>{setPreferences([]);setLimit(8);}}/>}
      </View>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:s.sm}}>
        {options.map(item=><Chip key={item.tag} label={item.label} selected={preferences.includes(item.tag)}
          onPress={()=>togglePref(item.tag)}/>)}
      </View>
    </View>}
    {places.length>0&&<View style={{gap:s.xs}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:s.sm}}>
        <Text accessibilityRole="header" style={{...type.label,color:c.secondary}}>Mức giá tham khảo · VND/người</Text>
        {priceFilter!==null&&<TextAction label="Bỏ lọc giá" onPress={()=>{updateFilters({priceFilter:null});setLimit(8);}}/>}
      </View>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:s.sm}}>
        <Chip label="Tất cả giá" selected={priceFilter===null} onPress={()=>{updateFilters({priceFilter:null});setLimit(8);}}/>
        {EXPLORE_PRICE_FILTER_OPTIONS.map(item=><Chip key={item.id} label={item.label} selected={priceFilter===item.id}
          onPress={()=>togglePrice(item.id)}/>)}
      </View>
      {priceNotice&&<FeedbackBanner
        severity="info"
        message={priceNotice.message}
        actionLabel="Bỏ lọc giá"
        onAction={()=>{updateFilters({priceFilter:null});setLimit(8);}}
      />}
    </View>}
    {categories.length>0&&<View style={{flexDirection:'row',flexWrap:'wrap',gap:s.sm}}>
      <Chip label="Mọi danh mục" selected={!category} onPress={()=>{updateFilters({category:null});setLimit(8);}}/>
      {categories.map(item=><Chip key={item} label={item} selected={category===item}
        onPress={()=>{updateFilters({category:category===item?null:item});setLimit(8);}}/>)}
    </View>}
    <DiscoveryCatalogStatus state={state} onRetry={onRetry}/>
    {(!!value||region!==null||category!==null||priceFilter!==null||hasPrefs)&&<View style={{flexDirection:'row',alignItems:'center',gap:s.sm}}>
      <Text accessibilityLiveRegion="polite" style={{...type.bodyStrong,flex:1,color:c.primary}}>
        {places.length>0?(hasPrefs?recommendation.items.length:filtered.length)+' địa điểm phù hợp':''}
      </Text>
      <TextAction label="Xóa bộ lọc" onPress={clear}/>
    </View>}
    {places.length>0&&(hasPrefs?<>
      <Text accessibilityRole="header" style={{...type.section,color:c.primary}}>Địa điểm phù hợp với sở thích</Text>
      {recommendation.insufficientCoverage&&recommendation.coverageNotice&&<FeedbackBanner
        severity="info"
        message={recommendation.coverageNotice}
        actionLabel="Bỏ sở thích"
        onAction={()=>{setPreferences([]);setLimit(8);}}
      />}
      {recommendation.items.length>0?<>
        <HeritageDestinationGrid items={recommendation.items.slice(0,limit)} reasonsById={recommendation.reasonsById} onOpen={onOpenDestination}/>
        {recommendation.items.length>limit&&<TextAction label="Xem thêm địa điểm" onPress={()=>setLimit(limit+8)}/>}
      </>:!recommendation.coverageNotice&&<EmptyState title="Chưa có địa điểm phù hợp" detail="Thử đổi hoặc bỏ thẻ sở thích."/>}
      <Text style={{...type.caption,color:c.secondary}}>Gợi ý đối chiếu từ thẻ danh mục hiện có, không tạo địa điểm ngoài nguồn.</Text>
    </>:results?<>
      {!filtered.length?<EmptyState title="Chưa có địa điểm phù hợp" detail="Thử từ khóa khác hoặc xóa bộ lọc."/>:<>
        <HeritageDestinationGrid items={filtered.slice(0,limit)} onOpen={onOpenDestination}/>
        {filtered.length>limit&&<TextAction label="Xem thêm địa điểm" onPress={()=>setLimit(limit+8)}/>}
        <Text style={{...type.caption,color:c.secondary}}>Chi phí tham khảo theo từng địa điểm, không phải tổng ngân sách chuyến đi.</Text>
      </>}
    </>:categories.map(item=><View key={item} style={{gap:s.md}}>
      <Text accessibilityRole="header" style={{...type.section,color:c.primary}}>{item}</Text>
      <HeritageDestinationGrid items={places.filter(p=>exploreCategory(p)===item).slice(0,4)} onOpen={onOpenDestination}/>
      <TextAction label={'Xem tất cả · '+item} onPress={()=>{updateFilters({category:item});setLimit(8);}}/>
    </View>))}
  </HeritagePage>;
}
