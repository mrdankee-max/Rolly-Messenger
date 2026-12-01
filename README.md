# Rolly Messenger

Rolly — собственный мессенджер с web-клиентом на Next.js и Android-оболочкой Capacitor 6.

## Сборка APK через GitHub Actions
1. Откройте вкладку **Actions**.
2. Выберите **Build Android APK** → **Run workflow**.
3. Дождитесь завершения job.
4. В завершённом запуске скачайте artifact **rolly-debug-apk**.

Сборка запускается при push в `main` и вручную через workflow_dispatch.

## Локальная разработка
Требуются Node.js 20, JDK 17 и Android SDK. Выполните `npm install`, затем `npm run build`, после чего из `mobile/` выполните `npx cap add android` (один раз), `npx cap sync android` и `cd android && ./gradlew assembleDebug`.

## Важно
Сейчас в репозитории размещён минимальный web-shell для проверки CI/APK-пайплайна. Это ещё не полный MVP мессенджера и не содержит production backend. Backend, авторизацию, realtime, чаты и вложения нужно добавить до публичного запуска.
