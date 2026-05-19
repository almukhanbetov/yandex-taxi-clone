# DATABASE.md

# SQLite Database Schema

Проект: Yandex Taxi Clone MVP  
Технология: Expo SQLite

База данных нужна для хранения:

- пользователей
- водителей
- тарифов
- заказов
- сохраненных адресов
- избранных маршрутов
- миграций

---

# 1. users

Пользователи / клиенты приложения.

```sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL
);
```

Пример данных:

```txt
id: 1
name: Нурлан
phone: +7 777 111 22 33
```

---

# 2. drivers

Водители такси.

```sql
CREATE TABLE IF NOT EXISTS drivers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  car TEXT NOT NULL,
  plate TEXT NOT NULL,
  rating REAL NOT NULL,
  is_active INTEGER DEFAULT 1
);
```

Поля:

```txt
id          — ID водителя
name        — имя водителя
car         — машина
plate       — номер машины
rating      — рейтинг
is_active   — активен или отключен
```

Пример данных:

```txt
Айдос
Toyota Camry
777 ABC 02
4.9
is_active = 1
```

---

# 3. tariffs

Тарифы поездки.

```sql
CREATE TABLE IF NOT EXISTS tariffs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  start_price INTEGER NOT NULL,
  price_per_km INTEGER NOT NULL,
  is_active INTEGER DEFAULT 1
);
```

Поля:

```txt
code          — технический код тарифа
title         — название тарифа
start_price   — цена посадки
price_per_km  — цена за километр
is_active     — активен или отключен
```

Пример данных:

```txt
code: economy
title: Эконом
start_price: 500
price_per_km: 120
```

---

# 4. orders

Заказы такси.

```sql
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  user_id INTEGER,

  from_address TEXT,
  to_address TEXT,

  from_lat REAL,
  from_lon REAL,

  to_lat REAL,
  to_lon REAL,

  tariff_id INTEGER,
  tariff_title TEXT,

  distance_km REAL,
  price INTEGER,

  status TEXT,

  driver_id INTEGER,

  created_at TEXT,

  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (driver_id) REFERENCES drivers(id),
  FOREIGN KEY (tariff_id) REFERENCES tariffs(id)
);
```

Поля:

```txt
user_id        — кто заказал
from_address   — адрес откуда
to_address     — адрес куда
from_lat       — широта точки откуда
from_lon       — долгота точки откуда
to_lat         — широта точки куда
to_lon         — долгота точки куда
tariff_id      — выбранный тариф
tariff_title   — название тарифа на момент заказа
distance_km    — расстояние
price          — цена
status         — статус заказа
driver_id      — назначенный водитель
created_at     — дата создания
```

Статусы заказа:

```txt
created
searching
driver_found
driver_coming
trip_started
trip_finished
```

---

# 5. user_addresses

Сохраненные адреса пользователя.

Например:

```txt
Дом
Работа
Школа
```

```sql
CREATE TABLE IF NOT EXISTS user_addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  address TEXT NOT NULL,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  created_at TEXT,

  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

Поля:

```txt
user_id     — владелец адреса
title       — название: Дом, Работа
address     — текстовый адрес
lat         — широта
lon         — долгота
created_at  — дата создания
```

---

# 6. favorite_routes

Избранные маршруты пользователя.

Например:

```txt
Дом → Работа
Работа → Дом
Дом → Школа
```

```sql
CREATE TABLE IF NOT EXISTS favorite_routes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  from_address_id INTEGER NOT NULL,
  to_address_id INTEGER NOT NULL,
  created_at TEXT,

  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (from_address_id) REFERENCES user_addresses(id),
  FOREIGN KEY (to_address_id) REFERENCES user_addresses(id)
);
```

Поля:

```txt
user_id           — пользователь
title             — название маршрута
from_address_id   — сохраненный адрес откуда
to_address_id     — сохраненный адрес куда
created_at        — дата создания
```

---

# 7. schema_migrations

Таблица для миграций.

Нужна, чтобы не удалять приложение каждый раз при изменении структуры базы.

```sql
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  executed_at TEXT NOT NULL
);
```

Поля:

```txt
version      — номер миграции
name         — название миграции
executed_at  — когда выполнена
```

---

# Связи между таблицами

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

# Основная архитектура базы

```txt
users
  ├── orders
  ├── user_addresses
  └── favorite_routes

drivers
  └── orders

tariffs
  └── orders

user_addresses
  └── favorite_routes
