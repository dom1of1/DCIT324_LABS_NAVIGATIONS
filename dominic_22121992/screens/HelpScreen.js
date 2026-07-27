import { View, Text, StyleSheet } from 'react-native';

const faqs = [
  {
    question: 'How do I check my exam timetable?',
    answer: 'Go to the Timetable tab from the bottom navigation bar.',
  },
  {
    question: 'How do I update my profile information?',
    answer: 'Go to Profile tab and tap "Edit Profile" to update your details.',
  },
  {
    question: 'Where can I see campus announcements?',
    answer: 'Open the side drawer menu and tap "Announcements".',
  },
  {
    question: 'Who do I contact for technical issues?',
    answer: 'Email support@ug.edu.gh or visit the ICT helpdesk on campus.',
  },
];

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Help & Support</Text>
      {faqs.map((faq, index) => (
        <View key={index} style={styles.faqItem}>
          <Text style={styles.question}>Q: {faq.question}</Text>
          <Text style={styles.answer}>A: {faq.answer}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  faqItem: { marginBottom: 14 },
  question: { fontWeight: 'bold' },
  answer: { marginTop: 2 },
});