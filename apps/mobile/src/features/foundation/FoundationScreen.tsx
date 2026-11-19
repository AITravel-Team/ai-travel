import { StyleSheet, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { foundationTheme as theme } from '@/theme';

export function FoundationScreen() {
  return (
    <Screen>
      <Text accessibilityRole="header" style={styles.title}>AI Travel</Text>
      <Text style={styles.body}>Nền tảng ứng dụng đã sẵn sàng để phát triển.</Text>
      <Text style={styles.note}>
        Đây là màn hình khởi động kỹ thuật. Luồng lập lịch trình và các tính năng sản phẩm chưa được triển khai.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...theme.typography.title, color: theme.color.text, fontWeight: '700' },
  body: { ...theme.typography.body, color: theme.color.text },
  note: { ...theme.typography.body, color: theme.color.secondaryText },
});
