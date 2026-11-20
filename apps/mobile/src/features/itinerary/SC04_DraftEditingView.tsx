import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, SafeAreaView, Modal } from 'react-native';
import { Itinerary, Activity } from './types';
import { DayHeader, ActionButton, FeedbackBanner } from './components/SharedComponentsMock';

interface SC04Props {
  draftItinerary: Itinerary;
  selectedDayIndex: number;
  onSelectDay: (day: number) => void;
  onUpdateActivity: (dayIndex: number, updated: Activity) => void;
  onNavigateToReview: () => void;
  onDiscard: () => void;
  pendingCount: number;
}

export const SC04_DraftEditingView: React.FC<SC04Props> = ({
  draftItinerary,
  selectedDayIndex,
  onSelectDay,
  onUpdateActivity,
  onNavigateToReview,
  onDiscard,
  pendingCount,
}) => {
  const currentDay = draftItinerary.days.find((d) => d.dayIndex === selectedDayIndex) || draftItinerary.days[0];
  const dayIndices = draftItinerary.days.map((d) => d.dayIndex);

  const [editingItem, setEditingItem] = useState<Activity | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editStart, setEditStart] = useState('');
  const [editEnd, setEditEnd] = useState('');

  const openEditModal = (item: Activity) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditStart(item.start);
    setEditEnd(item.end);
  };

  const saveEdit = () => {
    if (!editingItem) return;
    onUpdateActivity(selectedDayIndex, {
      ...editingItem,
      title: editTitle,
      start: editStart,
      end: editEnd,
    });
    setEditingItem(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.badge}>CHẾ ĐỘ BẢN NHÁP (DRAFT)</Text>
        <Text style={styles.note}>Các thay đổi chưa áp dụng vào lịch thật (D09/D13)</Text>
      </View>

      <FeedbackBanner
        severity="warning"
        message={`Đang có ${pendingCount} thay đổi trong bản nháp`}
        detail="Nhấn 'Xem lại thay đổi' để chuyển sang SC-05 kiểm tra xung đột."
      />

      <DayHeader days={dayIndices} selectedDay={selectedDayIndex} onSelectDay={onSelectDay} />

      <FlatList
        data={currentDay ? currentDay.activities : []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.timeText}>{item.start} - {item.end}</Text>
              <Text style={styles.titleText}>{item.title}</Text>
              <Text style={styles.subText}>{item.location}</Text>
            </View>
            <ActionButton label="Sửa" variant="secondary" onPress={() => openEditModal(item)} />
          </View>
        )}
      />

      <View style={styles.footer}>
        <ActionButton label="🔍 Xem lại & Kiểm tra thay đổi (SC-05)" onPress={onNavigateToReview} variant="primary" />
        <ActionButton label="❌ Hủy bỏ nháp (Giữ nguyên lịch cũ)" onPress={onDiscard} variant="danger" />
      </View>

      {/* Modal Chỉnh Sửa Hoạt Động */}
      {editingItem ? (
        <Modal visible transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Chỉnh sửa hoạt động</Text>
              <Text style={styles.label}>Tên hoạt động:</Text>
              <TextInput style={styles.input} value={editTitle} onChangeText={setEditTitle} />
              <View style={styles.row}>
                <View style={styles.col}>
                  <Text style={styles.label}>Bắt đầu (HH:mm):</Text>
                  <TextInput style={styles.input} value={editStart} onChangeText={setEditStart} />
                </View>
                <View style={styles.col}>
                  <Text style={styles.label}>Kết thúc (HH:mm):</Text>
                  <TextInput style={styles.input} value={editEnd} onChangeText={setEditEnd} />
                </View>
              </View>
              <View style={styles.modalActions}>
                <ActionButton label="Lưu vào nháp" variant="primary" onPress={saveEdit} />
                <ActionButton label="Đóng" variant="secondary" onPress={() => setEditingItem(null)} />
              </View>
            </View>
          </View>
        </Modal>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  header: { padding: 12, backgroundColor: '#FFF5F5', alignItems: 'center', borderBottomWidth: 1, borderColor: '#FEB2B2' },
  badge: { fontSize: 13, fontWeight: 'bold', color: '#C53030' },
  note: { fontSize: 12, color: '#742A2A', marginTop: 2 },
  card: { flexDirection: 'row', backgroundColor: '#FFFFFF', padding: 12, marginHorizontal: 16, marginVertical: 6, borderRadius: 8, elevation: 1, alignItems: 'center' },
  cardInfo: { flex: 1 },
  timeText: { fontSize: 12, fontWeight: 'bold', color: '#3182CE' },
  titleText: { fontSize: 14, fontWeight: 'bold', color: '#2D3748', marginTop: 2 },
  subText: { fontSize: 12, color: '#718096' },
  footer: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E2E8F0' },
  modalOverlay: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', padding: 20 },
  modalContent: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#2D3748' },
  label: { fontSize: 13, color: '#4A5568', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#CBD5E0', borderRadius: 6, padding: 8, fontSize: 14, marginTop: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { flex: 0.48 },
  modalActions: { marginTop: 16 },
});
