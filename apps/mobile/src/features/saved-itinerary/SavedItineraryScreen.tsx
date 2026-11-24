import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Itinerary, LocalRecord } from '../../contracts/types';
import { theme } from '../../theme';

export type SavedItineraryScreenStatus =
  | 'loading'
  | 'ready'
  | 'read-error'
  | 'unsupported-version';

export interface SavedItineraryScreenProps {
  status: SavedItineraryScreenStatus;
  records: LocalRecord[];
  onRetryRead: () => void;
  onOpen: (itinerary: Itinerary) => void;
}

function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} VND`;
}

export function SavedItineraryScreen({
  status,
  records,
  onRetryRead,
  onOpen,
}: SavedItineraryScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.title}>Lịch trình đã lưu</Text>
          <Text>Các lịch trình được lưu trên thiết bị.</Text>
        </View>

        {status === 'loading' ? (
          <View accessibilityLiveRegion="polite" style={styles.stateCard}>
            <ActivityIndicator accessibilityLabel="Đang tải lịch trình đã lưu" />
            <Text>Đang tải lịch trình đã lưu…</Text>
          </View>
        ) : null}

        {status === 'read-error' ? (
          <View accessibilityLiveRegion="polite" style={styles.stateCard}>
            <Text style={styles.stateTitle}>Không đọc được lịch trình đã lưu</Text>
            <Text>Dữ liệu hiện có được giữ nguyên. Bạn có thể thử đọc lại.</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Thử đọc lại lịch trình đã lưu"
              onPress={onRetryRead}
              style={styles.action}
            >
              <Text style={styles.actionText}>Thử lại</Text>
            </Pressable>
          </View>
        ) : null}

        {status === 'unsupported-version' ? (
          <View accessibilityLiveRegion="polite" style={styles.stateCard}>
            <Text style={styles.stateTitle}>Dữ liệu lịch trình không tương thích</Text>
            <Text>
              Dữ liệu phiên bản 0.1 không được hỗ trợ. Dữ liệu hiện có được giữ nguyên;
              ứng dụng không tự xóa hoặc chuyển đổi dữ liệu.
            </Text>
          </View>
        ) : null}

        {status === 'ready' && records.length === 0 ? (
          <View accessibilityLiveRegion="polite" style={styles.stateCard}>
            <Text style={styles.stateTitle}>Chưa có lịch trình nào được lưu</Text>
            <Text>Lưu lịch trình từ Timeline để mở lại trên thiết bị này.</Text>
          </View>
        ) : null}

        {status === 'ready' && records.length > 0 ? (
          <View style={styles.recordList}>
            {records.map((record) => {
              const itinerary = record.itinerary;
              const label = `Mở lịch trình ${itinerary.inputSnapshot.region}, ${itinerary.days.length} ngày`;

              return (
                <Pressable
                  key={itinerary.id}
                  accessibilityRole="button"
                  accessibilityLabel={label}
                  onPress={() => onOpen(itinerary)}
                  style={styles.record}
                >
                  <Text style={styles.recordTitle}>{itinerary.inputSnapshot.region}</Text>
                  <Text>
                    {itinerary.days.length} ngày · {itinerary.inputSnapshot.startDate}
                  </Text>
                  <Text>
                    {formatVnd(itinerary.inputSnapshot.budget.groupTotalVnd)}
                    {' · '}
                    {itinerary.inputSnapshot.travelerCount} người
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const controlMinHeight = theme.spacing.xl + theme.spacing.md;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.color.surface.canvas,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  header: {
    gap: theme.spacing.xs,
  },
  title: {
    fontWeight: '700',
  },
  stateCard: {
    padding: theme.spacing.md,
    borderWidth: 1,
    borderRadius: theme.radius.card,
    gap: theme.spacing.sm,
  },
  stateTitle: {
    fontWeight: '700',
  },
  action: {
    minHeight: controlMinHeight,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderRadius: theme.radius.control,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    fontWeight: '700',
  },
  recordList: {
    gap: theme.spacing.sm,
  },
  record: {
    minHeight: controlMinHeight,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderRadius: theme.radius.card,
    gap: theme.spacing.xs,
  },
  recordTitle: {
    fontWeight: '700',
  },
});
