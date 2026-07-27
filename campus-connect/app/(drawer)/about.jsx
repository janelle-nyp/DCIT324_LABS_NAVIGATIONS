import { StyleSheet, Text, View } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Connect</Text>
      <Text>A simple student app for campus updates, courses, timetables, and profile details.</Text>
      <Text>Name: Janelle</Text>
      <Text>Student ID: 22046619</Text>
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
});
