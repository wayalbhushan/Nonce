import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Account } from '../store/AccountContext';

const ACCOUNTS_METADATA_KEY = 'nonce_accounts_metadata';

export type AccountMetadata = Omit<Account, 'secret'>;

export async function saveAccountToStorage(account: Account): Promise<void> {
  try {
    // 1. Securely store secret key in Hardware Encrypted SecureStore
    await SecureStore.setItemAsync(`secret_${account.id}`, account.secret);

    // 2. Fetch current metadata list from AsyncStorage
    const existingMetadataJson = await AsyncStorage.getItem(ACCOUNTS_METADATA_KEY);
    const metadataList: AccountMetadata[] = existingMetadataJson
      ? JSON.parse(existingMetadataJson)
      : [];

    const newMetadata: AccountMetadata = {
      id: account.id,
      issuer: account.issuer,
      label: account.label,
    };

    const updatedMetadataList = [...metadataList, newMetadata];

    // 3. Save updated metadata list back to AsyncStorage
    await AsyncStorage.setItem(
      ACCOUNTS_METADATA_KEY,
      JSON.stringify(updatedMetadataList)
    );
  } catch (error) {
    console.error('Error saving account to storage:', error);
    throw error;
  }
}

export async function loadAccountsFromStorage(): Promise<Account[]> {
  try {
    // 1. Fetch metadata list from AsyncStorage
    const metadataJson = await AsyncStorage.getItem(ACCOUNTS_METADATA_KEY);
    if (!metadataJson) {
      return [];
    }

    const metadataList: AccountMetadata[] = JSON.parse(metadataJson);
    const fullAccounts: Account[] = [];

    // 2. Retrieve corresponding secrets from SecureStore
    for (const meta of metadataList) {
      const secret = await SecureStore.getItemAsync(`secret_${meta.id}`);
      if (secret) {
        fullAccounts.push({
          ...meta,
          secret,
        });
      }
    }

    return fullAccounts;
  } catch (error) {
    console.error('Error loading accounts from storage:', error);
    return [];
  }
}

export async function deleteAccountFromStorage(id: string): Promise<void> {
  try {
    // 1. Delete secret key from Hardware Encrypted SecureStore
    await SecureStore.deleteItemAsync(`secret_${id}`);

    // 2. Fetch metadata from AsyncStorage
    const metadataJson = await AsyncStorage.getItem(ACCOUNTS_METADATA_KEY);
    if (metadataJson) {
      const metadataList: AccountMetadata[] = JSON.parse(metadataJson);
      const updatedMetadataList = metadataList.filter((item) => item.id !== id);

      // 3. Save updated metadata array back to AsyncStorage
      await AsyncStorage.setItem(
        ACCOUNTS_METADATA_KEY,
        JSON.stringify(updatedMetadataList)
      );
    }
  } catch (error) {
    console.error('Error deleting account from storage:', error);
    throw error;
  }
}
