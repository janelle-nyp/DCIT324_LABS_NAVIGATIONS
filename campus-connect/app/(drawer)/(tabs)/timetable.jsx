import { ScrollView, StyleSheet, Text, View } from 'react-native';

const classes = [
  { day: 'Monday', time: '8:00 AM - 10:00 AM', course: 'DCIT 301', venue: 'JQB 12' },
  { day: 'Tuesday', time: '10:00 AM - 12:00 PM', course: 'DCIT 305', venue: 'CS Lab 1' },
  { day: 'Wednesday', time: '1:00 PM - 3:00 PM', course: 'DCIT 307', venue: 'NNB 3' },
  { day: 'Thursday', time: '9:00 AM - 11:00 AM', course: 'DCIT 309', venue: 'JQB 8' },
  { day: 'Friday', time: '2:00 PM - 4:00 PM', course: 'MATH 301', venue: 'Math Block 4' },
];

export default function Timetable() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Timetable</Text>
      {classes.map((classEntry) => (
        <View key={`${classEntry.day}-${classEntry.course}`} style={styles.item}>
          <Text style={styles.title}>{classEntry.day}</Text>
          <Text>{classEntry.time}</Text>
          <Text>{classEntry.course}</Text>
          <Text>{classEntry.venue}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
  },
  item: {
    gap: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
});
