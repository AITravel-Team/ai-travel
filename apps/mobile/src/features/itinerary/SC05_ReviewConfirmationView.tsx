import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { ActivityChange, MockCheckResult } from './types';
import { ActionButton, FeedbackBanner } from './components/SharedComponentsMock';

interface SC05Props {
  pendingChanges: ActivityChange[];
  checkResult: MockCheckResult | null;
  onConfirmBatch: () => void;
  onReject: () => void;
  onBackToEdit: () => void;
}

export const SC05_ReviewConfirmationView: React.FC<SC05Props> = ({
  pendingChanges,
  checkResult,
  onConfirmBatch,
  onReject,
  onBackToEdit,
}) => {
  const hasHardConflict = checkResult?.conflicts.some((c) => c.severity === 'hard');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>SC-05: Xem lại & Xác nhận thay đổi</Text>
        <Text style={styles.subTitle}>Kiểm tra hệ quả trước khi ghi đè vào lịch trình chính thức (D13)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Banner kiểm tra xung đột */}
        {hasHardConflict ? (
          <FeedbackBanner
            severity="error"
            message="Xung đột nghiêm trọng (Hard Conflict)"
            detail="Bạn cần điều chỉnh lại thời gian ở màn hình Draft trước khi xác nhận."
          />
        ) : (
          <FeedbackBanner
            severity="success"
            message="Không có xung đột chặn"
            detail="Lịch trình khả thi, bạn có thể áp dụng cả nhóm thay đổi."
          />
        )}

        {/* Danh sách thay đổi (Diff) */}
        <Text style={styles.sectionTitle}>1. Danh sách thay đổi ({pendingChanges.length})</Text>
        {pendingChanges.map((ch, idx) => (
          <View key={idx} style={styles.diffCard}>
            <Text style={styles.dayBadge}>Ngày {ch.dayIndex}</Text>
            <View style={styles.diffRow}>
              <Text style={styles.diffLabel}>Cũ:</Text>
              <Text style={styles.diffOld}>{ch.original.title} ({ch.original.start} - {ch.original.end})</Text>
            </View>
            <View style={styles.diffRow}>
              <Text style={styles.diffLabel}>Mới:</Text>
              <Text style={styles.diffNew}>{ch.proposed.title} ({ch.proposed.start} - {ch.proposed.end})</Text>
            </View>
          </View>
        ))}

        {/* Danh sách xung đột chi tiết */}
        {checkResult && checkResult.conflicts.length > 0 ? (
          <View style={styles.conflictSection}>
            <Text style={styles.sectionTitle}>2. Cảnh báo / Xung đột</Text>
            {checkResult.conflicts.map((c) => (
              <View key={c.id} style={styles.conflictItem}>
                <Text style={styles.conflictMsg}>⚠️ {c.message}</Text>
                <Text style={styles.conflictDetail}>{c.detail}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      {/* Hành động xác nhận cả nhóm (D09, D13) */}
      <View style={styles.footer}>
        <ActionButton
          label="✅ Xác nhận áp dụng toàn bộ (Batch Confirm)"
          onPress={onConfirmBatch}
          disabled={hasHardConflict}
          variant="primary"
        />
        <ActionButton
          label="✏️ Quay lại sửa tiếp"
          onPress={onBackToEdit}
          variant="secondary"
        />
        <ActionButton
          label="❌ Từ chối tất cả thay đổi"
          onPress={onReject}
          variant="danger"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  header: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#E2E8F0' },
  screenTitle: { fontSize: 17, fontWeight: 'bold', color: '#2D3748' },
  subTitle: { fontSize: 13, color: '#718096', marginTop: 2 },
  scroll: { padding: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#2D3748', marginVertical: 8 },
  diffCard: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 8, marginBottom: 10, elevation: 1 },
  dayBadge: { fontSize: 12, fontWeight: 'bold', color: '#3182CE', marginBottom: 4 },
  diffRow: { flexDirection: 'row', marginTop: 4 },
  diffLabel: { width: 45, fontSize: 13, fontWeight: '600', color: '#718096' },
  diffOld: { flex: 1, fontSize: 13, color: '#E53E3E', textDecorationLine: 'line-through' },
  diffNew: { flex: 1, fontSize: 13, color: '#38A169', fontWeight: 'bold' },
  conflictSection: { marginTop: 12 },
  conflictItem: { backgroundColor: '#FFF5F5', padding: 10, borderRadius: 6, marginVertical: 4, borderWidth: 1, borderColor: '#FEB2B2' },
  conflictMsg: { fontSize: 13, fontWeight: 'bold', color: '#C53030' },
  conflictDetail: { fontSize: 12, color: '#742A2A', marginTop: 2 },
  footer: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E2E8F0' },
});
