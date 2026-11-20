import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * Giả lập các Component chuẩn Contract v0.1 của M05
 * Dùng tạm trên nhánh thử nghiệm, chờ component chính thức từ M05.
 * Quy tắc: unknown không dùng style của success (Design System v0.1).
 */

export const DayHeader: React.FC<{
  days: number[];
  selectedDay: number;
  onSelectDay: (day: number) => void;
}> = ({ days, selectedDay, onSelectDay }) => (
  <View style={styles.dayHeaderContainer}>
    {days.map((day) => (
      <TouchableOpacity
        key={day}
        onPress={() => onSelectDay(day)}
        style={[styles.dayTab, selectedDay === day && styles.dayTabActive]}
      >
        <Text style={[styles.dayTabText, selectedDay === day && styles.dayTabTextActive]}>
          Ngày {day}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

export const ActionButton: React.FC<{
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}> = ({ label, onPress, variant = 'primary', disabled = false }) => {
  const getBgColor = () => {
    if (disabled) return '#CBD5E0';
    if (variant === 'secondary') return '#EDF2F7';
    if (variant === 'danger') return '#E53E3E';
    return '#3182CE';
  };

  const getTextColor = () => {
    if (disabled) return '#718096';
    if (variant === 'secondary') return '#2D3748';
    return '#FFFFFF';
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={[styles.btn, { backgroundColor: getBgColor() }]}
    >
      <Text style={[styles.btnText, { color: getTextColor() }]}>{label}</Text>
    </TouchableOpacity>
  );
};

export const FeedbackBanner: React.FC<{
  severity: 'error' | 'warning' | 'success' | 'unknown';
  message: string;
  detail?: string;
}> = ({ severity, message, detail }) => {
  // Sửa lỗi: unknown có style trung tính riêng, tuyệt đối không dùng màu success
  const getBannerStyle = () => {
    switch (severity) {
      case 'error':
        return { bg: '#FED7D7', color: '#9B2C2C', border: '#FEB2B2' };
      case 'warning':
        return { bg: '#FEEBC8', color: '#7B341E', border: '#FBD38D' };
      case 'success':
        return { bg: '#C6F6D5', color: '#22543D', border: '#9AE6B4' };
      case 'unknown':
      default:
        return { bg: '#EDF2F7', color: '#4A5568', border: '#CBD5E0' };
    }
  };

  const { bg, color, border } = getBannerStyle();

  return (
    <View style={[styles.banner, { backgroundColor: bg, borderColor: border }]}>
      <Text style={[styles.bannerTitle, { color }]}>{message}</Text>
      {detail ? <Text style={[styles.bannerDetail, { color }]}>{detail}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  dayHeaderContainer: { flexDirection: 'row', padding: 8, backgroundColor: '#EDF2F7', borderRadius: 8, marginVertical: 8 },
  dayTab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 6 },
  dayTabActive: { backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, elevation: 2 },
  dayTabText: { fontSize: 14, fontWeight: '600', color: '#718096' },
  dayTabTextActive: { color: '#3182CE' },
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center', marginVertical: 4 },
  btnText: { fontSize: 15, fontWeight: 'bold' },
  banner: { padding: 12, borderRadius: 8, marginVertical: 8, borderWidth: 1 },
  bannerTitle: { fontWeight: 'bold', fontSize: 14 },
  bannerDetail: { fontSize: 13, marginTop: 2 },
});
