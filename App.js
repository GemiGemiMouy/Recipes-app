import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FavoritesProvider } from './src/context/FavoritesContext';
import { ShoppingListProvider } from './src/context/ShoppingListContext';

import HomeScreen from './src/screens/HomeScreen';
import MealDetailScreen from './src/screens/MealDetailScreen';
import ShoppingListScreen from './src/screens/ShoppingListScreen';
import { COLORS } from './src/constants/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <FavoritesProvider>
      <ShoppingListProvider>
        <SafeAreaProvider>
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                headerStyle: { backgroundColor: COLORS.background },
                headerShadowVisible: false,
                headerTitleStyle: {
                  fontWeight: '800',
                  fontSize: 20,
                  color: COLORS.white
                },
                contentStyle: { backgroundColor: COLORS.background },
                headerBackTitleVisible: false,
                headerTintColor: COLORS.text,
              }}
            >
              <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="MealDetail"
                component={MealDetailScreen}
                options={{
                  headerShown: false,
                  presentation: 'modal',
                  animation: 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="ShoppingList"
                component={ShoppingListScreen}
                options={{ headerShown: false, animation: 'slide_from_right' }}
              />
            </Stack.Navigator>
            <StatusBar style="light" />
          </NavigationContainer>
        </SafeAreaProvider>
      </ShoppingListProvider>
    </FavoritesProvider>
  );
}
