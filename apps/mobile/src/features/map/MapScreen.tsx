import { usePublishedContent } from '../../services/usePublishedContent';
import {v5} from '../../theme';
import {utilityIconSources} from './utilityIcons';
import utilityData from './utilityData.json';
import {utilityLabels,type UtilityKind,type UtilityPoint} from './utilityImport';
import {useCallback,useEffect,useMemo,useRef,useState,type ComponentRef} from 'react';
import {Animated,AppState,Image,Linking,PanResponder,Platform,Pressable,ScrollView,StyleSheet,Text,View,useWindowDimensions} from 'react-native';
import {useFocusEffect} from 'expo-router';
import {requestMapLocation,locationMessage,waitLocationForeground,type LocationState} from './location';
import {locationProvider} from './locationProvider';
import {SafeAreaView} from 'react-native-safe-area-context';
import type {Itinerary} from '@ai-travel/domain';
import type {DiscoveryCatalogState} from '../discovery/discoveryState';
import {presentDiscoveryPlace} from '../discovery/discoveryPresentation';
import {
  EMPTY_EXPLORE_FILTERS,
  EXPLORE_PRICE_FILTER_OPTIONS,
  evaluatePriceFilterNotice,
  type ExploreFilterState,
} from '../discovery/exploreModel';
import {catalogMapPoints,filterMapPoints,itineraryMapPoints,type MapPoint} from './mapModel';
import {MapCanvas} from './MapCanvas';
import type {MapStatus} from './MapCanvas.types';
import {semanticTheme as t,primitiveTokens} from '../../theme';
import {useComponentTypography} from '../../components/ui/ComponentTypography';
import {BottomNavigation} from '../../components/ui/BottomNavigation';
import {TextAction} from '../../components/ui/TextAction';
import {ActionButton} from '../../components/ui/ActionButton';
import {HeritageSearchBar} from '../../components/ui/HeritageSearchBar';
import {DestinationCover} from '../discovery/DestinationCover';
import {poiCoverSource} from '../discovery/poiCoverImages';
import {mapDayColor,mapPoiDetails,nearestDetent,routeLegLabel,sheetDetents,stopTime} from './mapPresentation';
import {directionUrls,openDirections} from './directions';
import {createRoutingClient,routeErrorMessage,initialRoutingMode,routeKey,routingPairs,type RouteResult,type RoutingMode} from './routing';
const EMPTY:never[]=[];
const COLORS=[t.color.action.primary,primitiveTokens.color.warning,primitiveTokens.color.info];
const routingClient=createRoutingClient({headers:Platform.OS==='web'?undefined:{'User-Agent':'AITravel/0.1 (+https://github.com/AITravel-Team/ai-travel)'}});
function readPublishedUtilities(value: unknown): UtilityPoint[] | undefined {
  if (!value || typeof value !== 'object' || !('points' in value) || !Array.isArray(value.points)) return;
  if (!value.points.every(p => p && typeof p.key === 'string' && typeof p.name === 'string'
    && typeof p.sourceUrl === 'string' && ['hospital', 'police', 'pharmacy'].includes(p.utilityKind)
    && Number.isFinite(p.coordinates?.lat) && Number.isFinite(p.coordinates?.lng))) return;
  return value.points as UtilityPoint[];
}
const ROUTING_ENABLED=__DEV__&&process.env.EXPO_PUBLIC_MAP_ROUTING_ENABLED==='true';
function imageUri(id:string){
 const source=poiCoverSource(id);if(!source)return undefined;
 const resolved=typeof Image.resolveAssetSource==='function'?Image.resolveAssetSource(source):source;
 const uri=typeof resolved==='string'?resolved:!Array.isArray(resolved)&&typeof resolved==='object'&&resolved&&'uri' in resolved?resolved.uri:undefined;
 if(typeof uri!=='string')return undefined;
 try{const url=new URL(uri,Platform.OS==='web'&&typeof window!=='undefined'?window.location.href:'https://github.com/AITravel-Team/ai-travel/');return ['http:','https:'].includes(url.protocol)?url.href:undefined;}catch{return undefined;}
}
interface Props {state:DiscoveryCatalogState;itinerary:Itinerary|null;initialMode:'places'|'itinerary';initialPoiId?:string;draftActive?:boolean;filterState?:ExploreFilterState;onFilterStateChange?:(next:ExploreFilterState)=>void;onRetry:()=>void;onBack:()=>void;onOpenPoi:(id:string)=>void;onOpenPlanner:()=>void;}
type RouteState={key:string;status:'loading'|'ready'|'error';result?:RouteResult;busyLeg?:string};
export function MapScreen({state,itinerary,initialMode,initialPoiId,draftActive,filterState,onFilterStateChange,onRetry,onBack,onOpenPoi,onOpenPlanner}:Props){
 const type=useComponentTypography(),{width,fontScale}=useWindowDimensions(),wide=width>=840;
 const [mode,setMode]=useState<'places'|'itinerary'|'utilities'>(initialMode),[day,setDay]=useState<number|null>(itinerary?.days[0]?.dayIndex??null);
 const [localFilters,setLocalFilters]=useState<ExploreFilterState>(EMPTY_EXPLORE_FILTERS);
 const activeFilters=filterState??localFilters;
 const updateFilters=(patch:Partial<ExploreFilterState>)=>{const next:ExploreFilterState={...activeFilters,...patch};if(!filterState)setLocalFilters(next);onFilterStateChange?.(next);};
 const region=activeFilters.region,category=activeFilters.category,query=activeFilters.query,priceFilter=activeFilters.priceFilter;
 const [selected,setSelected]=useState<string|null>(initialPoiId??null),[detent,setDetent]=useState(1),[listOnly,setListOnly]=useState(fontScale>=1.5);
 const [mapStatus,setMapStatus]=useState<MapStatus>('loading'),[retry,setRetry]=useState(0),[fit,setFit]=useState(0),[bodyHeight,setBodyHeight]=useState(500);
 const [routingMode,setRoutingMode]=useState<RoutingMode|null>(initialRoutingMode(itinerary?.inputSnapshot.transport));
 const [requestRoutes,setRequestRoutes]=useState(false),[routeRetry,setRouteRetry]=useState(0),[routeState,setRouteState]=useState<RouteState|null>(null),[directionError,setDirectionError]=useState<string|null>(null);
 const [retryLeg,setRetryLeg]=useState<{previous:RouteResult;fromKey:string;toKey:string}|undefined>();
 const [locationState,setLocationState]=useState<LocationState>({status:'idle'}),[locationRequest,setLocationRequest]=useState(0),[locationHelpError,setLocationHelpError]=useState<string|null>(null);
 const locationController=useRef<AbortController|null>(null),permissionPhase=useRef(false);
 const clearLocation=useCallback(()=>{locationController.current?.abort();locationController.current=null;permissionPhase.current=false;setLocationState({status:'idle'});setFit(n=>n+1);},[]);
 useFocusEffect(useCallback(()=>()=>clearLocation(),[clearLocation]));
 useEffect(()=>{const sub=AppState.addEventListener('change',state=>{if(state==='background'&&!permissionPhase.current)clearLocation();});return()=>sub.remove();},[clearLocation]);
 const locate=async()=>{
  if(locationController.current)return;setLocationHelpError(null);setSelected(null);setListOnly(false);
  const controller=new AbortController();locationController.current=controller;permissionPhase.current=true;
  const provider={...locationProvider,authorize:async()=>{
   const answer=await locationProvider.authorize();
   // Android/iOS permission sheets may briefly change AppState. Wait for their dismissal,
   // but never read a fix while the app actually remains in the background.
   if(Platform.OS!=='web'&&AppState.currentState!=='active'&&!controller.signal.aborted){
    const active=await waitLocationForeground(()=>AppState.currentState==='active',changed=>{const sub=AppState.addEventListener('change',changed);return()=>sub.remove();},controller.signal);
    if(!active)controller.abort();
   }
   return answer;
  }};
  await requestMapLocation(provider,controller.signal,state=>{if(locationController.current!==controller)return;if(state.status!=='requesting')permissionPhase.current=false;if(state.status==='locating'&&Platform.OS!=='web'&&AppState.currentState!=='active'){controller.abort();return;}setLocationState(state);if(state.status==='ready')setLocationRequest(n=>n+1);});
  if(locationController.current===controller){locationController.current=null;permissionPhase.current=false;if(controller.signal.aborted)setLocationState({status:'idle'});}
 };
 const userLocation=locationState.status==='ready'?locationState.fix:null;
 const locationBusy=locationState.status==='requesting'||locationState.status==='locating';
 const locationSettings=async()=>{try{if(Platform.OS==='android'&&locationState.status==='error'&&locationState.code==='services-off')await Linking.sendIntent('android.settings.LOCATION_SOURCE_SETTINGS');else await Linking.openSettings();}catch{setLocationHelpError('Chưa mở được cài đặt. Hãy mở Cài đặt của thiết bị để kiểm tra quyền vị trí.');}};
 useEffect(()=>{if(fontScale>=1.5)setListOnly(true);},[fontScale]);
 const listRef=useRef<ComponentRef<typeof ScrollView>>(null),positions=useRef(new Map<string,number>());
 const catalog=state.status==='ready'?state.catalog:EMPTY;
 const [utilityCategory,setUtilityCategory]=useState<UtilityKind|null>(null),[utilityQuery,setUtilityQuery]=useState('');
 const publishedUtilities=usePublishedContent(mode==='utilities'?'utilities':null,readPublishedUtilities);
 const utilityPoints=publishedUtilities??(utilityData.points as UtilityPoint[]);
 const places=useMemo(()=>catalogMapPoints(catalog),[catalog]);
 const priceNotice=useMemo(()=>evaluatePriceFilterNotice(places,priceFilter),[places,priceFilter]);
 const tripPoints=useMemo(()=>itinerary?itineraryMapPoints(itinerary,catalog,day):[],[itinerary,catalog,day]);
 const points=useMemo(()=>mode==='places'?filterMapPoints(places,region,category,query,priceFilter):mode==='utilities'?filterMapPoints(utilityPoints,null,utilityCategory?utilityLabels[utilityCategory]:null,utilityQuery):tripPoints,[mode,places,region,category,query,priceFilter,tripPoints,utilityCategory,utilityQuery]);
 const markers=useMemo(()=>points.filter(p=>p.coordinates).map(p=>({...p,photoUri:p.utilityKind?undefined:imageUri(p.poiId)})),[points]);
 const currentRouteKey=mode==='itinerary'&&routingMode?routeKey(points,routingMode):'';
 const activeRoute=routeState?.key===currentRouteKey?routeState:null;
 const result=activeRoute?.result;
 const paths=useMemo(()=>result?.paths??[],[result]);
 const detents=sheetDetents(bodyHeight,fontScale),sheetHeight=wide?bodyHeight:detents[detent]!;
 const animatedHeight=useRef(new Animated.Value(sheetHeight)).current,dragStart=useRef(sheetHeight);
 useEffect(()=>{animatedHeight.setValue(sheetHeight);},[sheetHeight,animatedHeight]);
 const drag=useMemo(()=>PanResponder.create({onStartShouldSetPanResponder:()=>!wide&&!listOnly,onMoveShouldSetPanResponder:(_,g)=>!wide&&!listOnly&&Math.abs(g.dy)>8&&Math.abs(g.dy)>Math.abs(g.dx),onPanResponderGrant:()=>{dragStart.current=sheetHeight;},onPanResponderMove:(_,g)=>animatedHeight.setValue(Math.max(detents[0],Math.min(detents[2],dragStart.current-g.dy))),onPanResponderRelease:(_,g)=>{const index=nearestDetent(detents,dragStart.current-g.dy);animatedHeight.setValue(detents[index]!);setDetent(index);},onPanResponderTerminate:()=>animatedHeight.setValue(sheetHeight)}),[sheetHeight,wide,listOnly,bodyHeight,fontScale]);
 const choose=useCallback((key:string)=>{setSelected(key);setDetent(1);setDirectionError(null);},[]);
 useEffect(()=>{if(state.status==='ready'&&selected&&!points.some(p=>p.key===selected))setSelected(null);},[points,selected,state.status]);
 useEffect(()=>{if(selected&&detent>0){const y=positions.current.get(selected);if(y!==undefined)listRef.current?.scrollTo({y,animated:false});}},[selected,detent,points]);
 useEffect(()=>{
  if(!ROUTING_ENABLED||!requestRoutes||!routingMode||!currentRouteKey)return;
  const controller=new AbortController();let active=true;const target=retryLeg?.previous.requestKey===currentRouteKey?retryLeg:undefined;setRouteState({key:currentRouteKey,status:'loading',result:target?.previous,busyLeg:target?.fromKey});
  void routingClient.route(points,routingMode,controller.signal,target).then(value=>{if(active&&!controller.signal.aborted)setRouteState({key:currentRouteKey,status:'ready',result:value});}).catch(()=>{if(active&&!controller.signal.aborted)setRouteState({key:currentRouteKey,status:'error',result:target?.previous});});
  return()=>{active=false;controller.abort();};
 },[currentRouteKey,requestRoutes,routeRetry,retryLeg]);
 useEffect(()=>{setDay(itinerary?.days[0]?.dayIndex??null);setRoutingMode(initialRoutingMode(itinerary?.inputSnapshot.transport));setRequestRoutes(false);},[itinerary?.id]);
 const retryOneLeg=(fromKey:string,toKey:string)=>{if(!result||activeRoute?.status==='loading')return;setRetryLeg({previous:result,fromKey,toKey});setRouteRetry(n=>n+1);};
 const selectedPoint=points.find(p=>p.key===selected),selectedPoi=selectedPoint&&catalog.find(p=>p.id===selectedPoint.poiId),detail=selectedPoi?mapPoiDetails(selectedPoi):null;
 const selectedUtility=selectedPoint?.utilityKind?utilityPoints.find(p=>p.key===selected):undefined;
 const missing=points.length-markers.length;
 const direct=async(point:MapPoint)=>{setDirectionError(null);try{await openDirections(point.coordinates,Platform.OS,routingMode??undefined,Linking);}catch{setDirectionError('Chưa mở được bản đồ ngoài. Hãy thử lại Chỉ đường.');}};
 const dayColor=(d:number|null)=>mapDayColor(d,COLORS);
 const selectedCard=selectedPoint&&detail&&<View style={s.card}>
      <View style={s.cardImage}><DestinationCover place={presentDiscoveryPlace(selectedPoi!)}/></View>
      <Text accessibilityRole="header" style={[type.section,s.ink]}>{selectedPoint.name}</Text><Text style={[type.caption,s.sub]}>{selectedPoint.region}</Text>
      {selectedPoint.dayIndex!==null&&<Text style={[type.body,s.ink]}>Ngày {selectedPoint.dayIndex} · Giờ tham quan dự kiến: {stopTime(selectedPoint)}</Text>}
      <Text style={[type.bodyStrong,s.ink]}>{detail.priceText}</Text><Text style={[type.body,s.sub]}>{detail.openingHoursText}</Text>
      {detail.costNotes.map((note,i)=><Text key={i} style={[type.caption,s.sub]}>{note}</Text>)}
      <TextAction label="Chi tiết địa điểm" onPress={()=>onOpenPoi(selectedPoint.poiId)}/>
      <ActionButton label="Chỉ đường" disabled={!directionUrls(selectedPoint.coordinates,Platform.OS,routingMode??undefined)} onPress={()=>void direct(selectedPoint)}/>
      {!selectedPoint.coordinates&&<Text style={[type.caption,s.sub]}>Chưa có tọa độ hợp lệ để chỉ đường.</Text>}
      <Text style={[type.caption,s.sub]}>Mở bản đồ ngoài; chọn phương tiện tại đó nếu cần.</Text>
     </View>;
 const utilityCard=selectedUtility&&<View style={s.card}>
  <Text accessibilityRole="header" style={[type.section,s.ink]}>{selectedUtility.name}</Text>
  <Text style={[type.bodyStrong,s.ink]}>{selectedUtility.category} · Theo dữ liệu OpenStreetMap, chưa xác minh độc lập</Text>
  <Text style={[type.body,s.sub]}>{selectedUtility.address||'Chưa có địa chỉ cụ thể trong tập tin.'}</Text>
  <Text style={[type.body,s.sub]}>Điện thoại: {selectedUtility.phone||'Chưa có thông tin'}</Text>
  <Text style={[type.body,s.sub]}>Giờ theo nguồn: {selectedUtility.hours||'Chưa có thông tin; không mặc định mở 24/7.'}</Text>
  {selectedUtility.utilityKind==='hospital'&&<Text style={[type.caption,s.sub]}>{selectedUtility.emergency==='yes'?'Nguồn có gắn tiếp nhận cấp cứu; cần liên hệ xác nhận khả năng tiếp nhận hiện tại.':selectedUtility.emergency==='no'?'Nguồn ghi không có dịch vụ cấp cứu.':'Chưa xác định cơ sở có tiếp nhận cấp cứu hay không.'}</Text>}
  {selectedUtility.coordinateBasis==='center'&&<Text style={[type.caption,s.sub]}>Tọa độ là tâm khuôn viên, chưa xác minh cổng vào.</Text>}
  <ActionButton label="Chỉ đường tới tiện ích" disabled={!directionUrls(selectedUtility.coordinates,Platform.OS)} onPress={()=>void direct(selectedUtility)}/>
  <TextAction label="Xem nguồn OpenStreetMap" onPress={()=>void Linking.openURL(selectedUtility.sourceUrl).catch(()=>setDirectionError('Chưa mở được nguồn dữ liệu.'))}/>
 </View>;
 const row=(point:MapPoint)=>{
  const isSelected=point.key===selected,leg=result?.legs.find(l=>l.fromKey===point.key);
  return <View key={point.key} onLayout={event=>{positions.current.set(point.key,event.nativeEvent.layout.y);if(isSelected)listRef.current?.scrollTo({y:event.nativeEvent.layout.y,animated:false});}}>
   <View style={[s.row,isSelected&&s.selectedRow]}>
    <Pressable accessibilityRole="button" accessibilityLabel={(point.dayIndex?'Ngày '+point.dayIndex+', ':'')+point.order+'. '+point.name+(point.coordinates?' — xem vị trí':' — chưa có tọa độ')} accessibilityState={{selected:isSelected}} onPress={()=>choose(point.key)} style={s.rowMain}>
     {point.utilityKind?<Image accessible={false} source={utilityIconSources[point.utilityKind]} resizeMode="contain" style={s.utilityIcon}/>:<View style={[s.number,{backgroundColor:dayColor(point.dayIndex)}]}><Text style={[type.bodyStrong,s.white]}>{point.order}</Text></View>}
     <View style={s.rowText}><Text style={[type.bodyStrong,s.ink]}>{point.name}</Text>{point.dayIndex!==null&&<Text style={[type.caption,s.sub]}>Ngày {point.dayIndex} · {stopTime(point)}</Text>}<Text numberOfLines={2} style={[type.caption,s.sub]}>{!point.coordinates?'Chưa có tọa độ':point.address||point.region}</Text></View>
    </Pressable>
    {catalog.some(p=>p.id===point.poiId)&&<TextAction label="Chi tiết" accessibilityLabel={'Chi tiết '+point.name} onPress={()=>onOpenPoi(point.poiId)}/>}
   </View>
   {isSelected&&(point.utilityKind?utilityCard:selectedCard)}
   {isSelected&&directionError&&<Text accessibilityLiveRegion="polite" style={[type.body,s.sub]}>{directionError}</Text>}
   {leg&&<Text style={[type.caption,s.leg,{borderColor:dayColor(point.dayIndex)}]}>{leg.distanceMeters!==null&&leg.durationSeconds!==null?'↓ '+routeLegLabel(leg.distanceMeters,leg.durationSeconds):'↓ '+routeErrorMessage(leg.error)}</Text>}
  </View>;
 };
 const selectMode=(m:'places'|'itinerary'|'utilities')=>{setMode(m);setSelected(null);setDetent(1);setDirectionError(null);};
 return <SafeAreaView style={s.root} edges={['top','left','right']}>
  {fontScale>1.3&&<Text accessibilityRole="header" style={[type.bodyStrong,s.largeTitle]}>{mode==='places'?'Bản đồ khám phá':mode==='utilities'?'Tiện ích':'Bản đồ lịch trình'}</Text>}
  <View style={s.header}><TextAction label="‹ Quay lại" onPress={onBack}/>{fontScale<=1.3&&<Text accessibilityRole="header" style={[type.section,v5.type.headlineSmall,s.brand]}>{mode==='places'?'Bản đồ khám phá':mode==='utilities'?'Tiện ích':'Bản đồ lịch trình'}</Text>}<TextAction label={listOnly?'Bản đồ':'Danh sách'} onPress={()=>setListOnly(!listOnly)}/></View>
  <View style={s.modes}>{(['places','itinerary','utilities'] as const).map(m=><Pressable key={m} accessibilityRole="tab" accessibilityState={{selected:mode===m}} onPress={()=>selectMode(m)} style={[s.mode,mode===m&&s.activeMode]}><Text style={[type.bodyStrong,mode===m?s.white:s.ink]}>{m==='places'?'Địa điểm':m==='utilities'?'Tiện ích':'Lịch trình'}</Text></Pressable>)}</View>
  {mode==='places'?<View style={s.filters}><HeritageSearchBar value={query} onChange={q=>updateFilters({query:q})}/><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>{[null,...new Set(places.map(p=>p.region))].map(r=><Pressable key={r??'all'} onPress={()=>updateFilters({region:r})} accessibilityRole="button" accessibilityState={{selected:region===r}} style={[s.chip,region===r&&s.chosenChip]}><Text style={[type.caption,s.ink]}>{r??'Tất cả khu vực'}</Text></Pressable>)}{EXPLORE_PRICE_FILTER_OPTIONS.map(opt=><Pressable key={opt.id} onPress={()=>updateFilters({priceFilter:priceFilter===opt.id?null:opt.id})} accessibilityRole="button" accessibilityState={{selected:priceFilter===opt.id}} style={[s.chip,priceFilter===opt.id&&s.chosenChip]}><Text style={[type.caption,s.ink]}>{opt.label}</Text></Pressable>)}{[...new Set(places.map(p=>p.category))].map(c=><Pressable key={c} onPress={()=>updateFilters({category:category===c?null:c})} accessibilityRole="button" accessibilityState={{selected:category===c}} style={[s.chip,category===c&&s.chosenChip]}><Text style={[type.caption,s.ink]}>{c}</Text></Pressable>)}</ScrollView>{priceNotice&&<Text style={[type.caption,s.sub]}>{priceNotice.message}</Text>}</View>:mode==='utilities'?<View style={s.filters}><HeritageSearchBar value={utilityQuery} onChange={setUtilityQuery}/><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>{([null,'hospital','police','pharmacy'] as const).map(kind=><Pressable key={kind??'all'} accessibilityRole="button" accessibilityState={{selected:utilityCategory===kind}} onPress={()=>setUtilityCategory(kind)} style={[s.chip,utilityCategory===kind&&s.chosenChip]}><Text style={[type.caption,s.ink]}>{kind?utilityLabels[kind]:'Tất cả tiện ích'}</Text></Pressable>)}</ScrollView></View>:itinerary&&<ScrollView horizontal style={s.dayBar} contentContainerStyle={s.chips}><Pressable accessibilityRole="button" accessibilityState={{selected:day===null}} style={[s.chip,day===null&&s.chosenChip]} onPress={()=>setDay(null)}><Text style={[type.caption,s.ink]}>Tất cả ngày</Text></Pressable>{itinerary.days.map(d=><Pressable key={d.dayIndex} accessibilityRole="button" accessibilityLabel={'Xem bản đồ ngày '+d.dayIndex} accessibilityState={{selected:day===d.dayIndex}} style={[s.chip,{borderColor:dayColor(d.dayIndex)},day===d.dayIndex&&s.chosenChip]} onPress={()=>setDay(d.dayIndex)}><Text style={[type.bodyStrong,s.ink]}>Ngày {d.dayIndex}</Text></Pressable>)}</ScrollView>}
  <View style={s.locationBar}>
   <View style={s.locationActions}><Pressable accessibilityRole="button" accessibilityLabel="Vị trí của tôi" accessibilityState={{busy:locationBusy,disabled:locationBusy}} disabled={locationBusy} onPress={()=>void locate()} style={s.locationButton}><Text style={[type.section,v5.type.headlineSmall,s.brand]}>{locationBusy?'Đang lấy vị trí…':'◎ Vị trí của tôi'}</Text></Pressable>{locationBusy?<View style={s.locationSecondary}><TextAction label="Hủy lấy vị trí" onPress={clearLocation}/></View>:userLocation?<View style={s.locationSecondary}><TextAction label="Xóa vị trí" onPress={clearLocation}/></View>:null}</View>
   <Text accessibilityLiveRegion="polite" style={[type.caption,s.sub]}>{locationMessage(locationState)}</Text>
   {(locationState.status==='denied'||(locationState.status==='error'&&locationState.code==='services-off'))&&(Platform.OS==='web'?<Text style={[type.caption,s.sub]}>Kiểm tra quyền vị trí của trang trong trình duyệt rồi bấm Vị trí của tôi để thử lại.</Text>:<TextAction label="Mở cài đặt vị trí" onPress={()=>void locationSettings()}/>)}
   {locationHelpError&&<Text style={[type.caption,s.sub]}>{locationHelpError}</Text>}
  </View>
  <View style={[s.body,wide&&s.wideBody]} onLayout={event=>{const h=event.nativeEvent.layout.height;if(h>0)setBodyHeight(h);}}>
   {!listOnly&&(markers.length>0||!!userLocation)&&<View style={s.map}><MapCanvas key={retry} points={markers} paths={paths} selectedKey={selected} bottomInset={wide?0:Math.min(sheetHeight,bodyHeight*.6)+t.spacing.lg} fitRequest={fit} userLocation={userLocation} locationRequest={locationRequest} onSelect={choose} onStatus={setMapStatus}/>{mapStatus!=='ready'&&<View style={s.mapNotice}><Text accessibilityLiveRegion="polite" style={[type.caption,s.ink]}>{mapStatus==='loading'?'Đang tải nền bản đồ…':'Chưa tải được nền bản đồ. Danh sách vẫn dùng được.'}</Text>{mapStatus==='error'&&<TextAction label="Thử lại bản đồ" onPress={()=>setRetry(retry+1)}/>}</View>}<Pressable accessibilityRole="button" accessibilityLabel="Xem toàn bộ điểm trên bản đồ" onPress={()=>{setSelected(null);setFit(fit+1);}} style={[s.fit,{bottom:wide?t.spacing.lg:Math.min(sheetHeight,bodyHeight-64)+t.spacing.sm}]}><Text style={[type.bodyStrong,s.ink]}>◎ Toàn tuyến</Text></Pressable></View>}
   {!listOnly&&!userLocation&&missing>0&&markers.length===0&&<View style={{padding:v5.space.lg,gap:v5.space.sm}}>
      <Text accessibilityRole="header" style={[type.section,s.brand]}>Chưa có tọa độ hợp lệ</Text>
      <Text style={[type.body,s.sub]}>Chọn Danh sách để xem các điểm chưa thể đặt ghim.</Text>
    </View>}
   <Animated.View style={[s.sheet,wide?s.sideSheet:listOnly?s.listSheet:{height:animatedHeight}]}>
    {!wide&&!listOnly&&<View testID="map-sheet-handle" {...drag.panHandlers} style={s.handleArea} accessible={false}><View style={s.handle}/></View>}
    <View style={s.sheetHeader}><View style={s.rowText}><Text accessibilityRole="header" style={[type.bodyStrong,s.ink]}>{mode==='utilities'?'Tiện ích hỗ trợ':mode==='places'?'Địa điểm trên bản đồ':day===null?'Toàn bộ hành trình':'Hành trình ngày '+day}</Text><Text style={[type.caption,s.sub]}>{mode==='itinerary'&&!itinerary?'Chưa có lịch trình để hiển thị':`${points.length} ${mode==='utilities'?'tiện ích':mode==='places'?'địa điểm':'điểm dừng'} · ${markers.length} điểm trên bản đồ`}</Text></View>{!wide&&!listOnly&&<TextAction expanded={detent>0} label={detent===0?'Mở danh sách':'Thu gọn'} onPress={()=>setDetent(detent===0?1:0)}/>}</View>
    {!wide&&!listOnly&&<TextAction label={detent===2?'Xem một phần':'Mở rộng danh sách'} onPress={()=>setDetent(detent===2?1:2)}/>}
    {(wide||listOnly||detent>0)?<ScrollView ref={listRef} contentContainerStyle={s.list} keyboardShouldPersistTaps="handled">
     {mode!=='utilities'&&state.status==='loading'&&<Text accessibilityLiveRegion="polite" style={[type.body,s.sub]}>Đang tải địa điểm…</Text>}
     {mode!=='utilities'&&state.status==='error'&&<View><Text style={[type.body,s.sub]}>Chưa tải được tọa độ địa điểm. Kiểm tra mạng; lịch đã lưu không bị thay đổi.</Text><TextAction label="Thử lại dữ liệu" onPress={onRetry}/></View>}
     {mode==='utilities'&&<View style={s.routePanel}><Text style={[type.caption,s.sub]}>YT: Cơ sở y tế · CA: Công an · NT: Nhà thuốc</Text><Text style={[type.caption,s.sub]}>Nguồn: OpenStreetMap / tập tin cung cấp ngày 11/12/2026. Thông tin có thể thiếu hoặc thay đổi; không bảo đảm tiếp nhận cấp cứu hay mở 24/7. Không đưa tiện ích vào lịch tham quan.</Text></View>}
     {mode==='itinerary'&&!itinerary&&<View><Text style={[type.body,s.sub]}>Mở một chuyến đã lưu hoặc tạo lịch trình để xem các điểm theo ngày.</Text><TextAction label="Lập kế hoạch chuyến đi" onPress={onOpenPlanner}/></View>}
     {mode==='itinerary'&&itinerary&&<View style={s.routePanel}>
      <Text style={[type.caption,s.sub]}>{result?.complete?'Đường liền: tuyến theo dữ liệu đường đi. Thời lượng là ước tính, không phải giao thông trực tiếp.':'Bản đồ chỉ vẽ các chặng đã tìm được tuyến. Các điểm dừng vẫn được đánh số.'}</Text>
      <View style={s.chips}>{itinerary.days.filter(d=>day===null||d.dayIndex===day).map(d=><View key={d.dayIndex} style={s.legend}><View style={[s.dot,{backgroundColor:dayColor(d.dayIndex)}]}/><Text style={[type.caption,s.ink]}>Ngày {d.dayIndex}</Text></View>)}</View>
      <Text style={[type.bodyStrong,s.ink]}>Tuyến đường theo phương tiện</Text>
      <View style={s.modes}>{(['car','foot'] as const).map(m=><Pressable key={m} accessibilityRole="radio" accessibilityState={{checked:routingMode===m}} onPress={()=>setRoutingMode(m)} style={[s.chip,routingMode===m&&s.chosenChip]}><Text style={[type.bodyStrong,s.ink]}>{m==='car'?'Ô tô':'Đi bộ'}</Text></Pressable>)}</View>
      {!routingMode&&<Text style={[type.caption,s.sub]}>Chọn phương tiện để xem tuyến. Chưa hỗ trợ tuyến xe máy; không tự đổi phương tiện của chuyến đi.</Text>}
      {!ROUTING_ENABLED?<Text style={[type.caption,s.sub]}>Chưa bật dịch vụ tuyến đường cho bản chạy này. Bạn vẫn xem được các điểm dừng và mở chỉ đường ngoài.</Text>:routingPairs(points).length===0?<Text style={[type.caption,s.sub]}>Một điểm dừng, không cần tuyến nối.</Text>:<><Text style={[type.caption,s.sub]}>Khi xem tuyến, tọa độ các điểm được gửi tới FOSSGIS. Không gửi ngân sách hay nội dung chuyến đi.</Text><ActionButton label={activeRoute?.status==='loading'?'Đang tìm tuyến…':requestRoutes?'Thử lại tuyến đường':'Xem tuyến đường'} disabled={!routingMode||activeRoute?.status==='loading'} onPress={()=>{setRetryLeg(undefined);setRequestRoutes(true);setRouteRetry(n=>n+1);}}/></>}
      {activeRoute?.status==='error'&&<Text accessibilityLiveRegion="polite" style={[type.caption,s.sub]}>Chưa lấy được tuyến. Hãy thử lại; danh sách vẫn dùng được.</Text>}
      {result&&<View><Text accessibilityLiveRegion="polite" style={[type.bodyStrong,s.ink]}>{result.complete&&result.distanceMeters!==null&&result.durationSeconds!==null?routeLegLabel(result.distanceMeters,result.durationSeconds):'Chưa đủ tuyến để tính tổng'}</Text><Text style={[type.caption,s.sub]}>{result.provider} · {result.mode==='car'?'Ô tô':'Đi bộ'} · {new Date(result.fetchedAt).toLocaleString('vi-VN')} · ước tính</Text>{!result.complete&&<View style={s.routePanel}><Text style={[type.caption,s.sub]}>Đã có {result.legs.filter(l=>!l.error).length}/{result.legs.length} chặng. Chặng thiếu không được vẽ và chưa tính vào tổng.</Text>{result.legs.filter(l=>l.error).map(leg=><View key={leg.fromKey+'>'+leg.toKey} style={s.routePanel}><Text style={[type.bodyStrong,s.ink]}>Ngày {leg.dayIndex}: {points.find(p=>p.key===leg.fromKey)?.name??'Điểm đi'} → {points.find(p=>p.key===leg.toKey)?.name??'Điểm đến'}</Text><Text style={[type.caption,s.sub]}>{routeErrorMessage(leg.error)}</Text>{leg.error==='GPS_MISSING'?<Text style={[type.caption,s.sub]}>Cần bổ sung tọa độ trước khi thử lại.</Text>:<ActionButton variant="outline" label={activeRoute?.busyLeg===leg.fromKey&&activeRoute.status==='loading'?'Đang thử lại chặng…':'Thử lại chặng này'} accessibilityLabel={'Thử lại chặng '+(points.find(p=>p.key===leg.fromKey)?.name??'')+' đến '+(points.find(p=>p.key===leg.toKey)?.name??'')} disabled={activeRoute?.status==='loading'} onPress={()=>retryOneLeg(leg.fromKey,leg.toKey)}/>}</View>)}</View>}<TextAction label="Nguồn tuyến đường" onPress={()=>void Linking.openURL('https://routing.openstreetmap.de/about.html').catch(()=>setDirectionError('Chưa mở được thông tin nguồn.'))}/><TextAction label="Báo lỗi bản đồ OpenStreetMap" onPress={()=>void Linking.openURL('https://www.openstreetmap.org/fixthemap').catch(()=>setDirectionError('Chưa mở được trang báo lỗi.'))}/></View>}
     </View>}
     {draftActive&&<Text style={[type.caption,s.sub]}>Đang xem lịch hiện tại. Bản nháp chưa được áp dụng.</Text>}
     {missing>0&&<Text style={[type.caption,s.sub]}>{missing} điểm chưa có tọa độ hợp lệ; không đặt ghim hoặc nối qua điểm thiếu.</Text>}
     {directionError&&<Text accessibilityLiveRegion="polite" style={[type.body,s.sub]}>{directionError}</Text>}
     {(state.status==='ready'||mode==='utilities')&&!points.length&&(mode!=='itinerary'||!!itinerary)&&<View><Text style={[type.body,s.sub]}>Không có địa điểm phù hợp.</Text>{mode!=='itinerary'&&<TextAction label="Xóa bộ lọc" onPress={()=>{updateFilters(EMPTY_EXPLORE_FILTERS);setUtilityCategory(null);setUtilityQuery('');}}/>}</View>}
     {points.map(row)}
    </ScrollView>:<Text numberOfLines={2} style={[type.caption,s.ink]}>{selectedPoint?`${selectedPoint.order}. ${selectedPoint.name}`:'Chạm ghim hoặc mở danh sách để xem chi tiết.'}</Text>}
   </Animated.View>
  </View><BottomNavigation activeRoute={mode!=='itinerary'?'/explore':'/trip-input'}/>
 </SafeAreaView>;
}
const s=StyleSheet.create({
 utilityIcon:{width:t.layout.controlMinHeight,height:t.layout.controlMinHeight},
 locationBar:{paddingHorizontal:t.spacing.md,paddingBottom:t.spacing.sm,gap:t.spacing.xs},locationActions:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},locationSecondary:{flexShrink:1,maxWidth:'45%'},locationButton:{flex:1,minHeight:t.layout.controlMinHeight,minWidth:t.layout.controlMinHeight,justifyContent:'center',paddingHorizontal:t.spacing.sm},
 root:{flex:1,backgroundColor:t.color.surface.canvas},header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:t.spacing.sm,gap:t.spacing.xs},brand:{color:v5.colors.primary,flexShrink:1,textAlign:'center'},largeTitle:{color:t.color.text.primary,paddingHorizontal:t.spacing.md,textAlign:'center'},ink:{color:t.color.text.primary},sub:{color:t.color.text.secondary},white:{color:t.color.surface.default},
 modes:{flexDirection:'row',paddingHorizontal:t.spacing.sm,gap:t.spacing.sm,paddingBottom:t.spacing.sm},mode:{flex:1,minHeight:t.layout.controlMinHeight,alignItems:'center',justifyContent:'center',borderRadius:t.radius.control,backgroundColor:t.color.surface.selected},activeMode:{backgroundColor:t.color.action.primary},filters:{paddingHorizontal:t.spacing.md,gap:t.spacing.sm},chips:{flexDirection:'row',flexWrap:'wrap',gap:t.spacing.sm,paddingBottom:t.spacing.sm,alignItems:'center'},chip:{backgroundColor:v5.colors.surface,borderRadius:v5.radius.control,minHeight:v5.touch,paddingHorizontal:t.spacing.md,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:v5.colors.divider},chosenChip:{borderColor:v5.colors.primary,backgroundColor:v5.colors.successSurface},dayBar:{flexGrow:0,paddingHorizontal:t.spacing.md},
 body:{flex:1,position:'relative',overflow:'hidden',backgroundColor:t.color.surface.selected},wideBody:{flexDirection:'row'},map:{flex:1},mapNotice:{position:'absolute',top:64,start:t.spacing.md,end:64,backgroundColor:t.color.surface.canvas,padding:t.spacing.sm,borderRadius:t.radius.control},fit:{position:'absolute',end:t.spacing.md,minHeight:t.layout.controlMinHeight,paddingHorizontal:t.spacing.md,justifyContent:'center',backgroundColor:t.color.surface.default,borderRadius:t.radius.control,borderWidth:1,borderColor:t.color.border.subtle},
 sheet:{position:'absolute',bottom:0,start:0,end:0,backgroundColor:v5.colors.surface,borderTopStartRadius:v5.radius.hero,borderTopEndRadius:v5.radius.hero,borderTopWidth:1,borderColor:t.color.border.subtle,paddingHorizontal:t.spacing.md,paddingBottom:t.spacing.sm},sideSheet:{position:'relative',width:360,borderRadius:0},listSheet:{height:'100%'},handleArea:{minHeight:t.layout.controlMinHeight,alignItems:'center',justifyContent:'center'},handle:{width:t.layout.controlMinHeight,height:t.spacing.xs,borderRadius:t.radius.control,backgroundColor:t.color.border.subtle},sheetHeader:{flexDirection:'row',alignItems:'center',gap:t.spacing.sm,paddingVertical:t.spacing.sm},list:{gap:t.spacing.sm,paddingBottom:t.spacing.md},row:{flexDirection:'row',alignItems:'center',gap:t.spacing.sm,borderBottomWidth:1,borderColor:t.color.border.subtle,paddingVertical:t.spacing.sm},selectedRow:{backgroundColor:t.color.surface.selected,borderRadius:t.radius.control},rowMain:{flex:1,flexDirection:'row',alignItems:'center',gap:t.spacing.sm,minHeight:t.layout.controlMinHeight},rowText:{flex:1,gap:t.spacing.xs},number:{width:t.layout.controlMinHeight,height:t.layout.controlMinHeight,borderRadius:t.layout.controlMinHeight/2,alignItems:'center',justifyContent:'center',overflow:'hidden'},legend:{flexDirection:'row',alignItems:'center',gap:t.spacing.sm},dot:{width:t.spacing.md,height:t.spacing.md,borderRadius:t.radius.control},leg:{borderStartWidth:2,paddingStart:t.spacing.md,paddingVertical:t.spacing.sm,color:t.color.text.secondary},routePanel:{gap:v5.space.sm,padding:v5.space.md,borderRadius:v5.radius.control,backgroundColor:v5.colors.low},card:{gap:t.spacing.sm,paddingVertical:t.spacing.md,borderBottomWidth:1,borderColor:t.color.border.subtle},cardImage:{height:144,borderRadius:t.radius.media,overflow:'hidden'}
});
