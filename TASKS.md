# TASKS.md

# Implementation Plan — Yandex Taxi Clone MVP

Работать строго по этапам.

Не делать весь проект сразу.

После каждого этапа остановиться и показать список созданных/измененных файлов.

---

# Stage 0 — Подготовка проекта

## Цель

Создать новый Expo Router проект и установить зависимости.

## Команды

```bash
npx create-expo-app@latest yandex-taxi-clone
cd yandex-taxi-clone
npx expo install expo-sqlite react-native-webview @expo/vector-icons
```

## Файлы контекста

Создать в корне проекта:

```txt
PROMPT.md
PROJECT_CONTEXT.md
SKILLS.md
DATABASE.md
TASKS.md
```

---

# Stage 1 — Base Expo Router Tabs

## Цель

Создать базовую структуру экранов и нижние вкладки.

## Создать структуру

```txt
app/
  _layout.tsx

  (tabs)/
    _layout.tsx
    index.tsx
    history.tsx
    drivers.tsx
    tariffs.tsx
    profile.tsx
    addresses.tsx
    routes.tsx
    settings.tsx

  order/
    [id].tsx
```

## Требования

```txt
- пока без SQLite
- пока без карты
- простые экраны-заглушки
- dark style
- нижние Tabs
```

## Проверка

```bash
npx expo start -c
```

Проверить, что все вкладки открываются.

---

# Stage 2 — SQLite Database

## Цель

Добавить SQLite и базовые таблицы.

## Создать папку

```txt
database/
```

## Создать файлы

```txt
database/db.ts
database/users.ts
database/drivers.ts
database/tariffs.ts
database/orders.ts
```

## Таблицы

```txt
users
drivers
tariffs
orders
schema_migrations
```

## Seed данные

### users

```txt
Нурлан
+7 777 111 22 33
```

### drivers

```txt
Айдос — Toyota Camry — 777 ABC 02 — 4.9
Нурлан — Hyundai Sonata — 505 KZ 02 — 4.8
Арман — Kia Rio — 123 QAZ 02 — 4.7
```

### tariffs

```txt
economy — Эконом — 500 — 120
comfort — Комфорт — 800 — 170
business — Бизнес — 1200 — 250
```

## Инициализация

В `app/_layout.tsx` вызвать:

```txt
initDatabase()
```

---

# Stage 3 — Settings SQLite Test

## Цель

Проверить, что SQLite работает.

## Обновить экран

```txt
app/(tabs)/settings.tsx
```

## Добавить

```txt
- количество users
- количество drivers
- количество tariffs
- количество orders
- кнопка Очистить заказы
- кнопка Сбросить тестовые данные
```

## Проверка

В приложении открыть вкладку Настройки и увидеть статистику.

---

# Stage 4 — Yandex Map

## Цель

Добавить Yandex Map через WebView.

## Создать

```txt
components/YandexMap.tsx
```

## Умеет

```txt
- показать Yandex Map
- принять apiKey
- принять center
- принять fromPoint
- принять toPoint
- по клику вернуть lat/lon
- показать маркер Откуда
- показать маркер Куда
- построить маршрут через ymaps.multiRouter.MultiRoute
```

## Пока не делать

```txt
- заказ
- история
- SQLite orders
```

---

# Stage 5 — Taxi Order Screen

## Цель

Сделать основной экран заказа.

## Обновить

```txt
app/(tabs)/index.tsx
```

## Создать

```txt
components/OrderPanel.tsx
utils/calculateDistance.ts
utils/geocodeAddress.ts
types/order.ts
```

## Функционал

```txt
- поле Откуда
- поле Куда
- кнопка Найти для Откуда
- кнопка Найти для Куда
- Yandex Geocoder
- выбор точки кликом по карте
- активные тарифы из SQLite
- расчет расстояния
- расчет цены
- кнопка Заказать
```

## Пока заказ

Можно сохранить заказ со статусом:

```txt
created
```

---

# Stage 6 — Order Status Flow

## Цель

Добавить смену статусов заказа.

## Статусы

```txt
created
searching
driver_found
driver_coming
trip_started
trip_finished
```

