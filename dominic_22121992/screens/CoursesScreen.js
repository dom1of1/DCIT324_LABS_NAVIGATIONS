import { View, Text, StyleSheet } from 'react-native';

const courses = [
  { code: 'STAT 332', title: 'Probability and Statistics II', credits: 3 },
  { code: 'MATH 351', title: 'Numerical Methods', credits: 3 },
  { code: 'DCIT 308', title: 'Software Engineering', credits: 3 },
  { code: 'DCIT 318', title: 'Programming II', credits: 3 },
  { code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Courses</Text>
      {courses.map((c, index) => (
        <View key={index} style={styles.item}>
          <Text style={styles.code}>{c.code} — {c.title}</Text>
          <Text>{c.credits} credit hours</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  item: { marginBottom: 12 },
  code: { fontWeight: 'bold' },
});