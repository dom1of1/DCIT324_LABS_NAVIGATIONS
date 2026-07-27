import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const events = [
  { id: '1', title: 'Freshers Night', date: 'Aug 1, 2026', description: 'Welcome party for new students at the Great Hall.' },
  { id: '2', title: 'Career Fair', date: 'Aug 5, 2026', description: 'Meet recruiters from top companies at the JQB.' },
  { id: '3', title: 'Hall Week Kickoff', date: 'Aug 10, 2026', description: 'Legon Hall week festivities begin.' },
  { id: '4', title: 'SRC Elections', date: 'Aug 15, 2026', description: 'Vote for your student representatives.' },
  { id: '5', title: 'Sports Gala', date: 'Aug 20, 2026', description: 'Inter-hall sports competition at the stadium.' },
];

export default function FeedScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Campus Feed</Text>
      {events.map((event) => (
        <TouchableOpacity
          key={event.id}
          style={styles.item}
          onPress={() => navigation.navigate('EventDetails', { event })}
        >
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.date}>{event.date}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  item: { marginBottom: 14, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 8 },
  title: { fontWeight: 'bold' },
  date: { color: '#555' },
});