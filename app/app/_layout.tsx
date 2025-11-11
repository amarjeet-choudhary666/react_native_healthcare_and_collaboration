import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="landing" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding/patient" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding/researcher" options={{ headerShown: false }} />
        <Stack.Screen name="patient/dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="patient/favorites" options={{ headerShown: false }} />
        <Stack.Screen name="patient/profile" options={{ headerShown: false }} />
        <Stack.Screen name="patient/search" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/favorites" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/search" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/profile" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/trials" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/publications" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/forums" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/add-trial" options={{ headerShown: false }} />
        <Stack.Screen name="researcher/collaborate" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
