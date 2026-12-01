import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#22543D',
        tabBarInactiveTintColor: '#7A837C',
        tabBarStyle: { height: 64, paddingTop: 6, paddingBottom: 8, backgroundColor: '#FFFFFF' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: () => <Text style={{ fontSize: 18 }}>⌂</Text> }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: 'Explore', tabBarIcon: () => <Text style={{ fontSize: 18 }}>⌕</Text> }}
      />
    </Tabs>
  );
}
