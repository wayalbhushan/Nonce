import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import * as OTPAuth from 'otpauth';
import { useNavigation } from '@react-navigation/native';
import { ScanQRScreenNavigationProp } from '../types/navigation';
import { useAccounts } from '../store/AccountContext';

export const ScanQRScreen: React.FC = () => {
  const navigation = useNavigation<ScanQRScreenNavigationProp>();
  const { addAccount } = useAccounts();
  const [permission, requestPermission] = useCameraPermissions();
  const [isScanned, setIsScanned] = useState(false);

  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionTitle}>Camera Access Required</Text>
        <Text style={styles.permissionText}>
          Nonce requires camera access to scan 2FA QR codes from your services.
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarcodeScanned = async (result: BarcodeScanningResult) => {
    if (isScanned) return;
    setIsScanned(true);

    try {
      const parsed = OTPAuth.URI.parse(result.data);
      if (!(parsed instanceof OTPAuth.TOTP)) {
        throw new Error('Scanned URI is not a valid TOTP authenticator key.');
      }

      const issuer = parsed.issuer ? parsed.issuer.trim() : 'Unknown';
      const label = parsed.label ? parsed.label.trim() : 'Account';
      const secret = parsed.secret.base32;

      if (!secret) {
        throw new Error('No secret key found in TOTP URI.');
      }

      await addAccount({
        issuer,
        label,
        secret,
      });

      navigation.navigate('AccountsList');
    } catch (error) {
      Alert.alert(
        'Invalid QR Code',
        'The scanned QR code is not a valid 2FA TOTP secret. Please scan a valid authenticator QR code.',
        [{ text: 'OK', onPress: () => setIsScanned(false) }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={handleBarcodeScanned}
      />
      <View style={styles.overlay}>
        <View style={styles.scanTarget} />
        <Text style={styles.hintText}>Point camera at a 2FA QR Code</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5F5F7',
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 12,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 15,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  scanTarget: {
    width: 240,
    height: 240,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 24,
    backgroundColor: 'transparent',
  },
  hintText: {
    marginTop: 24,
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
});
