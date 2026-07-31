import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAccounts } from '../store/AccountContext';
import { AppLockScreen } from '../screens/AppLockScreen';
import { AccountsListScreen } from '../screens/AccountsListScreen';
import { AddAccountScreen } from '../screens/AddAccountScreen';
import { ScanQRScreen } from '../screens/ScanQRScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { isUnlocked } = useAccounts();

  return (
    <Stack.Navigator>
      {!isUnlocked ? (
        <Stack.Screen
          name="AppLock"
          component={AppLockScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <>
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
        </>
      )}
    </Stack.Navigator>
  );
};
