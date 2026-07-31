import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  AppLock: undefined;
  AccountsList: undefined;
  AddAccount: undefined;
  ScanQR: undefined;
};

export type AppLockScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AppLock'
>;

export type AccountsListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AccountsList'
>;

export type AddAccountScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddAccount'
>;

export type ScanQRScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ScanQR'
>;
