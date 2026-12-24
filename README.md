## Ссылка
https://crowdfunding-web-psi.vercel.app/

(Для корректной работы запросов к DummyJSON может потребоваться VPN)

## Запуск проекта

1. Установить зависимости:

   ```bash
   npm ci
   ```

2. Создать файл `.env` в корне проекта и указать ключ Яндекс Карт:

   ```env
   YANDEX_MAPS_API_KEY=your_api_key
   ```

3. Запустить приложение:

   ```bash
   npm run dev
   ```

Приложение доступно по адресу http://localhost:3000.

## Сборка и проверки

```bash
npm run build        # Production-сборка в dist/
npm run check        # ESLint, TypeScript и сборка
npm run format:check # Проверка форматирования
```
