import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { Itinerary, Activity } from './types';
import { DayHeader, ActionButton } from './components/SharedComponentsMock';

interface SC03Props {
  itinerary: Itinerary;
  selectedDayIndex: number;
  onSelectDay: (day: number) => void;
  onStartEditing: () => void;
}

export const SC03_TimelineView: React.FC<SC03Props> = ({
  itinerary,
  selectedDayIndex,
  onSelectDay,
  onStartEditing,
}) => {
  const currentDay = itinerary.days.find((d) => d.dayIndex === selectedDayIndex) || itinerary.days[0];
  const dayIndices = itinerary.days.map((d) => d.dayIndex);

  const renderActivityCard = ({ item }: { item: Activity }) => (
    <View style={styles.card}>
      <View style={styles.timeBadge}>
        <Text style={styles.timeText}>{item.start} - {item.end}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
        {item.travelEstimate ? <Text style={styles.subInfo}>🚗 {item.travelEstimate}</Text> : null}
        {item.priceEstimate ? <Text style={styles.subInfo}>💰 {item.priceEstimate}</Text> : null}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>SC-03: Lịch trình chuyến đi</Text>
        <Text style={styles.destText}>{itinerary.destination} ({itinerary.numberOfDays} ngày)</Text>
      </View>

      <DayHeader days={dayIndices} selectedDay={selectedDayIndex} onSelectDay={onSelectDay} />

      {currentDay ? <Text style={styles.dayDescription}>{currentDay.title}</Text> : null}

      <FlatList
        data={currentDay ? currentDay.activities : []}
        keyExtractor={(item) => item.id}
        renderItem={renderActivityCard}
        contentContainerStyle={styles.list}
      />

      <View style={styles.footer}>
        <ActionButton label="✏️ Chỉnh sửa lịch trình (Bản nháp)" onPress={onStartEditing} variant="primary" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  header: { padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#E2E8F0' },
  screenTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D3748' },
  destText: { fontSize: 14, color: '#718096', marginTop: 4 },
  dayDescription: { fontSize: 15, fontWeight: '600', color: '#4A5568', marginHorizontal: 16, marginVertical: 8 },
  list: { padding: 16 },
  card: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 8, padding: 12, marginBottom: 12, elevation: 1 },
  timeBadge: { width: 85, justifyContent: 'center', alignItems: 'center', backgroundColor: '#EBF8FF', borderRadius: 6, padding: 4 },
  timeText: { fontSize: 12, fontWeight: 'bold', color: '#2B6CB0' },
  cardContent: { flex: 1, marginLeft: 12 },
  title: { fontSize: 15, fontWeight: 'bold', color: '#2D3748' },
  location: { fontSize: 13, color: '#4A5568', marginTop: 2 },
  subInfo: { fontSize: 12, color: '#718096', marginTop: 2 },
  footer: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E2E8F0' },
});
