import 'react-native-gesture-handler';
import React from 'react';
import { Stack } from 'expo-router';
import { ProfileProvider } from '../lib/profile-context';

const RootLayout = () => {
  return (
    <ProfileProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="(drawer)" />
        <Stack.Screen name="edit-profile" options={{ presentation: 'modal' }} />
      </Stack>
    </ProfileProvider>
  );
};

export default RootLayout;
