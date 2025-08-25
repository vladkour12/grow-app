import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import DashboardScreen from './src/screens/DashboardScreen';
import CropsScreen from './src/screens/CropsScreen';
import TasksScreen from './src/screens/TasksScreen';
import BusinessToolsScreen from './src/screens/BusinessToolsScreen';
import DatabaseScreen from './src/screens/DatabaseScreen';
import AIAssistantScreen from './src/screens/AIAssistantScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Dashboard') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Crops') {
              iconName = focused ? 'leaf' : 'leaf-outline';
            } else if (route.name === 'Tasks') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Tools') {
              iconName = focused ? 'briefcase' : 'briefcase-outline';
            } else if (route.name === 'Database') {
              iconName = focused ? 'library' : 'library-outline';
            } else if (route.name === 'AI Assistant') {
              iconName = focused ? 'chatbubble' : 'chatbubble-outline';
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
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          headerShown: false,
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Crops" component={CropsScreen} />
        <Tab.Screen name="Tasks" component={TasksScreen} />
        <Tab.Screen name="Tools" component={BusinessToolsScreen} />
        <Tab.Screen name="Database" component={DatabaseScreen} />
        <Tab.Screen name="AI Assistant" component={AIAssistantScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
