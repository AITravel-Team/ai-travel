import { Image, Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { HomeScreenProps } from './HomeScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t, v5 } from '../../theme';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { HeritageDestinationGrid } from './HeritageDestinationCard';
import { exploreCategory, normalizeExploreText } from './exploreModel';

export function HeritageHomeScreen({
  state,
  onRetry,
  onOpenPlanner,
  onOpenDestination,
  onOpenExplore,
  navigation,
}: HomeScreenProps) {
  const type = useComponentTypography();
  const viewportWidth = useWindowDimensions().width;
  const wideWeb = Platform.OS === 'web' && viewportWidth >= 900;
  const places = state.status === 'ready' ? presentDiscoveryCatalog(state.catalog) : [];
  const featured = places
    .filter((place) =>
      /chua cau|pho co hoi an|ngu hanh son|linh ung/.test(normalizeExploreText(place.name)),
    );
  const featuredIds = new Set(featured.map((place) => place.id));
  const highlights = [
    ...featured,
    ...places.filter((place) => !featuredIds.has(place.id)),
  ].slice(0, 6);
  const categories = [...new Set(places.map(exploreCategory))].sort((a, b) =>
    a.localeCompare(b, 'vi'),
  );

  return (
    <HeritagePage navigation={navigation}>
      <View style={{ gap: t.spacing.lg }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: t.spacing.md,
          }}
        >
          <View style={{ gap: t.spacing.xs }}>
            <Text style={{ ...type.label, color: t.color.text.primary, letterSpacing: 0.5 }}>
              AI TRAVEL
            </Text>
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>
              Đà Nẵng · Hội An
            </Text>
          </View>
          <TextAction
            label="Khám phá"
            accessibilityLabel="Mở danh sách điểm đến"
            onPress={onOpenExplore}
          />
        </View>

        <View style={{ gap: t.spacing.xs }}>
          <Text accessibilityRole="header" style={{ ...type.title, color: t.color.text.primary }}>
            Một miền Trung, nhiều điều để nhớ.
          </Text>
          <Text style={{ ...type.body, color: t.color.text.secondary }}>
            Tìm cảm hứng cho chuyến đi tiếp theo của bạn.
          </Text>
        </View>

        <DiscoveryCatalogStatus state={state} onRetry={onRetry} />

        <View
          style={{
            position: 'relative',
            minHeight: v5.layout.heroMediaHeight,
            justifyContent: 'flex-end',
            overflow: 'hidden',
            borderRadius: t.radius.readingSurface,
            backgroundColor: t.color.text.primary,
          }}
        >
          <Image
            accessible={false}
            source={heritagePhotos.bridge}
            resizeMode="cover"
            style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
          />
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: t.color.text.primary, opacity: 0.48 },
            ]}
          />
          <View style={{ padding: t.spacing.lg, gap: t.spacing.sm }}>
            <Text style={{ ...type.caption, color: t.color.surface.default }}>
              ĐÀ NẴNG · HỘI AN
            </Text>
            <Text
              accessibilityRole="header"
              style={{ ...type.section, color: t.color.surface.default }}
            >
              Di sản bên sông, ngày xanh bên biển.
            </Text>
            <Text style={{ ...type.body, color: t.color.surface.default }}>
              Lên lịch trình phù hợp với thời gian và ngân sách của bạn.
            </Text>
            <View
              style={{
                width: '100%',
                maxWidth: v5.layout.maxWidth,
                alignSelf: 'center',
              }}
            >
              <ActionButton label="Lập kế hoạch chuyến đi" onPress={onOpenPlanner} />
            </View>
          </View>
        </View>

        <View
          style={{
            gap: t.spacing.md,
            width: '100%',
            maxWidth: wideWeb ? 960 : undefined,
            alignSelf: 'center',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: t.spacing.sm,
            }}
          >
            <Text accessibilityRole="header" style={{ ...type.section, color: t.color.text.primary }}>
              Điểm đến nổi bật
            </Text>
            <TextAction label="Xem tất cả" onPress={onOpenExplore} />
          </View>

          {highlights.length ? (
            <HeritageDestinationGrid
              items={highlights}
              onOpen={onOpenDestination}
              tiles={wideWeb}
              maxTileWidth={wideWeb ? v5.layout.destinationTileMaxWidth : undefined}
            />
          ) : state.status === 'ready' ? (
            <Text style={{ ...type.body, color: t.color.text.secondary }}>
              Chưa có điểm đến để hiển thị. Hãy thử tải lại danh mục.
            </Text>
          ) : null}
        </View>

        {categories.map((category) => {
          const categoryPlaces = places.filter((place) => exploreCategory(place) === category);
          return (
            <View key={category} style={{ gap: t.spacing.md }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: t.spacing.sm,
                }}
              >
                <Text accessibilityRole="header" style={{ ...type.section, color: t.color.text.primary }}>
                  {category.charAt(0).toLocaleUpperCase('vi-VN') + category.slice(1)}
                </Text>
                {categoryPlaces.length > 4 && (
                  <TextAction label="Xem thêm" onPress={onOpenExplore} />
                )}
              </View>
              <HeritageDestinationGrid
                items={categoryPlaces.slice(0, 4)}
                onOpen={onOpenDestination}
                tiles={wideWeb}
                maxTileWidth={wideWeb ? v5.layout.destinationTileMaxWidth : undefined}
              />
            </View>
          );
        })}

        <Text style={{ ...type.caption, color: t.color.text.secondary }}>
          Thông tin điểm đến chỉ mang tính tham khảo; giá và giờ hoạt động chưa được xác minh đầy đủ.
        </Text>
        <View style={{ height: v5.space.xxl }} />
      </View>
    </HeritagePage>
  );
}
