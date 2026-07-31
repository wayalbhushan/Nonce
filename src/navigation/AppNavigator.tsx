import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { AccountsListScreen } from '../screens/AccountsListScreen';
import { AddAccountScreen } from '../screens/AddAccountScreen';
import { ScanQRScreen } from '../screens/ScanQRScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="AccountsList">
      <Stack.Screen
        name="AccountsList"
        component={AccountsListScreen}
        options={{ title: 'Nonce' }}
      />
      <Stack.Screen
        name="AddAccount"
        component={AddAccountScreen}
        options={{ title: 'Add Account' }}
      />
      <Stack.Screen
        name="ScanQR"
        component={ScanQRScreen}
        options={{ title: 'Scan QR Code' }}
      />
    </Stack.Navigator>
  );
};
