import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { AccountProvider } from './src/store/AccountContext';

export default function App(): React.JSX.Element {
  return (
    <AccountProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AccountProvider>
  );
}
