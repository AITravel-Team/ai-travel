import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Draft, MockCheck, Conflict } from '@/contracts/types';

export interface SC05ReviewConfirmationViewProps {
  draft: Draft;
  checkResult: MockCheck | null;
  onConfirmBatch: () => void;
  onReject: () => void;
  onBackToEdit: () => void;
  isConfirming?: boolean;
}

/**
 * SC-05: Review & Confirmation View
 * Acceptance criteria:
 * - Diff cũ/mới và consequences rõ ràng
 * - Dùng kết quả gate chung (checkResult), KHÔNG tự hardcode canConfirm
 * - notChecked/checking/hard/error/unknown chặn confirm; soft-only cho confirm sau review (PO-2026-11-21-01)
 * - Unknown/error không hiển thị thành success
 * - Sửa tiếp giữ draft; Từ chối yêu cầu xác nhận bỏ, current không đổi khi chưa batch confirm
 */
export const SC05_ReviewConfirmationView: React.FC<SC05ReviewConfirmationViewProps> = ({
  draft,
  checkResult,
  onConfirmBatch,
  onReject,
  onBackToEdit,
  isConfirming = false,
}) => {
  // Đánh giá điều kiện xác nhận dựa trên kết quả gate chung theo PO-2026-11-21-01
  const hasHardConflict = checkResult?.conflicts?.some((c) => c.severity === 'hard') ?? false;
  const isCheckingOrUnknown =
    !checkResult ||
    checkResult.status === 'checking' ||
    checkResult.status === 'notChecked' ||
    checkResult.status === 'unknown' ||
    checkResult.status === 'error';

  // Điều kiện canConfirm: Phải có checkResult, không có hard conflict, không ở trạng thái chặn
  const canConfirm = !hasHardConflict && !isCheckingOrUnknown && checkResult?.status !== 'conflict';

  const handleConfirmReject = () => {
    Alert.alert(
      'Từ chối thay đổi',
      'Bạn có chắc chắn muốn từ chối toàn bộ nhóm thay đổi này không? Lịch trình chính thức sẽ không bị thay đổi.',
      [
        { text: 'Quay lại xem xét', style: 'cancel' },
        {
          text: 'Đồng ý từ chối',
          style: 'destructive',
          onPress: onReject,
        },
      ]
    );
  };

  const renderStatusBanner = () => {
    if (!checkResult || checkResult.status === 'notChecked' || checkResult.status === 'checking') {
      return (
        <View style={[styles.banner, styles.bannerUnknown]}>
          <Text style={styles.bannerTitleUnknown}>⏳ Đang chờ kết quả kiểm tra ràng buộc</Text>
          <Text style={styles.bannerDescUnknown}>
            Hệ thống đang kiểm tra tính hợp lệ của các mốc thời gian đề xuất. Nút xác nhận tạm khóa.
          </Text>
        </View>
      );
    }

    if (checkResult.status === 'error' || checkResult.status === 'unknown') {
      return (
        <View style={[styles.banner, styles.bannerUnknown]}>
          <Text style={styles.bannerTitleUnknown}>⚠️ Trạng thái kiểm tra chưa xác định</Text>
          <Text style={styles.bannerDescUnknown}>
            Không thể xác thực tính hợp lệ của bản nháp vào lúc này. Không cho phép xác nhận.
          </Text>
        </View>
      );
    }

    if (hasHardConflict) {
      return (
        <View style={[styles.banner, styles.bannerError]}>
          <Text style={styles.bannerTitleError}>🚫 Phát hiện xung đột nghiêm trọng (Hard Conflict)</Text>
          <Text style={styles.bannerDescError}>
            Các mốc thời gian không hợp lệ hoặc bị chồng chéo. Bạn phải quay lại sửa trước khi có thể xác nhận.
          </Text>
        </View>
      );
    }

    const softConflicts = checkResult.conflicts?.filter((c) => c.severity === 'soft') || [];
    if (softConflicts.length > 0) {
      return (
        <View style={[styles.banner, styles.bannerWarning]}>
          <Text style={styles.bannerTitleWarning}>
            ⚠️ Cảnh báo nhẹ ({softConflicts.length} lưu ý)
          </Text>
          <Text style={styles.bannerDescWarning}>
            Không có xung đột chặn. Bạn có thể xem xét các lưu ý dưới đây trước khi quyết định xác nhận.
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.banner, styles.bannerReady]}>
        <Text style={styles.bannerTitleReady}>
          ✓ Không phát hiện xung đột thời gian trong bộ kiểm tra thử nghiệm
        </Text>
        <Text style={styles.bannerDescReady}>
          Lưu ý: Kết quả mock không chứng minh tính khả thi thực tế. Bạn hãy rà soát kỹ trước khi xác nhận.
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>SC-05: Xem Lại & Xác Nhận Thay Đổi</Text>
        <Text style={styles.screenSubtitle}>
          Kiểm tra toàn bộ hệ quả trước khi áp dụng vào lịch trình chính thức (D13)
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner trạng thái */}
        {renderStatusBanner()}

        {/* Phần 1: Chi tiết các thay đổi (Diff cũ/mới) */}
        <Text style={styles.sectionHeader}>
          1. Danh sách thay đổi đề xuất ({draft.pendingChanges.length})
        </Text>
        {draft.pendingChanges.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyCardText}>Chưa có thay đổi nào được ghi nhận trong bản nháp.</Text>
          </View>
        ) : (
          draft.pendingChanges.map((change, idx) => {
            const beforeObj = change.before as Record<string, unknown> | undefined;
            const afterObj = change.after as Record<string, unknown> | undefined;

            return (
              <View key={change.targetId || idx} style={styles.diffCard}>
                <View style={styles.diffHeader}>
                  <Text style={styles.diffIndex}>Mục #{idx + 1}</Text>
                </View>

                {/* So sánh giá trị cũ vs mới */}
                <View style={styles.diffRow}>
                  <Text style={styles.diffLabel}>Trước:</Text>
                  <Text style={styles.diffBefore}>
                    {beforeObj?.name ? String(beforeObj.name) : 'Chưa đặt tên'} (
                    {beforeObj?.start && beforeObj?.end
                      ? `${beforeObj.start} - ${beforeObj.end}`
                      : 'Linh hoạt'}
                    )
                  </Text>
                </View>

                <View style={styles.diffRow}>
                  <Text style={styles.diffLabel}>Sau:</Text>
                  <Text style={styles.diffAfter}>
                    {afterObj?.name ? String(afterObj.name) : 'Chưa đặt tên'} (
                    {afterObj?.start && afterObj?.end
                      ? `${afterObj.start} - ${afterObj.end}`
                      : 'Linh hoạt'}
                    )
                  </Text>
                </View>
              </View>
            );
          })
        )}

        {/* Phần 2: Hệ quả dự kiến (Consequences) */}
        {checkResult?.consequences && checkResult.consequences.length > 0 ? (
          <View style={styles.consequencesSection}>
            <Text style={styles.sectionHeader}>2. Hệ quả dự kiến của nhóm thay đổi</Text>
            {checkResult.consequences.map((cons, idx) => (
              <View key={idx} style={styles.consequenceItem}>
                <Text style={styles.consequenceBullet}>•</Text>
                <Text style={styles.consequenceText}>{cons}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Phần 3: Danh sách xung đột phát hiện */}
        {checkResult?.conflicts && checkResult.conflicts.length > 0 ? (
          <View style={styles.conflictsSection}>
            <Text style={styles.sectionHeader}>3. Chi tiết cảnh báo & xung đột</Text>
            {checkResult.conflicts.map((conflict: Conflict, idx) => (
              <View
                key={conflict.code || idx}
                style={[
                  styles.conflictCard,
                  conflict.severity === 'hard' ? styles.conflictCardHard : styles.conflictCardSoft,
                ]}
              >
                <Text
                  style={[
                    styles.conflictSeverity,
                    conflict.severity === 'hard' ? styles.textHard : styles.textSoft,
                  ]}
                >
                  {conflict.severity === 'hard' ? '🚫 XUNG ĐỘT CỨNG (CHẶN)' : '⚠️ LƯU Ý'}
                </Text>
                <Text style={styles.conflictMessage}>{conflict.message}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      {/* Footer thao tác */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmButton, !canConfirm && styles.disabledButton]}
          disabled={!canConfirm || isConfirming}
          onPress={onConfirmBatch}
        >
          <Text style={[styles.confirmButtonText, !canConfirm && styles.disabledButtonText]}>
            {isConfirming ? 'Đang áp dụng...' : '✅ Xác nhận áp dụng toàn bộ (Batch Confirm)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backButton} onPress={onBackToEdit}>
          <Text style={styles.backButtonText}>✏️ Quay lại sửa tiếp (Giữ nguyên nháp)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.rejectButton} onPress={handleConfirmReject}>
          <Text style={styles.rejectButtonText}>❌ Từ chối tất cả thay đổi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#E2E8F0' },
  screenTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
  screenSubtitle: { fontSize: 12, color: '#64748B', marginTop: 2 },
  scrollContent: { padding: 16 },
  banner: { padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 16 },
  bannerUnknown: { backgroundColor: '#F1F5F9', borderColor: '#CBD5E1' },
  bannerTitleUnknown: { fontSize: 13, fontWeight: '700', color: '#475569', marginBottom: 2 },
  bannerDescUnknown: { fontSize: 12, color: '#64748B' },
  bannerError: { backgroundColor: '#FEF2F2', borderColor: '#FECACA' },
  bannerTitleError: { fontSize: 13, fontWeight: '700', color: '#991B1B', marginBottom: 2 },
  bannerDescError: { fontSize: 12, color: '#B91C1C' },
  bannerWarning: { backgroundColor: '#FFFBEB', borderColor: '#FDE68A' },
  bannerTitleWarning: { fontSize: 13, fontWeight: '700', color: '#92400E', marginBottom: 2 },
  bannerDescWarning: { fontSize: 12, color: '#B45309' },
  bannerReady: { backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' },
  bannerTitleReady: { fontSize: 13, fontWeight: '700', color: '#166534', marginBottom: 2 },
  bannerDescReady: { fontSize: 12, color: '#15803D' },
  sectionHeader: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 8, marginTop: 4 },
  emptyCard: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  emptyCardText: { color: '#94A3B8', fontSize: 13 },
  diffCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  diffHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  diffIndex: { fontSize: 12, fontWeight: '700', color: '#312E81' },
  diffRow: { flexDirection: 'row', marginTop: 2 },
  diffLabel: { width: 48, fontSize: 12, fontWeight: '600', color: '#64748B' },
  diffBefore: { flex: 1, fontSize: 13, color: '#DC2626', textDecorationLine: 'line-through' },
  diffAfter: { flex: 1, fontSize: 13, color: '#16A34A', fontWeight: '700' },
  consequencesSection: { marginTop: 12, marginBottom: 8 },
  consequenceItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4, paddingHorizontal: 4 },
  consequenceBullet: { fontSize: 14, color: '#475569', marginRight: 6 },
  consequenceText: { flex: 1, fontSize: 13, color: '#334155' },
  conflictsSection: { marginTop: 12, marginBottom: 8 },
  conflictCard: { padding: 10, borderRadius: 8, borderWidth: 1, marginBottom: 6 },
  conflictCardHard: { backgroundColor: '#FEF2F2', borderColor: '#FCA5A5' },
  conflictCardSoft: { backgroundColor: '#FFFBEB', borderColor: '#FCD34D' },
  conflictSeverity: { fontSize: 11, fontWeight: '800', marginBottom: 2 },
  textHard: { color: '#B91C1C' },
  textSoft: { color: '#B45309' },
  conflictMessage: { fontSize: 13, color: '#1E293B' },
  footer: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E2E8F0', gap: 8 },
  confirmButton: { backgroundColor: '#312E81', paddingVertical: 13, borderRadius: 8, alignItems: 'center' },
  confirmButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  disabledButton: { backgroundColor: '#E2E8F0' },
  disabledButtonText: { color: '#94A3B8' },
  backButton: { backgroundColor: '#EEF2FF', paddingVertical: 11, borderRadius: 8, alignItems: 'center' },
  backButtonText: { color: '#3730A3', fontSize: 13, fontWeight: '700' },
  rejectButton: { backgroundColor: '#FEE2E2', paddingVertical: 11, borderRadius: 8, alignItems: 'center' },
  rejectButtonText: { color: '#991B1B', fontSize: 13, fontWeight: '600' },
});
