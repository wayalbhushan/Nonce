import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Account, useAccounts } from '../store/AccountContext';
import { generateTOTP, TOTPData } from '../utils/totp';
import { CountdownBar } from './CountdownBar';

interface TOTPCardProps {
  account: Account;
}

export const TOTPCard: React.FC<TOTPCardProps> = ({ account }) => {
  const { removeAccount } = useAccounts();
  const [totpData, setTotpData] = useState<TOTPData | null>(() =>
    generateTOTP(account.secret)
  );

  useEffect(() => {
    setTotpData(generateTOTP(account.secret));

    const interval = setInterval(() => {
      setTotpData(generateTOTP(account.secret));
    }, 1000);

    return () => clearInterval(interval);
  }, [account.secret]);

  const handleDelete = () => {
    Alert.alert(
      'Remove Account',
      'Are you sure you want to remove this account? You will not be able to generate 2FA codes for it anymore.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeAccount(account.id),
        },
      ]
    );
  };

  const formattedCode = totpData
    ? `${totpData.code.slice(0, 3)} ${totpData.code.slice(3)}`
    : '--- ---';

  const remainingSeconds = totpData?.remainingSeconds ?? 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerTitleGroup}>
          <Text style={styles.issuer}>{account.issuer}</Text>
          <Text style={styles.label}>{account.label}</Text>
        </View>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <Text style={styles.code}>{formattedCode}</Text>
      </View>

      <CountdownBar remainingSeconds={remainingSeconds} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerTitleGroup: {
    flex: 1,
    paddingRight: 12,
  },
  issuer: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  label: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  deleteButton: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#FF3B3015',
  },
  deleteButtonText: {
    color: '#FF3B30',
    fontSize: 13,
    fontWeight: '600',
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  code: {
    fontSize: 34,
    fontWeight: '700',
    color: '#007AFF',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
  },
});
