#!/usr/bin/env bash
# Builds a signed, installable APK: android/SecurityLog-1.2.0.apk
# Requirements: Node.js 18+, JDK 17, Android SDK (ANDROID_HOME set, platform 34 + build-tools 34 installed).
set -euo pipefail
cd "$(dirname "$0")"
[ -n "${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}" ] || { echo "Set ANDROID_HOME to your Android SDK folder (install Android Studio to get it)."; exit 1; }
echo "sdk.dir=${ANDROID_HOME:-$ANDROID_SDK_ROOT}" > android/local.properties
(cd .. && node tools/build.js)
npm install --no-audit --no-fund
npm run apk
APK=$(ls android/app/build/outputs/apk/release/*.apk | head -1)
VER=$(node -p "require('./package.json').version")
cp "$APK" "SecurityLog-$VER.apk"
echo "Done: $(pwd)/SecurityLog-$VER.apk"
