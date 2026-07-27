import { View, Text, StyleSheet } from 'react-native';

const classes = [
  { day: 'Monday', time: '8:00 AM - 10:00 AM', course: 'DCIT 324 - Mobile App Dev', venue: 'CS Lab 2' },
  { day: 'Monday', time: '10:00 AM - 12:00 PM', course: 'DCIT 301 - Software Engineering', venue: 'JQB 12' },
  { day: 'Tuesday', time: '9:00 AM - 11:00 AM', course: 'DCIT 318 - Programming II', venue: 'CS Lab 1' },
  { day: 'Wednesday', time: '1:00 PM - 3:00 PM', course: 'DCIT 306 - Systems Analysis', venue: 'JQB 5' },
  { day: 'Thursday', time: '11:00 AM - 1:00 PM', course: 'DCIT 311 - Networking', venue: 'CS Lab 3' },
];

export default function TimetableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Timetable</Text>
      {classes.map((item, index) => (
        <View key={index} style={styles.classItem}>
          <Text style={styles.day}>{item.day} — {item.time}</Text>
          <Text>{item.course}</Text>
          <Text style={styles.venue}>Venue: {item.venue}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  classItem: { marginBottom: 14 },
  day: { fontWeight: 'bold' },
  venue: { fontStyle: 'italic', marginTop: 2 },
});