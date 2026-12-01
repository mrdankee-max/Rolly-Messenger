# Rolly Messenger

Rolly — экспериментальный мессенджер с интерфейсом для Android и web-клиентом на Next.js.

## Текущий режим

- Приложение открывается сразу в список чатов: экран входа и регистрация отключены.
- Telegram API и серверы Telegram не используются.
- Пока это локальный прототип: чаты, сообщения и тема сохраняются на устройстве через localStorage.
- Серверной синхронизации, доставки сообщений между устройствами, звонков и реальных вложений пока нет.

## Основа интерфейса

Ориентир по UX Android-клиента — [официальный исходный код Telegram for Android](https://github.com/TelegramMessenger/Telegram-Android). Его лицензия — GNU GPL version 2. Rolly сохраняет собственное название и брендинг; это не официальный клиент Telegram и не подключается к Telegram.

## Лицензия

Rolly распространяется на условиях GNU General Public License, version 2. Полный текст находится в файле [LICENSE](./LICENSE). При дальнейшей интеграции исходного кода Telegram необходимо сохранять исходные уведомления об авторских правах и отмечать изменения в заимствованных файлах.

## Сборка APK через GitHub Actions

1. Откройте вкладку **Actions**.
2. Выберите **Build Android APK** → **Run workflow**.
3. Дождитесь завершения job.
4. В завершённом запуске скачайте artifact **rolly-debug-apk**.

Сборка запускается при push в `main` и вручную через workflow_dispatch.

## Локальная разработка

Требуются Node.js 20, JDK 17 и Android SDK. Выполните `npm install`, затем `npm run build`, после чего из `mobile/` выполните `npx cap add android` (один раз), `npx cap sync android` и `cd android && ./gradlew assembleDebug`.
