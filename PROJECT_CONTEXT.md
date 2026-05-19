# PROJECT_CONTEXT.md

# Project Context — Yandex Taxi Clone MVP

Проект: **Yandex Taxi Clone MVP**

Это учебное мобильное приложение на:

```txt
React Native
Expo
Expo Router
TypeScript
expo-sqlite
react-native-webview
Yandex Maps JS API
Yandex Geocoder API
```

Цель проекта — не сделать полный production-клон Яндекс Такси, а создать понятный обучающий MVP, который показывает основные идеи taxi-приложения:

```txt
карта
адреса
маршрут
тарифы
цена
заказ
водитель
история заказов
SQLite база
```

---

# Главная идея приложения

Пользователь открывает приложение и может:

```txt
1. Открыть карту
2. Выбрать точку "Откуда"
3. Выбрать точку "Куда"
4. Найти адрес через Yandex Geocoder
5. Выбрать тариф
6. Увидеть расстояние
7. Увидеть цену
8. Нажать "Заказать"
9. Получить случайного активного водителя
10. Сохранить заказ в SQLite
11. Смотреть историю заказов
12. Открыть детали заказа
```

---

# Основные экраны

Приложение должно иметь вкладки:

```txt
Карта
История
Водители
Тарифы
Профиль
Адреса
Маршруты
Настройки
```

---

# Структура проекта

Рекомендуемая структура:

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

components/
  YandexMap.tsx
  OrderPanel.tsx

database/
  db.ts
  migrations.ts
  users.ts
  drivers.ts
  tariffs.ts
  orders.ts
  userAddresses.ts
  favoriteRoutes.ts

utils/
  calculateDistance.ts
  geocodeAddress.ts

types/
  order.ts
```

---

# Основные сущности

## users

Клиенты приложения.

```txt
id
name
phone
```

---

## drivers

Водители.

```txt
id
name
car
plate
rating
is_active
```

В новых заказах можно использовать только активных водителей:

```sql
WHERE is_active = 1
```

---

## tariffs

Тарифы.

```txt
id
code
title
start_price
price_per_km
is_active
```

Цена считается так:

```txt
start_price + distance_km * price_per_km
```

---

## orders

Заказы.

```txt
id
user_id
from_address
to_address
from_lat
from_lon
to_lat
to_lon
tariff_id
tariff_title
distance_km
price
status
driver_id
created_at
```

---

## user_addresses

Сохраненные адреса пользователя.

```txt
Дом
Работа
Школа
```

---

## favorite_routes

Избранные маршруты.

```txt
Дом → Работа
Работа → Дом
Дом → Школа
```

---

# Связи в базе

```txt
users.id
  ↓
orders.user_id

users.id
  ↓
user_addresses.user_id

users.id
  ↓
favorite_routes.user_id

drivers.id
  ↓
orders.driver_id

tariffs.id
  ↓
orders.tariff_id

user_addresses.id
  ↓
favorite_routes.from_address_id

user_addresses.id
  ↓
favorite_routes.to_address_id
```

---

# Карта

Карта должна быть реализована через:

```txt
react-native-webview
Yandex Maps JS API
```

Компонент:

```txt
components/YandexMap.tsx
```

Он должен:

```txt
показывать Yandex Map
принимать center
принимать fromPoint
принимать toPoint
показывать маркеры
возвращать lat/lon при клике
строить маршрут через ymaps.multiRouter.MultiRoute
```

---

# Геокодер

Для поиска адреса использовать Yandex Geocoder API.

Файл:

```txt
utils/geocodeAddress.ts
```

Функция должна принимать:

```txt
apiKey
address
```

и возвращать:

```txt
lat
lon
title
```

Важно: Yandex Geocoder часто возвращает координаты в формате:

```txt
lon lat
```

А в приложении удобно хранить:

```txt
lat lon
```

---

# Статусы заказа

Использовать статусы:

```txt
idle
created
searching
driver_found
driver_coming
trip_started
trip_finished
```

Файл:

```txt
types/order.ts
```

Функции:

```ts
getOrderStatusText(status: string): string
getOrderStatusColor(status: string): string
```

---

# Дизайн

Дизайн должен быть темный, похожий на современное mobile-приложение.

Цвета:

```txt
background: #0f172a
card: #020617
border: #1e293b
accent: #facc15
muted: #94a3b8
green: #22c55e
red: #ef4444
blue: #38bdf8
white: #ffffff
```

---

# Главные правила проекта

```txt
Не писать весь код в одном файле.
Не смешивать SQL и UI.
Все SQL-функции держать в database/.
Карту держать в components/YandexMap.tsx.
Панель заказа держать в components/OrderPanel.tsx.
Утилиты держать в utils/.
Типы держать в types/.
```

---

# Подход к реализации

Работать только по этапам.

Нельзя сразу реализовывать весь проект.

Правильный порядок:

```txt
1. Expo Router Tabs
2. SQLite
3. Settings со статистикой базы
4. Yandex Map
5. Order Flow
6. History
7. Drivers
8. Tariffs
9. Profile
10. Addresses
11. Favorite Routes
12. Settings улучшения
```

---

# Важное

После каждого этапа Claude Code должен:

```txt
показать созданные файлы
показать измененные файлы
остановиться
ждать следующую команду
```

Цель — сделать проект пошагово и без хаоса.
