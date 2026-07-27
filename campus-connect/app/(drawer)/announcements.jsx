import { ScrollView, StyleSheet, Text, View } from 'react-native';

const announcements = [
  {
    title: 'Library Hours Extended',
    date: 'March 4, 2026',
    text: 'The main library will stay open until 10:00 PM during revision week.',
  },
  {
    title: 'SRC Week Launch',
    date: 'March 7, 2026',
    text: 'Students are invited to the opening ceremony at the Great Hall.',
  },
  {
    title: 'Course Registration Reminder',
    date: 'March 10, 2026',
    text: 'All students should complete course registration before the deadline.',
  },
  {
    title: 'Health Screening',
    date: 'March 12, 2026',
    text: 'Free health screening will be available at the student clinic.',
  },
  {
    title: 'Wi-Fi Maintenance',
    date: 'March 14, 2026',
    text: 'Campus Wi-Fi may be unavailable from 12:00 AM to 3:00 AM.',
  },
];

export default function Announcements() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Announcements</Text>
      {announcements.map((announcement) => (
        <View key={announcement.title} style={styles.item}>
          <Text style={styles.title}>{announcement.title}</Text>
          <Text style={styles.date}>{announcement.date}</Text>
          <Text>{announcement.text}</Text>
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
  date: {
    color: '#555',
  },
});
