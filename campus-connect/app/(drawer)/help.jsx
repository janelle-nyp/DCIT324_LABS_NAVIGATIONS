import { ScrollView, StyleSheet, Text, View } from 'react-native';

const faqs = [
  {
    question: 'How do I view campus news?',
    answer: 'Open Dashboard, then use the Home tab to browse the feed.',
  },
  {
    question: 'Where can I see my timetable?',
    answer: 'Use the Timetable tab in the Dashboard.',
  },
  {
    question: 'Can I update my profile?',
    answer: 'Yes. Open Profile and tap Edit Profile.',
  },
];

export default function Help() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Help & Support</Text>
      {faqs.map((faq) => (
        <View key={faq.question} style={styles.item}>
          <Text style={styles.question}>{faq.question}</Text>
          <Text>{faq.answer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 18,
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
  question: {
    fontSize: 17,
    fontWeight: '700',
  },
});
