@echo off
rem Builds a signed, installable APK: android\SecurityLog-<version>.apk
rem Requirements: Node.js 18+, JDK 17, Android SDK (ANDROID_HOME set; platform 34 + build-tools 34).
cd /d "%~dp0"
if "%ANDROID_HOME%"=="" (echo Set ANDROID_HOME to your Android SDK folder first. & exit /b 1)
set SDKDIR=%ANDROID_HOME:\=/%
echo sdk.dir=%SDKDIR%> android\local.properties
pushd .. & call node tools\build.js & popd
call npm install --no-audit --no-fund || exit /b 1
call npm run apk || exit /b 1
for /f %%V in ('node -p "require('./package.json').version"') do set VER=%%V
for %%F in (android\app\build\outputs\apk\release\*.apk) do copy /Y "%%F" "SecurityLog-%VER%.apk"
echo Done: %cd%\SecurityLog-%VER%.apk
