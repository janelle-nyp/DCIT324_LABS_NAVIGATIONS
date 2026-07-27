import { ScrollView, StyleSheet, Text, View } from 'react-native';

const courses = [
  { code: 'DCIT 301', title: 'Operating Systems', credits: 3 },
  { code: 'DCIT 305', title: 'Database Fundamentals', credits: 3 },
  { code: 'DCIT 307', title: 'Data Structures', credits: 3 },
  { code: 'DCIT 309', title: 'Computer Networks', credits: 3 },
  { code: 'MATH 301', title: 'Numerical Methods', credits: 2 },
];

export default function Courses() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Courses</Text>
      {courses.map((course) => (
        <View key={course.code} style={styles.item}>
          <Text style={styles.title}>{course.code}</Text>
          <Text>{course.title}</Text>
          <Text>{course.credits} credit hours</Text>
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
