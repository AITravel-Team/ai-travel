import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import type { ReactNode } from 'react';
import { semanticTheme as t } from '../../theme';
import { TextField } from '../../components/ui/TextField';
import { TextAction } from '../../components/ui/TextAction';
import { FocusRing } from '../../components/ui/FocusRing';
import { ActionButton } from '../../components/ui/ActionButton';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { DiscoveryFrame } from './DiscoveryFrame';
import { DiscoveryCatalogStatus, DiscoveryTile } from './DiscoveryCatalog';
import { DiscoveryMedia, DiscoveryPhotoCredits } from './DiscoveryMedia';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { useDiscoveryStyles } from './discoveryStyles';
import { exploreStyles as e } from './exploreStyles';
import { EXPLORE_PAGE_SIZE, exploreCategory, filterExplorePlaces, hasExplorePhoto, heritagePlaces, naturePlaces } from './exploreModel';
import type { DiscoveryCatalogState } from './discoveryState';
export interface ExploreScreenProps {
  state: DiscoveryCatalogState;
  onRetry: () => void;
  onOpenDestination: (id: string) => void;
  onOpenPlanner?: () => void;
  navigation?: ReactNode;
  search?: { query: string; onQueryChange: (query: string) => void };
}
const categoryIcons = {
  'Văn hóa': require('./explore-assets/culture.png'),
  'Lịch sử': require('./explore-assets/history.png'),
  'Tham quan': require('./explore-assets/discover.png'),
  'Vui chơi': require('./explore-assets/fun.png'),
  'Ăn uống': require('./explore-assets/food.png'),
  'Mua sắm': require('./explore-assets/shopping.png'),
} as const;
function BrowseOption({ label, selected, onPress, grid = false, count }: { label: string; selected: boolean; onPress: () => void; grid?: boolean; count?: number }) {
  const s = useDiscoveryStyles();
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected }} onPress={onPress}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    style={({ pressed }) => [grid ? e.category : s.filterButton, { borderColor: focused ? t.focus.button.ringColor : 'transparent', backgroundColor: selected ? t.color.action.primary : pressed ? t.color.surface.selected : t.color.surface.default }]}>
    {grid && label in categoryIcons && <Image source={categoryIcons[label as keyof typeof categoryIcons]} accessible={false} style={{ width: t.spacing.xl, height: t.spacing.xl }} />}
    <Text style={[grid ? s.caption : s.strong, { color: selected ? t.color.surface.default : t.color.text.primary, textAlign: 'center' }]}>{label}</Text>{count !== undefined && <Text style={s.caption}>{count} điểm</Text>}
  </Pressable>;
}
export function ExploreScreen({ state, onRetry, onOpenDestination, onOpenPlanner, navigation, search }: ExploreScreenProps) {
  const s = useDiscoveryStyles();
  const [showDataNote, setShowDataNote] = useState(false);
  const [localQuery, setLocalQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [allResults, setAllResults] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroFocused, setHeroFocused] = useState(false);
  const [themeFocused, setThemeFocused] = useState<string | null>(null);
  const places = state.status === 'ready' ? presentDiscoveryCatalog(state.catalog) : [];
  const query = search?.query ?? localQuery;
  const categories = [...new Set(places.map(exploreCategory))];
  const regions = [...new Set(places.map(p => p.region))];
  const resultsMode = !!(query.trim() || category || region || allResults);
  const filtered = filterExplorePlaces(places, query, region, category);
  const featured = places.filter(hasExplorePhoto).slice(0, 3);
  const hero = featured[heroIndex % Math.max(featured.length, 1)];
  const heritage = heritagePlaces(places);
  const nature = naturePlaces(places);
  const natureWithPhotos = nature.filter(hasExplorePhoto);
  const isResearch = state.status === 'ready' && state.catalog.some(p => p.discoveryContent && !p.catalogSnapshot);
  const isMock = state.status === 'ready' && state.catalog.some(p => p.evidence.status === 'mock');
  const changeQuery = (value: string) => { setLocalQuery(value); search?.onQueryChange(value); setPage(1); };
  const chooseCategory = (value: string | null) => { setCategory(value); setPage(1); setAllResults(true); };
  const clear = () => { changeQuery(''); setCategory(null); setRegion(null); setAllResults(false); setPage(1); };
  const heading = (title: string, detail?: string) => <View style={e.sectionHeading}><Text accessibilityRole="header" style={s.section}>{title}</Text>{!!detail && <Text style={s.body}>{detail}</Text>}</View>;
  return <DiscoveryFrame navigation={navigation}><View style={s.content}>
    <View style={{ gap: t.spacing.md }}>
      <Text style={[s.caption, e.eyebrow]}>Đà Nẵng – Hội An</Text>
      <Text accessibilityRole="header" style={s.title}>Khám phá miền Trung</Text>
      <Text style={s.body}>Một miền di sản. Muôn cách trải nghiệm.</Text>
    </View>
    <TextField label="Tìm địa điểm" placeholder="Phố cổ, biển, bảo tàng…" value={query} onChangeText={changeQuery} returnKeyType="search" autoCorrect={false} />
    {places.length > 0 && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: t.spacing.sm, padding: t.focus.button.gap }}>
      <BrowseOption label="Tất cả" selected={!region} onPress={() => { setRegion(null); setPage(1); }} />
      {regions.map(value => <BrowseOption key={value} label={value} selected={region === value} onPress={() => { setRegion(value); setPage(1); }} />)}
    </ScrollView>}
    <DiscoveryCatalogStatus state={state} onRetry={onRetry} />
    {!resultsMode && hero && <View style={e.section}>
      <View style={{ position: 'relative' }}><Pressable onFocus={() => setHeroFocused(true)} onBlur={() => setHeroFocused(false)} accessibilityRole="button" accessibilityLabel={`Khám phá ${hero.name}`} onPress={() => onOpenDestination(hero.id)} style={({ pressed }) => [e.hero, { opacity: pressed ? 0.9 : 1 }]}>
        <DiscoveryMedia photo={hero.photoKey === 'hoi-an' ? 'hoi-an-explore' : hero.photoKey} remotePhoto={hero.content?.photo} name={hero.name} aspectRatio={1.3} fullBleed />
        <View style={e.heroCopy}>
          <Text style={[s.caption, e.lime]}>Gợi mở hành trình · {hero.region}</Text>
          <Text style={[s.title, e.white]}>{hero.name}</Text>
          {!!hero.content?.summary && <Text style={[s.body, e.white]}>{hero.content.summary}</Text>}
          <Text style={[s.strong, e.lime]}>Khám phá điểm đến</Text>
        </View>
      </Pressable><FocusRing visible={heroFocused} /></View>
      {featured.length > 1 && <View style={[s.row, { justifyContent: 'space-between', alignItems: 'center' }]}>
        <Text style={s.caption}>{heroIndex + 1} / {featured.length} điểm đến gợi mở</Text>
        <TextAction label="Điểm đến tiếp theo" onPress={() => setHeroIndex((heroIndex + 1) % featured.length)} />
      </View>}
    </View>}
    {places.length > 0 && <View style={e.section}>
      {!resultsMode && heading('Đi theo điều bạn thích')}
      <View style={e.grid}>
        {categories.map(value => <BrowseOption grid={!resultsMode} key={value} label={value.charAt(0).toLocaleUpperCase('vi-VN') + value.slice(1)} count={!resultsMode ? places.filter(p => exploreCategory(p) === value).length : undefined} selected={category === value} onPress={() => chooseCategory(category === value ? null : value)} />)}
      </View>
    </View>}
    {!resultsMode && heritage[0] && heritage.length >= 3 && <View style={e.section}>
      {heading('Chạm vào di sản', 'Những câu chuyện còn hiện hữu trong kiến trúc, nghệ thuật và nếp sống miền Trung.')}
      <View style={e.bento}>
        <View style={e.bentoLarge}><DiscoveryTile place={heritage[0]} onOpen={onOpenDestination} aspectRatio={0.56} explore /></View>
        <View style={e.bentoSmall}>{heritage.slice(1).map(place => <DiscoveryTile key={place.id} place={place} onOpen={onOpenDestination} aspectRatio={1.15} explore />)}</View>
      </View>
    </View>}
    {!resultsMode && natureWithPhotos.length >= 2 && <View style={e.section}>
      {heading('Trốn khỏi phố thị', 'Đổi nhịp giữa biển xanh và những khoảng trời rộng.')}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: t.spacing.lg, padding: t.focus.button.gap }}>
        {natureWithPhotos.map(place => <View key={place.id} style={{ width: t.layout.controlMinHeight * 5 }}><DiscoveryTile place={place} onOpen={onOpenDestination} aspectRatio={1.25} explore /></View>)}
      </ScrollView>
    </View>}
    {!resultsMode && places.length > 0 && <View style={e.section}>
      {heading('Trải nghiệm chất địa phương')}
      {categories.filter(value => /ăn uống|mua sắm|lịch sử|văn hóa/.test(value)).map(value => <Pressable key={value} onFocus={() => setThemeFocused(value)} onBlur={() => setThemeFocused(null)} accessibilityRole="button" accessibilityLabel={`Khám phá nhóm ${value}`} onPress={() => chooseCategory(value)} style={e.themeRow}>
        <FocusRing visible={themeFocused === value} /><Text style={s.section}>{value === 'ăn uống' ? 'Hương vị miền Trung' : value === 'mua sắm' ? 'Nhịp sống những khu chợ' : value === 'lịch sử' ? 'Dấu thời gian' : 'Văn hóa địa phương'}</Text>
        <Text style={s.caption}>{places.filter(p => exploreCategory(p) === value).length} địa điểm · Xem bộ sưu tập</Text>
      </Pressable>)}
    </View>}
    {!resultsMode && onOpenPlanner && <View style={e.planner}>
      <Text style={[s.caption, e.lime]}>AI Travel Planner</Text>
      <Text style={[s.title, e.white]}>Biến cảm hứng thành hành trình.</Text>
      <Text style={[s.body, e.white]}>Lên kế hoạch theo thời gian, sở thích và ngân sách của bạn.</Text>
      <ActionButton label="Lập kế hoạch chuyến đi" variant="secondary" onPress={onOpenPlanner} />
    </View>}
    {places.length > 0 && <View style={e.section}>
      <View style={[s.row, { justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }]}>
        <Text accessibilityRole="header" style={s.section}>{resultsMode ? 'Kết quả khám phá' : 'Tất cả điểm đến'}</Text>
        <Text accessibilityLiveRegion="polite" style={s.caption}>{filtered.length} địa điểm</Text>
      </View>
      {resultsMode && <TextAction label="Xóa tìm kiếm và bộ lọc" onPress={clear} />}
      {filtered.length === 0 && <FeedbackBanner severity="info" message="Chưa tìm thấy địa điểm phù hợp" detail="Thử tên địa điểm khác hoặc xóa bộ lọc." actionLabel="Xem tất cả địa điểm" onAction={clear} />}
      {filtered.slice(0, page * EXPLORE_PAGE_SIZE).map(place => <View key={place.id} style={{ paddingVertical: t.spacing.md, borderBottomWidth: 1, borderColor: t.color.border.subtle }}><DiscoveryTile place={place} onOpen={onOpenDestination} compact explore /></View>)}
      {filtered.length > 0 && <View style={e.pagination}>
        <Text style={s.caption}>Đang hiển thị {Math.min(page * EXPLORE_PAGE_SIZE, filtered.length)} / {filtered.length} địa điểm trong danh sách hiện có.</Text>
        {page * EXPLORE_PAGE_SIZE < filtered.length && <ActionButton label="Xem thêm địa điểm" variant="outline" onPress={() => setPage(page + 1)} />}
      </View>}
    </View>}
    {isResearch && <View style={{ gap: t.spacing.xs }}>
      <Text style={s.caption}>Giới thiệu tham khảo · Dữ liệu đang được đối soát</Text>
      <TextAction label={showDataNote ? 'Thu gọn' : 'Xem giới hạn dữ liệu'} onPress={() => setShowDataNote(!showDataNote)} />
      {showDataNote && <Text style={s.caption}>Giá, giờ và thời lượng chưa được xác nhận đầy đủ để dùng lập lịch.</Text>}
    </View>}
    {isMock && <Text style={s.caption}>Dữ liệu mẫu · Xem giới hạn, giá, giờ và nguồn tại từng địa điểm.</Text>}
    <DiscoveryPhotoCredits remotePhotos={filtered.flatMap(p => p.content?.photo ? [p.content.photo] : [])} photos={filtered.flatMap(p => !p.content?.photo && p.photoKey ? [p.photoKey === 'hoi-an' ? 'hoi-an-explore' : p.photoKey] : [])} />
  </View></DiscoveryFrame>;
}
