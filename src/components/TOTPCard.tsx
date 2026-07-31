import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Account, useAccounts } from '../store/AccountContext';
import { generateTOTP, TOTPData } from '../utils/totp';
import { CircularTimer } from './CircularTimer';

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
      <View style={styles.leftContent}>
        <Text style={styles.issuer}>{account.issuer}</Text>
        <Text style={styles.label}>{account.label}</Text>
        <Text style={styles.code}>{formattedCode}</Text>
      </View>
      <View style={styles.rightContent}>
        <CircularTimer remainingSeconds={remainingSeconds} />
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.deleteIcon}>×</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#171717',
    borderColor: '#262626',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftContent: {
    flex: 1,
    paddingRight: 12,
  },
  issuer: {
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    fontSize: 16,
  },
  label: {
    fontFamily: 'Inter_400Regular',
    color: '#a3a3a3',
    fontSize: 14,
    marginTop: 2,
  },
  code: {
    fontFamily: 'SpaceMono_400Regular',
    color: '#34d399',
    fontSize: 32,
    letterSpacing: 4,
    marginTop: 12,
  },
  rightContent: {
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 90,
  },
  deleteButton: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 22,
    color: '#525252',
    fontWeight: '400',
  },
});
