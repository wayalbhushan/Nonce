import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { saveAccountToStorage, loadAccountsFromStorage } from '../utils/storage';

export interface Account {
  id: string;
  issuer: string;
  label: string;
  secret: string;
}

interface AccountContextType {
  accounts: Account[];
  isLoading: boolean;
  addAccount: (account: Omit<Account, 'id'>) => Promise<void>;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const storedAccounts = await loadAccountsFromStorage();
        if (isMounted) {
          setAccounts(storedAccounts);
        }
      } catch (error) {
        console.error('Failed to load accounts on startup:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const addAccount = async (accountData: Omit<Account, 'id'>) => {
    const newAccount: Account = {
      ...accountData,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    };

    await saveAccountToStorage(newAccount);
    setAccounts((prev) => [...prev, newAccount]);
  };

  return (
    <AccountContext.Provider value={{ accounts, isLoading, addAccount }}>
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
