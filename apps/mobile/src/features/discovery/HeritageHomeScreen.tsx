import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { HomeScreenProps } from './HomeScreen';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { Card, EmptyState } from '../../components/ui/V5Primitives';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t, v5 } from '../../theme';
import { DiscoveryCatalogStatus, DiscoveryTile } from './DiscoveryCatalog';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { filterExplorePlaces, normalizeExploreText } from './exploreModel';
import { HeritageDestinationGrid, RegionPicker } from './HeritageDestinationCard';

const CATEGORY_TABS = ['Tất cả', 'Di sản', 'Biển & Thiên nhiên', 'Ẩm thực'] as const;

export function HeritageHomeScreen({
  state,
  onRetry,
  onOpenPlanner,
  onOpenDestination,
  onOpenExplore,
  onOpenAssistant,
  navigation,
}: HomeScreenProps) {
  const type = useComponentTypography();
  const { colors: c, space: s } = v5;
  const [region, setRegion] = useState<string | null>(null);
  const [topic, setTopic] = useState<(typeof CATEGORY_TABS)[number]>('Tất cả');

  const places = state.status === 'ready' ? presentDiscoveryCatalog(state.catalog) : [];
  const featured = region
    ? filterExplorePlaces(places, '', region, null).slice(0, 4)
    : places
        .filter((p) =>
          /chua cau|pho co hoi an|ngu hanh son|linh ung/.test(normalizeExploreText(p.name)),
        )
        .slice(0, 4);

  const displayFeatured = featured.length > 0 ? featured : places.slice(0, 4);

  const topicPlaces = (region ? filterExplorePlaces(places, '', region, null) : places)
    .filter((p) => {
      if (topic === 'Tất cả') return true;
      const tagsText = normalizeExploreText(`${p.name} ${p.tags.join(' ')}`);
      if (topic === 'Di sản') return /heritage|chua|pho co|bao tang|di san/.test(tagsText);
      if (topic === 'Biển & Thiên nhiên') return /bien|nature|son tra|bai|ngu hanh/.test(tagsText);
      return /food|an uong|am thuc|cho|cafe/.test(tagsText);
    })
    .filter((p) => Boolean(p.photoKey || p.content?.photo))
    .slice(0, 3);

  const daNangCount = places.filter((p) => p.region === 'Đà Nẵng').length;
  const hoiAnCount = places.filter((p) => p.region === 'Hội An').length;

  return (
    <HeritagePage navigation={navigation}>
      {/* Top Brand Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: s.xs,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm }}>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: t.radius.control,
              backgroundColor: t.color.action.accent,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...type.bodyStrong, color: t.color.action.onAccent }}>✦</Text>
          </View>
          <View>
            <Text style={{ ...type.bodyStrong, color: c.primary }}>AI TRAVEL</Text>
            <Text style={{ ...type.caption, color: c.secondary }}>Smart Trip Planner</Text>
          </View>
        </View>
        <View
          style={{
            paddingHorizontal: t.spacing.md,
            paddingVertical: t.spacing.xs,
            borderRadius: t.radius.readingSurface,
            backgroundColor: t.color.surface.default,
            borderWidth: 1,
            borderColor: t.color.border.subtle,
          }}
        >
          <Text style={{ ...type.caption, color: c.primary }}>📍 Đà Nẵng · Hội An</Text>
        </View>
      </View>

      {/* Visual Hero Card */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
          minHeight: 240,
          justifyContent: 'space-between',
        }}
      >
        <Image
          accessible={false}
          source={region === 'Hội An' ? heritagePhotos.oldTown : heritagePhotos.bridge}
          resizeMode="cover"
          style={StyleSheet.absoluteFill}
        />
        <View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: t.color.text.primary, opacity: 0.22 },
          ]}
        />
        <View style={{ padding: t.spacing.lg, gap: t.spacing.md, justifyContent: 'space-between', flex: 1 }}>
          <View
            style={{
              alignSelf: 'flex-start',
              paddingHorizontal: t.spacing.sm,
              paddingVertical: t.spacing.xs,
              borderRadius: t.radius.readingSurface,
              backgroundColor: t.color.action.accent,
            }}
          >
            <Text style={{ ...type.caption, color: t.color.action.onAccent }}>
              ✦ SMART TRIP PLANNER
            </Text>
          </View>

          <View
            style={{
              gap: t.spacing.sm,
              padding: t.spacing.md,
              borderRadius: t.radius.control,
              backgroundColor: 'rgba(28, 26, 23, 0.72)',
            }}
          >
            <Text
              accessibilityRole="header"
              style={{ ...type.title, color: t.color.surface.default }}
            >
              Hành trình di sản &amp; biển xanh Miền Trung
            </Text>
            <Text style={{ ...type.label, color: t.color.surface.default }}>
              Khám phá Đà Nẵng – Hội An và lập lịch trình 1–3 ngày theo ngân sách nhóm.
            </Text>
            <ActionButton label="Bắt đầu lập lịch trình" onPress={onOpenPlanner} />
          </View>
        </View>
      </View>

      {/* Quick Shortcuts Row */}
      <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Khám phá danh mục địa điểm"
          onPress={onOpenExplore}
          style={({ pressed }) => ({
            flex: 1,
            minHeight: 80,
            padding: t.spacing.md,
            borderRadius: t.radius.readingSurface,
            backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
            borderWidth: 1,
            borderColor: t.color.border.subtle,
            gap: t.spacing.xs,
          })}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: t.radius.control,
              backgroundColor: t.color.surface.canvas,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...type.bodyStrong }}>🗺️</Text>
          </View>
          <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>Khám phá</Text>
          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            {places.length > 0 ? `${places.length} địa điểm` : 'Danh mục POI'}
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mở Trợ lý AI"
          onPress={onOpenAssistant ?? onOpenExplore}
          style={({ pressed }) => ({
            flex: 1,
            minHeight: 80,
            padding: t.spacing.md,
            borderRadius: t.radius.readingSurface,
            backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
            borderWidth: 1,
            borderColor: t.color.border.subtle,
            gap: t.spacing.xs,
          })}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: t.radius.control,
              backgroundColor: t.color.action.accent,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ ...type.bodyStrong, color: t.color.action.onAccent }}>✦</Text>
          </View>
          <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>Trợ lý AI</Text>
          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            Hỏi giá vé &amp; giờ mở cửa
          </Text>
        </Pressable>
      </View>

      {/* Region Filter & Catalog Status */}
      <View style={{ gap: t.spacing.sm }}>
        <Text accessibilityRole="header" style={{ ...type.bodyStrong, color: c.text }}>
          Lọc nhanh theo khu vực
        </Text>
        <RegionPicker value={region} onChange={setRegion} all="Cả hai" />
      </View>

      <DiscoveryCatalogStatus state={state} onRetry={onRetry} />

      {/* Featured Heritage & Highlights */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: s.sm }}>
        <Text accessibilityRole="header" style={{ ...type.section, flex: 1, color: c.text }}>
          Di sản &amp; Điểm nổi bật
        </Text>
        <TextAction
          label="Khám phá"
          accessibilityLabel="Khám phá tất cả địa điểm"
          onPress={onOpenExplore}
        />
      </View>

      {displayFeatured.length > 0 ? (
        <>
          <HeritageDestinationGrid items={displayFeatured} onOpen={onOpenDestination} tiles />
          <Text style={{ ...type.caption, color: c.secondary }}>
            Chi phí tham khảo từ danh mục, chưa cập nhật theo thời gian thực.
          </Text>
        </>
      ) : places.length > 0 ? (
        <EmptyState
          title="Chưa có điểm nổi bật"
          detail="Xem thêm địa điểm trong Khám phá."
        />
      ) : null}

      {/* Topic Discovery Section */}
      {places.length > 0 && (
        <Card>
          <View style={{ gap: t.spacing.md }}>
            <Text accessibilityRole="header" style={{ ...type.section, color: c.text }}>
              Gợi ý theo chủ đề
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.xs }}>
              {CATEGORY_TABS.map((tab) => {
                const active = topic === tab;
                return (
                  <Pressable
                    key={tab}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => setTopic(tab)}
                    style={{
                      minHeight: t.layout.controlMinHeight,
                      paddingHorizontal: t.spacing.md,
                      borderRadius: t.radius.control,
                      borderWidth: 1,
                      borderColor: active ? t.color.action.primary : t.color.border.subtle,
                      backgroundColor: active ? t.color.surface.selected : t.color.surface.canvas,
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={{
                        ...type.label,
                        color: active ? t.color.action.primary : t.color.text.primary,
                      }}
                    >
                      {tab}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            {topicPlaces.length > 0 ? (
              <View style={{ gap: t.spacing.sm }}>
                {topicPlaces.map((p) => (
                  <DiscoveryTile key={p.id} place={p} onOpen={onOpenDestination} compact explore />
                ))}
              </View>
            ) : (
              <Text style={{ ...type.label, color: c.secondary }}>
                Chưa có địa điểm khớp chủ đề này ở khu vực đang chọn.
              </Text>
            )}
          </View>
        </Card>
      )}

      {/* Catalog Snapshot Stats */}
      {places.length > 0 && (
        <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
          <View
            style={{
              flex: 1,
              padding: t.spacing.md,
              borderRadius: t.radius.readingSurface,
              backgroundColor: t.color.action.primary,
              gap: t.spacing.xs,
            }}
          >
            <Text style={{ ...type.title, color: t.color.surface.default }}>{places.length}</Text>
            <Text style={{ ...type.caption, color: t.color.border.subtle }}>
              Tổng địa điểm
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              padding: t.spacing.md,
              borderRadius: t.radius.readingSurface,
              backgroundColor: t.color.surface.default,
              borderWidth: 1,
              borderColor: t.color.border.subtle,
              gap: t.spacing.xs,
            }}
          >
            <Text style={{ ...type.title, color: t.color.text.primary }}>{daNangCount}</Text>
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>Đà Nẵng</Text>
          </View>
          <View
            style={{
              flex: 1,
              padding: t.spacing.md,
              borderRadius: t.radius.readingSurface,
              backgroundColor: t.color.surface.default,
              borderWidth: 1,
              borderColor: t.color.border.subtle,
              gap: t.spacing.xs,
            }}
          >
            <Text style={{ ...type.title, color: t.color.text.primary }}>{hoiAnCount}</Text>
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>Hội An</Text>
          </View>
        </View>
      )}

      {/* 3-Step Workflow Banner */}
      <Card>
        <View style={{ gap: t.spacing.sm }}>
          <Text style={{ ...type.label, color: c.brand }}>Lập lịch thông minh</Text>
          <Text accessibilityRole="header" style={{ ...type.section, color: c.primary }}>
            Chuẩn bị chuyến đi chỉ trong 3 bước
          </Text>
          <Text style={{ ...type.label, color: c.secondary }}>
            1. Chọn điểm đến &amp; ngày đi · 2. Nhập ngân sách nhóm · 3. Xem lịch trình AI &amp; lưu offline.
          </Text>
          <ActionButton label="Mở AI Planner ngay" variant="secondary" onPress={onOpenPlanner} />
        </View>
      </Card>
      {/* Bottom clearance for floating AI chat button */}
      <View style={{ height: 64 }} />
    </HeritagePage>
  );
}
