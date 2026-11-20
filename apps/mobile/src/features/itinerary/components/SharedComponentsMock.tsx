import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * Giả lập các Component chuẩn Contract v0.1 của M05
 * Giúp M07 có thể chạy độc lập trước khi M05 bàn giao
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
    if (disabled) return '#A0AEC0';
    if (variant === 'secondary') return '#E2E8F0';
    if (variant === 'danger') return '#E53E3E';
    return '#3182CE';
  };

  const getTextColor = () => {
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
  const bg = severity === 'error' ? '#FED7D7' : severity === 'warning' ? '#FEEBC8' : '#C6F6D5';
  const color = severity === 'error' ? '#9B2C2C' : severity === 'warning' ? '#7B341E' : '#22543D';

  return (
    <View style={[styles.banner, { backgroundColor: bg }]}>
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
  banner: { padding: 12, borderRadius: 8, marginVertical: 8 },
  bannerTitle: { fontWeight: 'bold', fontSize: 14 },
  bannerDetail: { fontSize: 13, marginTop: 2 },
});
