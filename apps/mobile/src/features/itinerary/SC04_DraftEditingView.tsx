import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Draft, Day, Activity } from '@/contracts/types';

export interface SC04DraftEditingViewProps {
  draft: Draft;
  selectedDayIndex?: number;
  onSelectDay?: (dayIndex: number) => void;
  onUpdateActivity: (dayIndex: number, updatedActivity: Activity) => void;
  onNavigateToReview: () => void;
  onDiscard: () => void;
}

/**
 * SC-04: Draft Editing View
 * Acceptance criteria:
 * - Sửa name/time nhiều activity (PO-2026-11-21-01)
 * - KHÔNG đổi poiId/POI gốc, KHÔNG thêm/xóa/kéo thả (D-OQ-08)
 * - Nhận biết rõ ràng đây là bản nháp
 * - Sửa tiếp giữ draft
 * - Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi, current không đổi (D-OQ-05 / PO-2026-11-20-02)
 */
export const SC04_DraftEditingView: React.FC<SC04DraftEditingViewProps> = ({
  draft,
  selectedDayIndex: controlledDayIndex,
  onSelectDay,
  onUpdateActivity,
  onNavigateToReview,
  onDiscard,
}) => {
  const [internalDayIndex, setInternalDayIndex] = useState<number>(1);
  const activeDayIndex = controlledDayIndex ?? internalDayIndex;

  // Lấy các ngày đề xuất trong draft (tối đa 3 ngày theo D02)
  const visibleDays: Day[] = (draft.proposedDays || []).slice(0, 3);
  const currentDay = visibleDays.find((d) => d.dayIndex === activeDayIndex) || visibleDays[0];

  // State cho Modal chỉnh sửa một hoạt động
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [editName, setEditName] = useState<string>('');
  const [editStart, setEditStart] = useState<string>('');
  const [editEnd, setEditEnd] = useState<string>('');

  const handleDayPress = (dayIndex: number) => {
    if (onSelectDay) {
      onSelectDay(dayIndex);
    } else {
      setInternalDayIndex(dayIndex);
    }
  };

  const openEditModal = (activity: Activity) => {
    setEditingActivity(activity);
    setEditName(activity.name);
    setEditStart(activity.start || '');
    setEditEnd(activity.end || '');
  };

  const handleSaveModal = () => {
    if (!editingActivity || !currentDay) return;

    // Chỉ cập nhật name, start, end; giữ nguyên poiId, duration, travelEstimate, priceEstimate (D-OQ-08)
    const updated: Activity = {
      ...editingActivity,
      name: editName.trim() || editingActivity.name,
      start: editStart.trim() || null,
      end: editEnd.trim() || null,
    };

    onUpdateActivity(currentDay.dayIndex, updated);
    setEditingActivity(null);
  };

  // Xác nhận hủy bỏ nháp theo D-OQ-05 & PO-2026-11-20-02
  const handleConfirmDiscard = () => {
    Alert.alert(
      'Hủy bỏ bản nháp',
      'Bạn có chắc chắn muốn hủy bỏ toàn bộ các chỉnh sửa trong phiên này? Lịch trình chính thức hiện tại sẽ được giữ nguyên trạng.',
      [
        { text: 'Tiếp tục chỉnh sửa', style: 'cancel' },
        {
          text: 'Đồng ý hủy',
          style: 'destructive',
          onPress: onDiscard,
        },
      ]
    );
  };

  const renderDraftItem = ({ item }: { item: Activity }) => {
    // Kiểm tra xem item này có pending change không
    const hasChange = draft.pendingChanges.some((c) => c.targetId === item.id);

    return (
      <View style={[styles.card, hasChange && styles.cardChanged]}>
        <View style={styles.cardInfo}>
          <View style={styles.itemHeader}>
            <Text style={styles.timeBadgeText}>
              {item.start && item.end ? `${item.start} - ${item.end}` : 'Linh hoạt'}
            </Text>
            {hasChange ? (
              <View style={styles.changedPill}>
                <Text style={styles.changedPillText}>Đã chỉnh sửa</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.activityName}>{item.name}</Text>
          <Text style={styles.poiNote}>* Địa điểm gốc được giữ cố định theo quy định</Text>
        </View>

        <TouchableOpacity style={styles.editButton} onPress={() => openEditModal(item)}>
          <Text style={styles.editButtonText}>Sửa</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Banner cảnh báo bản nháp */}
      <View style={styles.banner}>
        <View style={styles.badgeRow}>
          <View style={styles.draftBadge}>
            <Text style={styles.draftBadgeText}>Chế độ bản nháp (Draft)</Text>
          </View>
          <Text style={styles.changeCounter}>
            {draft.pendingChanges.length} thay đổi đang chờ xem lại
          </Text>
        </View>
        <Text style={styles.bannerNotice}>
          Các chỉnh sửa chỉ lưu trong bản nháp này và không làm thay đổi lịch trình chính thức cho
          đến khi bạn xác nhận ở bước tiếp theo.
        </Text>
      </View>

      {/* Selector chọn ngày */}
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
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Danh sách hoạt động đang sửa */}
      <View style={styles.listContainer}>
        {currentDay && currentDay.activities.length > 0 ? (
          <FlatList
            data={currentDay.activities}
            keyExtractor={(item) => item.id}
            renderItem={renderDraftItem}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Không có hoạt động nào trong ngày này.</Text>
          </View>
        )}
      </View>

      {/* Footer thao tác */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton} onPress={onNavigateToReview}>
          <Text style={styles.primaryButtonText}>
            🔍 Xem lại & Kiểm tra thay đổi ({draft.pendingChanges.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.dangerButton} onPress={handleConfirmDiscard}>
          <Text style={styles.dangerButtonText}>❌ Hủy bỏ nháp (Giữ nguyên lịch cũ)</Text>
        </TouchableOpacity>
      </View>

      {/* Modal chỉnh sửa Tên và Giờ (D-OQ-08) */}
      {editingActivity ? (
        <Modal visible transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Chỉnh sửa hoạt động</Text>
              <Text style={styles.modalSubtitle}>
                Chỉ cho phép sửa tên hiển thị và mốc giờ. Không thay đổi địa điểm gốc.
              </Text>

              <Text style={styles.inputLabel}>Tên hoạt động hiển thị:</Text>
              <TextInput
                style={styles.textInput}
                value={editName}
                onChangeText={setEditName}
                placeholder="Nhập tên hoạt động..."
              />

              <View style={styles.timeRow}>
                <View style={styles.timeCol}>
                  <Text style={styles.inputLabel}>Giờ bắt đầu (HH:mm):</Text>
                  <TextInput
                    style={styles.textInput}
                    value={editStart}
                    onChangeText={setEditStart}
                    placeholder="VD: 08:30"
                  />
                </View>
                <View style={styles.timeCol}>
                  <Text style={styles.inputLabel}>Giờ kết thúc (HH:mm):</Text>
                  <TextInput
                    style={styles.textInput}
                    value={editEnd}
                    onChangeText={setEditEnd}
                    placeholder="VD: 10:30"
                  />
                </View>
              </View>

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.modalSaveBtn} onPress={handleSaveModal}>
                  <Text style={styles.modalSaveText}>Lưu vào nháp</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalCancelBtn}
                  onPress={() => setEditingActivity(null)}
                >
                  <Text style={styles.modalCancelText}>Đóng</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  banner: { padding: 14, backgroundColor: '#FEF3C7', borderBottomWidth: 1, borderColor: '#FDE68A' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  draftBadge: { backgroundColor: '#F59E0B', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  draftBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  changeCounter: { fontSize: 13, fontWeight: '600', color: '#92400E' },
  bannerNotice: { fontSize: 12, color: '#78350F', marginTop: 4 },
  daySelector: { backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#E2E8F0' },
  dayScroll: { paddingHorizontal: 12, paddingVertical: 8, gap: 8 },
  dayTab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    minWidth: 80,
  },
  dayTabActive: { backgroundColor: '#312E81' },
  dayTabText: { fontSize: 14, fontWeight: '600', color: '#475569' },
  dayTabTextActive: { color: '#FFFFFF' },
  listContainer: { flex: 1 },
  listContent: { padding: 16 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  cardChanged: { borderColor: '#F59E0B', backgroundColor: '#FFFBEB' },
  cardInfo: { flex: 1 },
  itemHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  timeBadgeText: { fontSize: 12, fontWeight: '700', color: '#3730A3' },
  changedPill: { backgroundColor: '#FEF3C7', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 8 },
  changedPillText: { fontSize: 10, fontWeight: '700', color: '#B45309' },
  activityName: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginTop: 2 },
  poiNote: { fontSize: 11, color: '#94A3B8', marginTop: 2, fontStyle: 'italic' },
  editButton: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  editButtonText: { color: '#3730A3', fontSize: 13, fontWeight: '700' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emptyText: { fontSize: 14, color: '#94A3B8', textAlign: 'center' },
  footer: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E2E8F0', gap: 8 },
  primaryButton: { backgroundColor: '#312E81', paddingVertical: 13, borderRadius: 8, alignItems: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  dangerButton: { backgroundColor: '#FEE2E2', paddingVertical: 11, borderRadius: 8, alignItems: 'center' },
  dangerButtonText: { color: '#991B1B', fontSize: 14, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
  modalSubtitle: { fontSize: 12, color: '#64748B', marginTop: 2, marginBottom: 14 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#334155', marginTop: 8 },
  textInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    marginTop: 4,
    color: '#1E293B',
  },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  timeCol: { flex: 1 },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 18 },
  modalSaveBtn: { backgroundColor: '#312E81', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  modalSaveText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  modalCancelBtn: { backgroundColor: '#F1F5F9', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8 },
  modalCancelText: { color: '#475569', fontWeight: '600', fontSize: 14 },
});
