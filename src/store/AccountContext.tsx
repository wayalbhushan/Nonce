import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  saveAccountToStorage,
  loadAccountsFromStorage,
  deleteAccountFromStorage,
} from '../utils/storage';

export interface Account {
  id: string;
  issuer: string;
  label: string;
  secret: string;
}

interface AccountContextType {
  accounts: Account[];
  isLoading: boolean;
  isUnlocked: boolean;
  unlockAndLoadAccounts: () => Promise<void>;
  addAccount: (account: Omit<Account, 'id'>) => Promise<void>;
  removeAccount: (id: string) => Promise<void>;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);

  const unlockAndLoadAccounts = async () => {
    try {
      setIsLoading(true);
      const storedAccounts = await loadAccountsFromStorage();
      setAccounts(storedAccounts);
      setIsUnlocked(true);
    } catch (error) {
      console.error('Failed to unlock and load accounts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addAccount = async (accountData: Omit<Account, 'id'>) => {
    const newAccount: Account = {
      ...accountData,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    };

    await saveAccountToStorage(newAccount);
    setAccounts((prev) => [...prev, newAccount]);
  };

  const removeAccount = async (id: string) => {
    try {
      await deleteAccountFromStorage(id);
      setAccounts((prev) => prev.filter((account) => account.id !== id));
    } catch (error) {
      console.error('Failed to remove account:', error);
      throw error;
    }
  };

  return (
    <AccountContext.Provider
      value={{
        accounts,
        isLoading,
        isUnlocked,
        unlockAndLoadAccounts,
        addAccount,
        removeAccount,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export const useAccounts = (): AccountContextType => {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error('useAccounts must be used within an AccountProvider');
  }
  return context;
};
