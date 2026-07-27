import { View, Text, Button } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={{ padding: 20, flex: 1, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Welcome to Campus Connect
      </Text>
      <Button title="Get Started" onPress={() => navigation.navigate('Main')} />
    </View>
  );
}