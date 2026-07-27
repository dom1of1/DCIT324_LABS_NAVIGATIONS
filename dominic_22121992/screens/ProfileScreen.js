// screens/ProfileScreen.js
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProfileScreen({ navigation, profile, setProfile }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profile</Text>
      <Text>Name: {profile.name}</Text>
      <Text>Index Number: {profile.indexNumber}</Text>
      <Text>Programme: {profile.programme}</Text>
      <Text>Level: {profile.level}</Text>
      <Button
        title="Edit Profile"
        onPress={() => navigation.navigate('EditProfile', { profile, setProfile })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
});