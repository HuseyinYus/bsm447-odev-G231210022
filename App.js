import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ListeEkrani from './src/screens/ListeEkrani';
import DetayEkrani from './src/screens/DetayEkrani';
import KaydedilenlerEkrani from './src/screens/KaydedilenlerEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#1e3a8a',
        tabBarIcon: ({ color, size }) => {
          const simge = route.name === 'Kurlar' ? 'cash-outline' : 'bookmark-outline';
          return <Ionicons name={simge} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Kurlar" component={ListeEkrani} options={{ title: 'Dolar Kurları' }} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// Stack: sekmeler altta, Detay ekranı bunların üstünde açılır.
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetayEkrani} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
