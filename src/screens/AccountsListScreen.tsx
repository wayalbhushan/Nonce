import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AccountsListScreenNavigationProp } from '../types/navigation';
import { generateTOTP, TOTPData } from '../utils/totp';

const TEST_SECRET = 'JBSWY3DPEHPK3PXP';

export const AccountsListScreen: React.FC = () => {
  const navigation = useNavigation<AccountsListScreenNavigationProp>();
  const [totpData, setTotpData] = useState<TOTPData | null>(() => generateTOTP(TEST_SECRET));

  useEffect(() => {
    // Immediate update on mount
    setTotpData(generateTOTP(TEST_SECRET));

    const interval = setInterval(() => {
      setTotpData(generateTOTP(TEST_SECRET));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format 6-digit code into "XXX XXX" for readability
  const formattedCode = totpData
    ? `${totpData.code.slice(0, 3)} ${totpData.code.slice(3)}`
    : '--- ---';

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>No Accounts Yet. Secure Keystore Ready.</Text>

      {/* TOTP Test Display */}
      <View style={styles.totpContainer}>
        <Text style={styles.totpLabel}>TEST TOTP CODE</Text>
        <Text style={styles.totpCode}>{formattedCode}</Text>
        <Text style={styles.totpCountdown}>
          Expires in <Text style={styles.countdownHighlight}>{totpData?.remainingSeconds ?? 0}s</Text>
        </Text>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddAccount')}
      >
        <Text style={styles.addButtonText}>Add Account</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F7',
    padding: 24,
  },
  headerText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 32,
  },
  totpContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 24,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
    width: '100%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  totpLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8E8E93',
    letterSpacing: 1,
    marginBottom: 8,
  },
  totpCode: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1C1C1E',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
    marginBottom: 8,
  },
  totpCountdown: {
    fontSize: 14,
    color: '#3A3A3C',
    fontWeight: '500',
  },
  countdownHighlight: {
    fontWeight: '700',
    color: '#007AFF',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
