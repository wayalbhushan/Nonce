import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAccounts } from '../store/AccountContext';
import { AppLockScreen } from '../screens/AppLockScreen';
import { AccountsListScreen } from '../screens/AccountsListScreen';
import { AddAccountScreen } from '../screens/AddAccountScreen';
import { ScanQRScreen } from '../screens/ScanQRScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const HeaderTitleNonce = () => <Text style={styles.headerTitleNonce}>NONCE</Text>;

export const AppNavigator: React.FC = () => {
  const { isUnlocked } = useAccounts();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0a0a0a' },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          color: '#ffffff',
          fontFamily: 'Inter_600SemiBold',
        },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: '#0a0a0a' },
      }}
    >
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
            options={{
              headerTitle: () => <HeaderTitleNonce />,
            }}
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

const styles = StyleSheet.create({
  headerTitleNonce: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 20,
    letterSpacing: 4,
    color: '#ffffff',
  },
});
