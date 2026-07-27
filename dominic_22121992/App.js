// App.js
import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './navigation/RootStack';

export default function App() {
  const [profile, setProfile] = useState({
    name: 'Dominic Fatonade',
    indexNumber: '22121992',
    programme: 'BSc. Computer Science',
    level: '300',
    bio: '',
  });

  return (
    <NavigationContainer>
      <RootStack profile={profile} setProfile={setProfile} />
    </NavigationContainer>
  );
}