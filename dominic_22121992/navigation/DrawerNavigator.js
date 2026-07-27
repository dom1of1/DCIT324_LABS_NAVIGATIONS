// navigation/DrawerNavigator.js
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import AnnouncementsScreen from '../screens/AnnouncementsScreen';
import AboutScreen from '../screens/AboutScreen';
import HelpScreen from '../screens/HelpScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator({ profile, setProfile }) {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Dashboard">
        {(props) => <TabNavigator {...props} profile={profile} setProfile={setProfile} />}
      </Drawer.Screen>
      <Drawer.Screen name="Announcements" component={AnnouncementsScreen} />
      <Drawer.Screen name="About" component={AboutScreen} />
      <Drawer.Screen name="Help & Support" component={HelpScreen} />
    </Drawer.Navigator>
  );
}