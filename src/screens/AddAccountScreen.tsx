import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AddAccountScreenNavigationProp } from '../types/navigation';
import { useAccounts } from '../store/AccountContext';
import { generateTOTP } from '../utils/totp';

export const AddAccountScreen: React.FC = () => {
  const navigation = useNavigation<AddAccountScreenNavigationProp>();
  const { addAccount } = useAccounts();

  const [issuer, setIssuer] = useState('');
  const [label, setLabel] = useState('');
  const [secret, setSecret] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = async () => {
    if (isSubmitting) return;

    const trimmedIssuer = issuer.trim();
    const trimmedLabel = label.trim();
    const trimmedSecret = secret.trim();

    if (!trimmedIssuer || !trimmedLabel || !trimmedSecret) {
      Alert.alert('Missing Fields', 'Please fill in all fields (Issuer, Label, and Secret).');
      return;
    }

    const totpResult = generateTOTP(trimmedSecret);
    if (!totpResult) {
      Alert.alert(
        'Invalid Secret',
        'The secret key provided is invalid. Please ensure it is a valid Base32 string.'
      );
      return;
    }

    try {
      setIsSubmitting(true);
      await addAccount({
        issuer: trimmedIssuer,
        label: trimmedLabel,
        secret: trimmedSecret,
      });

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save account securely. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.headerTitle}>Add New Account</Text>

          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => navigation.navigate('ScanQR')}
          >
            <Text style={styles.scanButtonText}>Scan QR Code</Text>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR ENTER MANUALLY</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Issuer / Service Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. GitHub, Google"
              placeholderTextColor="#525252"
              value={issuer}
              onChangeText={setIssuer}
              autoCapitalize="words"
              autoCorrect={false}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Account Label / Email</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. user@example.com"
              placeholderTextColor="#525252"
              value={label}
              onChangeText={setLabel}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Secret Key (Base32)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. JBSWY3DPEHPK3PXP"
              placeholderTextColor="#525252"
              value={secret}
              onChangeText={setSecret}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, isSubmitting && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={isSubmitting}
          >
            <Text style={styles.saveButtonText}>
              {isSubmitting ? 'Saving...' : 'Save Account'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  headerTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 22,
    color: '#ffffff',
    marginBottom: 20,
  },
  scanButton: {
    backgroundColor: '#10b981',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  scanButtonText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    fontSize: 15,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#262626',
  },
  dividerText: {
    marginHorizontal: 12,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: '#737373',
    letterSpacing: 1,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: '#d4d4d4',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#171717',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#262626',
  },
  saveButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#ffffff',
    fontSize: 15,
  },
});