```

---

# Seed данные

При первом запуске приложения нужно создать тестовые данные.

## users

```sql
INSERT INTO users (name, phone)
VALUES ('Нурлан', '+7 777 111 22 33');
```

## drivers

```sql
INSERT INTO drivers (name, car, plate, rating, is_active)
VALUES ('Айдос', 'Toyota Camry', '777 ABC 02', 4.9, 1);

INSERT INTO drivers (name, car, plate, rating, is_active)
VALUES ('Нурлан', 'Hyundai Sonata', '505 KZ 02', 4.8, 1);

INSERT INTO drivers (name, car, plate, rating, is_active)
VALUES ('Арман', 'Kia Rio', '123 QAZ 02', 4.7, 1);
```

## tariffs

```sql
INSERT INTO tariffs (code, title, start_price, price_per_km, is_active)
VALUES ('economy', 'Эконом', 500, 120, 1);

INSERT INTO tariffs (code, title, start_price, price_per_km, is_active)
VALUES ('comfort', 'Комфорт', 800, 170, 1);

INSERT INTO tariffs (code, title, start_price, price_per_km, is_active)
VALUES ('business', 'Бизнес', 1200, 250, 1);
```

---

# Пример создания заказа

```sql
INSERT INTO orders (
  user_id,
  from_address,
  to_address,
  from_lat,
  from_lon,
  to_lat,
  to_lon,
  tariff_id,
  tariff_title,
  distance_km,
  price,
  status,
  driver_id,
  created_at
)
VALUES (
  1,
  'Абая 10, Алматы',
  'Mega Center, Алматы',
  43.238949,
  76.889709,
  43.202000,
  76.892000,
  1,
  'Эконом',
  5.4,
  1148,
  'created',
  1,
  datetime('now')
);
```

---

# Пример получения заказов с водителем и клиентом

```sql
SELECT 
  orders.*,

  users.name as user_name,
  users.phone as user_phone,

  drivers.name as driver_name,
  drivers.car as driver_car,
  drivers.plate as driver_plate,
  drivers.rating as driver_rating

FROM orders
LEFT JOIN users ON users.id = orders.user_id
LEFT JOIN drivers ON drivers.id = orders.driver_id
ORDER BY orders.id DESC;
```

---

# Пример получения активных водителей

```sql
SELECT * FROM drivers
WHERE is_active = 1
ORDER BY id DESC;
```

---

# Пример получения активных тарифов

```sql
SELECT * FROM tariffs
WHERE is_active = 1
ORDER BY id ASC;
```

---

# Пример обновления статуса заказа

```sql
UPDATE orders
SET status = 'driver_coming'
WHERE id = 1;
```

---

# Пример отключения водителя

```sql
UPDATE drivers
SET is_active = 0
WHERE id = 1;
```

---

# Пример отключения тарифа

```sql
UPDATE tariffs
SET is_active = 0
WHERE id = 1;
```

---

# Важное правило

В учебном проекте можно удалить приложение с телефона, если структура базы изменилась.

В более правильном варианте нужно использовать миграции через таблицу:

```txt
schema_migrations
```

---

# Рекомендуемая папка database

```txt
database/
  db.ts
  migrations.ts
  users.ts
  drivers.ts
  tariffs.ts
  orders.ts
  userAddresses.ts
  favoriteRoutes.ts
```

---

# Что должно быть в каждом файле

## db.ts

```txt
- открытие базы taxi.db
- initDatabase()
- seedUsers()
- seedDrivers()
- seedTariffs()
- getDatabaseStats()
- resetDatabaseData()
```

## users.ts

```txt
- getCurrentUser()
- getUsers()
- createUser()
- updateCurrentUser()
```

## drivers.ts

```txt
- getDrivers()
- getActiveDrivers()
- getDriverById()
- getRandomDriverFromDb()
- createDriver()
- updateDriver()
- activateDriver()
- deactivateDriver()
```

## tariffs.ts

```txt
- getTariffs()
- getActiveTariffs()
- getTariffById()
- calculateTariffPrice()
- createTariff()
- updateTariff()
- activateTariff()
- deactivateTariff()
```

## orders.ts

```txt
- createOrder()
- getOrders()
- getOrderById()
- updateOrderStatus()
- clearOrders()
```

## userAddresses.ts

```txt
- getUserAddresses()
- createUserAddress()
- deleteUserAddress()
```

## favoriteRoutes.ts

```txt
- getFavoriteRoutes()
- createFavoriteRoute()
- deleteFavoriteRoute()
```