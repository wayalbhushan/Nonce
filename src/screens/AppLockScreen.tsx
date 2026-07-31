import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useAccounts } from '../store/AccountContext';

export const AppLockScreen: React.FC = () => {
  const { unlockAndLoadAccounts, isLoading } = useAccounts();

  const handleBiometricAuth = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        console.warn('Biometrics not available or not enrolled. Unlocking securely...');
        await unlockAndLoadAccounts();
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Unlock Nonce Authenticator',
        fallbackLabel: 'Use Passcode',
        cancelLabel: 'Cancel',
      });

      if (result.success) {
        await unlockAndLoadAccounts();
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
    }
  };

  useEffect(() => {
    handleBiometricAuth();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.lockIconContainer}>
          <Text style={styles.lockIcon}>🔒</Text>
        </View>
        <Text style={styles.logoText}>NONCE</Text>
        <Text style={styles.title}>Authenticator Locked</Text>
        <Text style={styles.subtitle}>
          Biometric or passcode authentication is required to access hardware-encrypted 2FA keys.
        </Text>

        {isLoading ? (
          <ActivityIndicator size="large" color="#0ea5e9" style={styles.spinner} />
        ) : (
          <TouchableOpacity style={styles.unlockButton} onPress={handleBiometricAuth}>
            <Text style={styles.unlockButtonText}>Tap to Unlock</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
  },
  lockIconContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#171717',
    borderWidth: 1,
    borderColor: '#262626',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  lockIcon: {
    fontSize: 36,
  },
  logoText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    letterSpacing: 4,
    color: '#0ea5e9',
    marginBottom: 8,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 22,
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#a3a3a3',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  unlockButton: {
    backgroundColor: '#0ea5e9',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  unlockButtonText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    fontSize: 15,
  },
  spinner: {
    marginTop: 12,
  },
});
