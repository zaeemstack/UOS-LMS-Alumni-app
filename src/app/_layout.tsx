import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppSplashOverlay } from '../components/Atom3DLoader';
import { Colors } from '../constants/theme';
import { AlumniProvider, useAlumni } from '../context/AlumniContext';

SplashScreen.preventAutoHideAsync().catch(() => {});

function RootNavigator() {
  const { isLoading } = useAlumni();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Hide native static splash immediately so the 3D rotating Atom overlay takes over seamlessly
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.cosmicDeep }}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="alumni/[id]" />
        <Stack.Screen name="hod" />
      </Stack>

      {showSplash && (
        <AppSplashOverlay ready={!isLoading} onFinish={() => setShowSplash(false)} />
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AlumniProvider>
        <RootNavigator />
      </AlumniProvider>
    </SafeAreaProvider>
  );
}
