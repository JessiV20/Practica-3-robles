import React from 'react';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '@gluestack-ui/config';
import AppNavigator from './navigation/AppNavigator';
import Toast from 'react-native-toast-message';

export default function App() {
  return (
    <GluestackUIProvider config={config}>
      <AppNavigator />
      <Toast />
    </GluestackUIProvider>
  );
}
