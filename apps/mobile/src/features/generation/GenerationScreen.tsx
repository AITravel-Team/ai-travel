import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme';
import type {
  Itinerary,
  TripInput,
} from '../../contracts/types';
import {
  retryMockGeneration,
} from './mockGenerationState';
import type { MockGenerationAttempt } from './mockGenerationState';

export interface GenerationScreenProps {
  attempt: MockGenerationAttempt;
  createRequestId: () => string;
  onRetry: (attempt: MockGenerationAttempt) => void;
  onBackToForm: (input: TripInput) => void;
  onContinue: (itinerary: Itinerary) => void;
}

export function GenerationScreen({
  attempt,
  createRequestId,
  onRetry,
  onBackToForm,
  onContinue,
}: GenerationScreenProps) {
  const generation = attempt.generation;
  const itinerary = generation.result;

  function retry() {
    onRetry(retryMockGeneration(attempt, createRequestId()));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.title}>Tạo lịch trình</Text>
          <Text>Lịch trình mẫu</Text>
        </View>

        {generation.status === 'loading' ? (
          <View
            accessibilityLiveRegion="polite"
            style={styles.stateCard}
          >
            <ActivityIndicator accessibilityLabel="Đang tạo lịch trình mẫu" />
            <Text accessibilityRole="text" style={styles.stateTitle}>
              Đang tạo lịch trình mẫu…
            </Text>
            <Text>Vui lòng đợi trong khi xử lý yêu cầu.</Text>
          </View>
        ) : null}

        {generation.status === 'success' ? (
          <View
            accessibilityLiveRegion="polite"
            style={styles.stateCard}
          >
            <Text style={styles.stateTitle}>
              {itinerary && itinerary.days.length > 0
                ? '✓ Lịch trình mẫu đã sẵn sàng'
                : 'Chưa có dữ liệu lịch trình'}
            </Text>
            {itinerary && itinerary.days.length > 0 ? (
              <>
                <Text>{itinerary.days.length} ngày trong chuyến đi.</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Xem lịch trình mẫu"
                  onPress={() => onContinue(itinerary)}
                  style={styles.action}
                >
                  <Text style={styles.actionText}>Xem lịch trình</Text>
                </Pressable>
              </>
            ) : (
              <Text>Không có dữ liệu lịch trình để tiếp tục.</Text>
            )}
          </View>
        ) : null}

        {generation.status === 'error' ? (
          <View
            accessibilityLiveRegion="polite"
            style={styles.stateCard}
          >
            <Text style={styles.stateTitle}>! Chưa tạo được lịch trình mẫu</Text>
            <Text>
              Bạn có thể thử lại hoặc quay về biểu mẫu. Thông tin đã nhập được giữ lại.
            </Text>
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Thử tạo lịch trình lại"
                onPress={retry}
                style={styles.action}
              >
                <Text style={styles.actionText}>Thử lại</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Quay về biểu mẫu"
                onPress={() => onBackToForm(attempt.input)}
                style={styles.action}
              >
                <Text>Về biểu mẫu</Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {generation.status === 'unknown' ? (
          <View
            accessibilityLiveRegion="polite"
            style={[styles.stateCard, styles.unknownCard]}
          >
            <Text style={styles.stateTitle}>? Chưa xác định kết quả</Text>
            <Text>Chưa có thao tác tiếp theo được xác định cho trạng thái này.</Text>
          </View>
        ) : null}

        {generation.status === 'idle' ? (
          <View accessibilityLiveRegion="polite" style={styles.stateCard}>
            <Text style={styles.stateTitle}>Yêu cầu chưa bắt đầu</Text>
            <Text>Hãy quay về biểu mẫu để gửi thông tin chuyến đi.</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Về biểu mẫu để bắt đầu"
              onPress={() => onBackToForm(attempt.input)}
              style={styles.action}
            >
              <Text style={styles.actionText}>Về biểu mẫu</Text>
            </Pressable>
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
  unknownCard: {
    borderStyle: 'dashed',
  },
  stateTitle: {
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  action: {
    minHeight: controlMinHeight,
    minWidth: controlMinHeight,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderRadius: theme.radius.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontWeight: '700',
  },
});
