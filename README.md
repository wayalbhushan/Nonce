# Nonce | Secure TOTP Authenticator

A production-grade, hardened React Native application implementing RFC 6238 Time-Based One-Time Passwords. 

This project was built deliberately as a secure, client-side counterpart to server-side authentication systems (e.g., Go-based TOTP generation and validation). Rather than relying on standard tutorials that unsafely store cryptographic material in plain text, Nonce prioritizes memory safety, hardware-backed encryption, and strict lifecycle management.

## 🛡️ Security Architecture

Nonce is designed around three core defensive paradigms to protect 2FA secrets from device compromise and unauthorized access:

### 1. Split-Storage Cryptography
Many React Native applications mistakenly serialize sensitive data into `AsyncStorage` (unencrypted device disk). Nonce implements a split-storage architecture:
- **Public Metadata:** Account labels and issuers are stored in `AsyncStorage` for rapid UI rendering.
- **Hardware Enclave:** The actual Base32 cryptographic secrets are stored individually in the device's hardware keystore (iOS Keychain / Android Keystore) via `expo-secure-store`. 

### 2. Deferred Decryption & Biometric Lock
Secrets are never loaded into the JavaScript thread upon app launch. Nonce intercepts the navigation layer and requires successful Biometric (Face ID / Touch ID) or Passcode authentication via `expo-local-authentication` *before* querying the secure enclave. If authentication fails, the secrets remain fully encrypted on disk.

### 3. Lifecycle Hardening & Memory Purging
Nonce listens to the OS-level `AppState`. The moment the application is pushed to the background or becomes inactive, the application actively purges the decrypted TOTP secrets from React state/memory and forces a re-authentication lock.

## ✨ Features

- **RFC 6238 Compliant:** Accurate HMAC-SHA1 6-digit TOTP generation with a strict 30-second rotation.
- **Zero-Dependency Cryptography:** Utilizes `otpauth` for robust URI parsing and code generation without relying on Node.js polyfills.
- **Native QR Scanning:** Parses standard `otpauth://` URIs natively using `expo-camera`.
- **Pro Developer UI:** Dark-themed aesthetic featuring `Space Mono` typography and SVG-based animated hardware-token progress rings.
- **Cryptographic Hygiene:** Two-step deletion process ensures secrets are explicitly purged from the hardware enclave, preventing orphaned keys.

## 🛠️ Tech Stack
- **Framework:** React Native / Expo (TypeScript)
- **Navigation:** React Navigation (Native Stack)
- **Security:** `expo-secure-store`, `expo-local-authentication`
- **Crypto:** `otpauth`

## 🚀 Running Locally

Because this application relies heavily on native device features (Camera, Keychain, Biometrics), it is best run on a physical device using Expo Go.

```bash
# Install dependencies
npm install

# Start the Expo bundler
npx expo start
```
