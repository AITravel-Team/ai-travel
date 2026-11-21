import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Itinerary, Day, Activity } from '@/contracts/types';

export interface SC03TimelineViewProps {
  itinerary: Itinerary;
  selectedDayIndex?: number;
  onSelectDay?: (dayIndex: number) => void;
  onStartEditing: () => void;
  onSaveTrip?: () => void;
}

/**
 * SC-03: Timeline View
 * Acceptance criteria:
 * - 1–3 ngày (D02)
 * - Nhãn lịch trình mẫu (D05, mock-only)
 * - Không có bản đồ (D10)
 * - Không dùng ký hiệu kỹ thuật (poiId, revision...) cho người dùng
 * - Nút "Lưu lịch trình" phối hợp M06/M09
 */
export const SC03_TimelineView: React.FC<SC03TimelineViewProps> = ({
  itinerary,
  selectedDayIndex: controlledDayIndex,
  onSelectDay,
  onStartEditing,
  onSaveTrip,
}) => {
  const [internalDayIndex, setInternalDayIndex] = useState<number>(1);
  const activeDayIndex = controlledDayIndex ?? internalDayIndex;

  // Giới hạn 1-3 ngày theo D02
  const visibleDays: Day[] = (itinerary?.days || []).slice(0, 3);
  const currentDay = visibleDays.find((d) => d.dayIndex === activeDayIndex) || visibleDays[0];

  const handleDayPress = (dayIndex: number) => {
    if (onSelectDay) {
      onSelectDay(dayIndex);
    } else {
      setInternalDayIndex(dayIndex);
    }
  };

  const renderActivityCard = ({ item }: { item: Activity }) => {
    const timeDisplay =
      item.start && item.end
        ? `${item.start} - ${item.end}`
        : item.start
        ? `Bắt đầu: ${item.start}`
        : 'Thời gian linh hoạt';

    return (
      <View style={styles.card}>
        <View style={styles.timeBadge}>
          <Text style={styles.timeText}>{timeDisplay}</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.activityName}>{item.name}</Text>
          {item.duration != null ? (
            <Text style={styles.metaText}>⏱ Thời lượng dự kiến: {item.duration} phút</Text>
          ) : null}
          {item.travelEstimate != null ? (
            <Text style={styles.metaText}>🚗 Di chuyển ước tính: {item.travelEstimate} phút</Text>
          ) : null}
          {item.priceEstimate != null ? (
            <Text style={styles.metaText}>
              💰 Chi phí ước tính: {item.priceEstimate.toLocaleString('vi-VN')} VND
            </Text>
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header thông tin lịch trình */}
      <View style={styles.header}>
        <View style={styles.badgeRow}>
          <View style={styles.mockBadge}>
            <Text style={styles.mockBadgeText}>Lịch trình mẫu</Text>
          </View>
          <Text style={styles.regionText}>Khu vực: {itinerary.inputSnapshot.region || 'Đà Nẵng - Hội An'}</Text>
        </View>
        <Text style={styles.title}>Lịch Trình Chuyến Đi ({visibleDays.length} ngày)</Text>
        <Text style={styles.subtitle}>Ngày bắt đầu: {itinerary.inputSnapshot.startDate}</Text>
      </View>

      {/* Tabs chọn ngày (1–3 ngày theo D02) */}
      <View style={styles.daySelector}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayScroll}>
          {visibleDays.map((day) => {
            const isSelected = day.dayIndex === activeDayIndex;
            return (
              <TouchableOpacity
                key={day.dayIndex}
                onPress={() => handleDayPress(day.dayIndex)}
                style={[styles.dayTab, isSelected && styles.dayTabActive]}
              >
                <Text style={[styles.dayTabText, isSelected && styles.dayTabTextActive]}>
                  Ngày {day.dayIndex}
                </Text>
                <Text style={[styles.daySubText, isSelected && styles.daySubTextActive]}>
                  {day.date}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Danh sách hoạt động (Timeline, không có bản đồ theo D10) */}
      <View style={styles.listContainer}>
        {currentDay && currentDay.activities.length > 0 ? (
          <FlatList
            data={currentDay.activities}
            keyExtractor={(item) => item.id}
            renderItem={renderActivityCard}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Chưa có hoạt động nào được ghi nhận cho ngày này.</Text>
          </View>
        )}
      </View>

      {/* Thanh tác vụ */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton} onPress={onStartEditing}>
          <Text style={styles.primaryButtonText}>✏️ Chỉnh sửa lịch trình (Bản nháp)</Text>
        </TouchableOpacity>

        {onSaveTrip ? (
          <TouchableOpacity style={styles.secondaryButton} onPress={onSaveTrip}>
            <Text style={styles.secondaryButtonText}>💾 Lưu lịch trình vào máy</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#E2E8F0' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  mockBadge: { backgroundColor: '#E0E7FF', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12, marginRight: 8 },
  mockBadgeText: { color: '#3730A3', fontSize: 12, fontWeight: '600' },
  regionText: { fontSize: 13, color: '#64748B' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1E293B' },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 2 },
  daySelector: { backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#E2E8F0' },
  dayScroll: { paddingHorizontal: 12, paddingVertical: 8, gap: 8 },
  dayTab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    minWidth: 90,
  },
  dayTabActive: { backgroundColor: '#312E81' },
  dayTabText: { fontSize: 14, fontWeight: '600', color: '#475569' },
  dayTabTextActive: { color: '#FFFFFF' },
  daySubText: { fontSize: 11, color: '#64748B', marginTop: 2 },
  daySubTextActive: { color: '#E0E7FF' },
  listContainer: { flex: 1 },
  listContent: { padding: 16 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  timeBadge: {
    width: 85,
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  timeText: { fontSize: 11, fontWeight: '700', color: '#3730A3', textAlign: 'center' },
  cardBody: { flex: 1, marginLeft: 12 },
  activityName: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
  metaText: { fontSize: 12, color: '#64748B', marginTop: 2 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyText: { fontSize: 14, color: '#94A3B8', textAlign: 'center' },
  footer: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E2E8F0', gap: 8 },
  primaryButton: { backgroundColor: '#312E81', paddingVertical: 13, borderRadius: 8, alignItems: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  secondaryButton: { backgroundColor: '#F1F5F9', paddingVertical: 11, borderRadius: 8, alignItems: 'center' },
  secondaryButtonText: { color: '#334155', fontSize: 14, fontWeight: '600' },
});
