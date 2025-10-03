import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Import your screens
import DashboardScreen from './src/screens/DashboardScreen';
import CropsScreen from './src/screens/CropsScreen';
import BusinessToolsScreen from './src/screens/BusinessToolsScreen';
import DatabaseScreen from './src/screens/DatabaseScreen';


const Tab = createBottomTabNavigator();

export default function App() {

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Dashboard') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Crops') {
              iconName = focused ? 'leaf' : 'leaf-outline';
            } else if (route.name === 'Tools') {
              iconName = focused ? 'briefcase' : 'briefcase-outline';
            } else if (route.name === 'Database') {
              iconName = focused ? 'library' : 'library-outline';

            } else {
              iconName = 'help-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#cccccc',
        tabBarStyle: {
          backgroundColor: '#1a1a1a',
          borderTopColor: '#333333',
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 12,
          paddingTop: 12,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          marginTop: 4,
        },
          headerShown: false,
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Crops" component={CropsScreen} />
        <Tab.Screen name="Tools" component={BusinessToolsScreen} />
        <Tab.Screen name="Database" component={DatabaseScreen} />

        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
