import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { AppContextProvider } from './src/store/AppContextProvider';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors } from './src/theme/colors';

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.borderLight,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContextProvider>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="dark" backgroundColor={colors.surface} />
          <AppNavigator />
        </NavigationContainer>
      </AppContextProvider>
    </SafeAreaProvider>
  );
}
