---
name: release-build
description: Bump the version, run tests and build the Windows installer, Android project and web bundle for Security Movement Log.
disable-model-invocation: true
argument-hint: "[X.Y.Z]"
---

# Release build

Version argument: $ARGUMENTS (e.g. 1.2.0). If missing, ask for it.

1. `npm test` — stop if anything fails.
2. `node tools/bump.js $ARGUMENTS` — updates package.json files, installer.nsi and the service-worker cache name.
3. `npm run build` — regenerates `www/index.html` and `dist/SecurityLog-App.html`.
4. Windows installer:
   - On Windows: `cd desktop && npm install && npm run build` (output in `desktop/dist`).
   - On Linux (no wine): `cd desktop && npm install && npm run build:dir`, then compile `installer.nsi` with the makensis binary from electron-builder's cache (`~/.cache/electron-builder/nsis/nsis-3.0.4.1/linux/makensis`, with `NSISDIR` set).
5. Android APK: `android/build-apk.sh` (needs JDK 17 + Android SDK + ANDROID_HOME) or the `build-installers` GitHub workflow. APKs must be signed with `android/keystore/sms-release.jks` (never commit it).
6. Update README.md if user-visible behaviour changed, then summarise what was built and what was NOT verified (installers are not run on the target OS).
