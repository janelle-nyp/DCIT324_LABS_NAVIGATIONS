import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function EventDetails() {
  const { title, date, description } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{title}</Text>
      <Text style={styles.date}>{date}</Text>
      <Text>{description}</Text>

      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
  },
  date: {
    color: '#555',
  },
  button: {
    alignItems: 'center',
    marginTop: 12,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#2364aa',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
