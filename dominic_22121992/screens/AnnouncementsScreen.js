import { View, Text, StyleSheet } from 'react-native';

const announcements = [
  { title: 'IA Scheduled', date: 'July 29, 2026', text: 'Interim Assessment for all Level 300 courses begins.' },
  { title: 'Quiz Results Release', date: 'July 26, 2026', text: 'DCIT 324 quiz scores are now available on Sakai.' },
  { title: 'Missing ID Card Report', date: 'July 24, 2026', text: 'Students with missing IDs should report to the SRC office.' },
  { title: 'Library Hours Extended', date: 'July 22, 2026', text: 'The Balme Library will now stay open until midnight during exams.' },
  { title: 'Hall Week Announcement', date: 'July 20, 2026', text: 'Legon Hall week activities begin next Monday.' },
];

export default function AnnouncementsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Announcements</Text>
      {announcements.map((a, index) => (
        <View key={index} style={styles.item}>
          <Text style={styles.title}>{a.title}</Text>
          <Text style={styles.date}>{a.date}</Text>
          <Text>{a.text}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  item: { marginBottom: 14 },
  title: { fontWeight: 'bold' },
  date: { fontStyle: 'italic', color: '#555' },
});