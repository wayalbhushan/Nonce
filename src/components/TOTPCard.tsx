import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Account } from '../store/AccountContext';
import { generateTOTP, TOTPData } from '../utils/totp';

interface TOTPCardProps {
  account: Account;
}

export const TOTPCard: React.FC<TOTPCardProps> = ({ account }) => {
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

  const formattedCode = totpData
    ? `${totpData.code.slice(0, 3)} ${totpData.code.slice(3)}`
    : '--- ---';

  const remainingSeconds = totpData?.remainingSeconds ?? 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.issuer}>{account.issuer}</Text>
        <Text style={styles.label}>{account.label}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.code}>{formattedCode}</Text>
        <View style={styles.timerBadge}>
          <Text style={styles.timerText}>{remainingSeconds}s</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  header: {
    marginBottom: 12,
  },
  issuer: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  label: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  code: {
    fontSize: 32,
    fontWeight: '700',
    color: '#007AFF',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
  },
  timerBadge: {
    backgroundColor: '#F2F2F7',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3A3A3C',
    fontVariant: ['tabular-nums'],
  },
});
