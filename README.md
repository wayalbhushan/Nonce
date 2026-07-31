# Nonce | Secure Hardware-Backed TOTP Authenticator

A production-grade, hardened React Native application implementing RFC 6238 Time-Based One-Time Passwords. 

Designed with an offensive security mindset, this project was built deliberately as a secure, client-side counterpart to server-side authentication systems (e.g., Go-based TOTP generation and validation). Rather than relying on standard tutorials that unsafely store cryptographic material in plain text, Nonce prioritizes memory safety, hardware-backed encryption, and strict lifecycle management.

## 🛡️ Security Architecture & Threat Model

Nonce is designed around three core defensive paradigms to protect 2FA secrets from device compromise, memory extraction, and unauthorized physical access.

### 1. Split-Storage Cryptography
Many React Native applications mistakenly serialize sensitive data into `AsyncStorage` (unencrypted device disk). If a device is rooted or physically compromised, those secrets are trivially extracted. Nonce implements a split-storage architecture.

```mermaid
graph TD
    A[Add New Account] -->|Generate ID| B{Split Storage Router}
    B -->|Non-Sensitive Metadata \n ID, Issuer, Label| C[(AsyncStorage)]
    B -->|Cryptographic Key \n Base32 Secret| D[(Hardware Enclave \n iOS Keychain / Android Keystore)]
    C -.->|Loads on Boot| E[React Context]
    D -.->|Loads ONLY after Biometrics| E
    E --> F[UI Render & TOTP Math]
```
