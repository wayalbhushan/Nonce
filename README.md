# Nonce | Secure TOTP Authenticator

A secure, client-side React Native application implementing RFC 6238 Time-Based One-Time Passwords (TOTP).

Built as a dedicated 2FA client to complement server-side authentication systems, Nonce focuses on hardware-backed secret storage, application-level biometric protection, and automatic state purging during background transitions.

## 🛡️ Security Model & Architecture

Nonce separates key storage and application lifecycle management into distinct security layers to protect TOTP secrets against unauthorized physical and local access:

### 1. Hardware Key Isolation
- **Non-Sensitive Metadata:** Account labels and service names (issuers) are stored in `AsyncStorage` for quick list rendering.
- **Base32 Secrets:** Cryptographic secrets are stored exclusively in the device's hardware keystore (iOS Keychain / Android Keystore) via `expo-secure-store`. Secrets are never serialized to `AsyncStorage` or written in plain text to unencrypted disk.

### 2. Deferred Secret Retrieval & Biometric Lock
Secrets are not loaded into JavaScript state on app boot. Upon launch, Nonce presents `AppLockScreen` requiring Biometric (Face ID / Touch ID / Fingerprint) or Passcode authentication via `expo-local-authentication`. Only after authentication succeeds does the application query `SecureStore` to retrieve the keys into memory.

### 3. Automatic Heap State Purging on Backgrounding
Nonce subscribes to OS-level `AppState` events. When the app transitions to the background or inactive state, Nonce immediately purges decrypted TOTP secrets from React state (`accounts = []`) and resets the lock state (`isUnlocked = false`), requiring fresh authentication when re-opened.

### 4. Hardware Key Purging on Deletion
When an account is deleted, Nonce executes a two-step purge: it explicitly deletes the secret key from `SecureStore` via `deleteItemAsync` before removing the metadata entry from `AsyncStorage`, preventing orphaned keys from remaining in the hardware enclave.

```mermaid
graph TD
    A[Add New Account] -->|Assign Unique ID| B[Storage Router]
    B -->|Metadata: ID, Issuer, Label| C[(AsyncStorage)]
    B -->|Secret: Base32 Key| D[(Hardware Keystore \n iOS Keychain / Android Keystore)]
    
    E[App Launch] --> F{Biometric / Passcode Lock}
    F -->|Success| G[Query SecureStore & Load Secrets]
    G --> H[React State & TOTP Generation]
    
    I[App Pushed to Background] -->|AppState Listener| J[Purge Heap State & Relock App]
```

## ✨ Features

- **RFC 6238 Compliant:** Standard HMAC-SHA1 6-digit TOTP generation with a 30-second rotation period.
- **Dynamic Time Synchronization:** Computes remaining rotation seconds directly from `Date.now()` on every tick for accurate countdown snapping across OS sleep/wake cycles.
- **Native QR Code Scanning:** Scans and parses `otpauth://` URIs natively using `expo-camera` and `otpauth`.
- **Developer Dark UI:** Minimalist dark design system with custom `Space Mono` typography and circular SVG progress indicators (`react-native-svg`).

## 🛠️ Tech Stack

- **Framework:** React Native / Expo (TypeScript)
- **Navigation:** React Navigation (Native Stack)
- **Storage & Security:** `expo-secure-store`, `expo-local-authentication`, `@react-native-async-storage/async-storage`
- **Crypto & QR:** `otpauth`, `expo-camera`

## 🚀 Running Locally

Because this application relies on native device features (Camera, Keychain, Biometrics), run it on a physical device using Expo Go or a native development build:

```bash
# Install dependencies
npm install

# Start the Expo development server
npx expo start
```
