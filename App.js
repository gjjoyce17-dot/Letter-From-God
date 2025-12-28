import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// Components
import { ErrorBoundary } from './src/components/ErrorBoundary';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import LetterScreen from './src/screens/LetterScreen';
import GratitudeScreen from './src/screens/GratitudeScreen';
import PromisesScreen from './src/screens/PromisesScreen';
import AffirmationsScreen from './src/screens/AffirmationsScreen';
import AffirmationCategoryScreen from './src/screens/AffirmationCategoryScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function AffirmationsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#8B7355',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen 
        name="AffirmationsList" 
        component={AffirmationsScreen}
        options={{ title: 'Affirmations' }}
      />
      <Stack.Screen 
        name="AffirmationCategory" 
        component={AffirmationCategoryScreen}
        options={{ title: 'Affirmations' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Letter') {
              iconName = focused ? 'mail' : 'mail-outline';
            } else if (route.name === 'Gratitude') {
              iconName = focused ? 'heart' : 'heart-outline';
            } else if (route.name === 'Promises') {
              iconName = focused ? 'bookmark' : 'bookmark-outline';
            } else if (route.name === 'Affirmations') {
              iconName = focused ? 'star' : 'star-outline';
            } else if (route.name === 'Favorites') {
              iconName = focused ? 'heart' : 'heart-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#8B7355',
          tabBarInactiveTintColor: '#999',
          headerStyle: {
            backgroundColor: '#8B7355',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: '600',
          },
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            title: '',
            tabBarLabel: '',
            tabBarShowLabel: false,
          }}
        />
        <Tab.Screen 
          name="Letter" 
          component={LetterScreen}
          options={{ 
            title: 'Letter From God',
            tabBarLabel: '',
            tabBarShowLabel: false,
          }}
        />
        <Tab.Screen 
          name="Gratitude" 
          component={GratitudeScreen}
          options={{ 
            title: 'Gratitude Journal',
            tabBarLabel: '',
            tabBarShowLabel: false,
          }}
        />
        <Tab.Screen 
          name="Promises" 
          component={PromisesScreen}
          options={{ 
            title: 'Faith Commitments',
            tabBarLabel: '',
            tabBarShowLabel: false,
          }}
        />
        <Tab.Screen 
          name="Affirmations" 
          component={AffirmationsStack}
          options={{ 
            headerShown: false,
            tabBarLabel: '',
            tabBarShowLabel: false,
          }}
        />
        <Tab.Screen 
          name="Favorites" 
          component={FavoritesScreen}
          options={{ 
            title: 'Favorites',
            tabBarLabel: '',
            tabBarShowLabel: false,
          }}
        />
        </Tab.Navigator>
      </NavigationContainer>
    </ErrorBoundary>
  );
}

