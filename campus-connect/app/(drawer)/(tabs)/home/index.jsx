import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

const events = [
  {
    id: 'orientation',
    title: 'Freshers Orientation',
    date: 'March 5, 2026',
    description: 'New students will meet faculty advisors and learn about campus services.',
  },
  {
    id: 'tech-fair',
    title: 'Student Tech Fair',
    date: 'March 8, 2026',
    description: 'Student teams will showcase mobile apps, robotics projects, and research demos.',
  },
  {
    id: 'career-talk',
    title: 'Career Talk',
    date: 'March 11, 2026',
    description: 'Alumni will share internship and job search advice with students.',
  },
  {
    id: 'sports-day',
    title: 'Inter-Hall Sports Day',
    date: 'March 15, 2026',
    description: 'Halls will compete in athletics, football, basketball, and volleyball.',
  },
  {
    id: 'cleanup',
    title: 'Campus Clean-Up',
    date: 'March 18, 2026',
    description: 'Volunteers will meet at the registry car park for a campus-wide clean-up.',
  },
];

export default function Feed() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Campus Feed</Text>
      {events.map((event) => (
        <Pressable
          key={event.id}
          style={styles.item}
          onPress={() =>
            router.push({
              pathname: '/(drawer)/(tabs)/home/[id]',
              params: event,
            })
          }
        >
          <View>
            <Text style={styles.title}>{event.title}</Text>
            <Text style={styles.date}>{event.date}</Text>
          </View>
          <Text>View details</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
  },
  item: {
    gap: 8,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  date: {
    color: '#555',
  },
});
