@echo off
setlocal
cd /d "%~dp0fracsmart"
where npm >nul 2>&1 || goto fail
if not defined ANDROID_HOME if exist "%LOCALAPPDATA%\Android\Sdk" set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
if not defined ANDROID_HOME goto fail
set /p "VITE_AI_API_URL=Masukkan URL HTTPS backend FracSmart (tanpa /api/ai): "
if /i not "%VITE_AI_API_URL:~0,8%"=="https://" goto fail
call npm ci || goto fail
call npm run build:android || goto fail
if not exist android\gradlew.bat (
  call npx cap add android || goto fail
)
call npx cap sync android || goto fail
cd android
call gradlew.bat assembleDebug || goto fail
copy /Y app\build\outputs\apk\debug\app-debug.apk "%~dp0FracSmart.apk" || goto fail
echo APK berhasil dibuat: %~dp0FracSmart.apk
pause
exit /b 0
:fail
echo Build gagal. Periksa Node.js, JDK, Android SDK, URL backend dan pesan error di atas.
pause
exit /b 1