## Добавить

```txt
- getOrderStatusText()
- getOrderStatusColor()
- updateOrderStatus()
- назначение случайного активного водителя
- setTimeout для имитации поездки
```

## Логика

```txt
Заказать
↓
created
↓
searching
↓
driver_found
↓
driver_coming
↓
trip_started
↓
trip_finished
```

Каждый статус сохранять в SQLite.

---

# Stage 7 — Order History

## Цель

Показать историю заказов.

## Обновить

```txt
app/(tabs)/history.tsx
```

## Сделать

```txt
- список заказов из SQLite
- показать клиента
- показать водителя
- показать тариф
- показать цену
- показать статус
- показать дату
- переход на /order/[id]
```

---

# Stage 8 — Order Detail Screen

## Цель

Сделать экран деталей заказа.

## Обновить

```txt
app/order/[id].tsx
```

## Показать

```txt
ID заказа
клиент
телефон
откуда
куда
координаты
тариф
расстояние
цена
водитель
машина
номер
рейтинг
статус
дата
```

---

# Stage 9 — Drivers Management

## Цель

Сделать управление водителями.

## Обновить

```txt
app/(tabs)/drivers.tsx
database/drivers.ts
```

## Функционал

```txt
- список водителей
- добавить водителя
- редактировать водителя
- включить водителя
- отключить водителя
- поиск по имени, машине, номеру
```

## Важно

Не удалять водителя физически.

Использовать:

```txt
is_active = 0
```

---

# Stage 10 — Tariffs Management

## Цель

Сделать управление тарифами.

## Обновить

```txt
app/(tabs)/tariffs.tsx
database/tariffs.ts
```

## Функционал

```txt
- список тарифов
- добавить тариф
- редактировать тариф
- включить тариф
- отключить тариф
```

## Важно

На карте использовать только активные тарифы:

```sql
WHERE is_active = 1
```

---

# Stage 11 — Profile

## Цель

Добавить профиль клиента.

## Обновить

```txt
app/(tabs)/profile.tsx
database/users.ts
database/orders.ts
```

## Функционал

```txt
- показать текущего пользователя
- изменить имя
- изменить телефон
- заказы сохранять с user_id
```

---

# Stage 12 — User Addresses

## Цель

Добавить сохраненные адреса пользователя.

## Создать

```txt
database/userAddresses.ts
```

## Обновить

```txt
app/(tabs)/addresses.tsx
app/(tabs)/index.tsx
components/OrderPanel.tsx
```

## Функционал

```txt
- добавить адрес
- title: Дом, Работа, Школа
- address: текстовый адрес
- geocode через Yandex
- сохранить lat/lon
- удалить адрес
- использовать адрес на карте как Откуда
- использовать адрес на карте как Куда
```

---

# Stage 13 — Favorite Routes

## Цель

Добавить избранные маршруты.

## Создать

```txt
database/favoriteRoutes.ts
```

## Обновить

```txt
app/(tabs)/routes.tsx
app/(tabs)/index.tsx
components/OrderPanel.tsx
```

## Функционал

```txt
- создать маршрут из двух сохраненных адресов
- список маршрутов
- удалить маршрут
- использовать маршрут на карте
```

Пример:

```txt
Дом → Работа
```

---

# Stage 14 — Settings Final

## Цель

Доработать настройки.

## Обновить

```txt
app/(tabs)/settings.tsx
database/db.ts
```

## Добавить статистику

```txt
users
drivers
tariffs
orders
user_addresses
favorite_routes
```

## Добавить действия

```txt
Очистить историю заказов
Сбросить базу SQLite
Показать версию приложения
```

---

# Stage 15 — Final Cleanup

## Цель

Проверить проект.

## Проверить

```txt
- нет TypeScript ошибок
- все вкладки открываются
- база создается
- карта открывается
- заказ создается
- история работает
- детали открываются
- водитель назначается
- тариф считается
```

## Команды

```bash
npx expo start -c
npx tsc --noEmit
```

---

# Главное правило

Не переходить к следующему stage, пока предыдущий не работает.

Лучше маленький рабочий шаг, чем большой сломанный проект.