import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  AccountsList: undefined;
  AddAccount: undefined;
};

export type AccountsListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AccountsList'
>;

export type AddAccountScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddAccount'
>;
