# PROMPT.md

# Yandex Taxi Clone MVP

Создай мобильное приложение **Yandex Taxi Clone MVP** на **React Native + Expo Router + TypeScript**.

Это учебный проект для понимания:

- Expo Router
- React Native компонентов
- TypeScript props
- SQLite в Expo
- работы с картой
- работы с адресами
- заказов такси
- связей между таблицами
- локальной бизнес-логики

---

# 1. Технологии

Используй:

```txt
React Native
Expo
Expo Router
TypeScript
expo-sqlite
react-native-webview
Yandex Maps JS API через WebView
Yandex Geocoder API
```

---

# 2. Главная задача

Нужно создать приложение такси с вкладками:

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

# 3. Структура проекта

Используй такую структуру:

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

# 4. Основной функционал

Пользователь должен уметь:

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
12. Открывать детали заказа
```

---

# 5. Экран Карта

Файл:

```txt
app/(tabs)/index.tsx
```

На экране карты должно быть:

```txt
Yandex Map
нижняя панель заказа
поле "Откуда"
поле "Куда"
кнопки "Найти"
список тарифов
расстояние
цена
статус заказа
назначенный водитель
кнопка "Заказать"
кнопка "Сбросить"
```

Карта должна:

```txt
работать через react-native-webview
показывать Yandex Map
поддерживать клик по карте
возвращать lat/lon в React Native
показывать маркер "Откуда"
показывать маркер "Куда"
строить маршрут через ymaps.multiRouter.MultiRoute
```

Компонент карты:

```txt
components/YandexMap.tsx
```

Props:

```ts
apiKey: string;
center: {
  lat: number;
  lon: number;
};
fromPoint: MapPoint | null;
toPoint: MapPoint | null;
zoom?: number;
onMapPress: (coords: { lat: number; lon: number }) => void;
```

---

# 6. Экран История

Файл:

```txt
app/(tabs)/history.tsx
```

Нужно:

```txt
показать список заказов из SQLite
показать клиента
показать водителя
показать тариф
показать цену
показать статус
показать дату
при нажатии открыть детали заказа
```

Переход:

```txt
/order/[id]
```

---

# 7. Экран Детали заказа

Файл:

```txt
app/order/[id].tsx
```

Нужно показать:

```txt
ID заказа
клиент
телефон клиента
откуда
куда
координаты
тариф
расстояние
цена
водитель
машина
номер машины
рейтинг
статус
дата создания
```

---

# 8. Экран Водители

Файл:

```txt
app/(tabs)/drivers.tsx
```

Нужно реализовать:

```txt
список водителей
добавление водителя
редактирование водителя
включение водителя
отключение водителя
поиск водителя
```

Водитель имеет поля:

```txt
id
name
car
plate
rating
is_active
```

При заказе использовать только активных водителей:

```sql
WHERE is_active = 1
```

---

# 9. Экран Тарифы

Файл:

```txt
app/(tabs)/tariffs.tsx
```

Нужно реализовать:

```txt
список тарифов
добавление тарифа
редактирование тарифа
включение тарифа
отключение тарифа
```

Тариф имеет поля:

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

На карте использовать только активные тарифы:

```sql
WHERE is_active = 1
```

---

# 10. Экран Профиль

Файл:

```txt
app/(tabs)/profile.tsx
```

Нужно реализовать:

```txt
текущий пользователь
имя
телефон
редактирование профиля
```

Пользователь имеет поля:

```txt
id
name
phone
```

Заказы должны сохраняться с:

```txt
user_id
```

---

# 11. Экран Адреса

Файл:

```txt
app/(tabs)/addresses.tsx
```

Нужно реализовать:

```txt
список сохраненных адресов пользователя
добавление адреса
удаление адреса
получение lat/lon через Yandex Geocoder
```

Адрес имеет поля:

```txt
id
user_id
title
address
lat
lon
created_at
```

Примеры title:

```txt
Дом
Работа
Школа
```

На карте пользователь должен уметь выбрать сохраненный адрес как:

```txt
Откуда
Куда
```

---

# 12. Экран Маршруты

Файл:

```txt
app/(tabs)/routes.tsx
```

Нужно реализовать избранные маршруты.

Примеры:

```txt
Дом → Работа
Работа → Дом
Дом → Школа
```

Маршрут имеет поля:

```txt
id
user_id
title
from_address_id
to_address_id
created_at
```

На карте пользователь должен уметь выбрать избранный маршрут, чтобы автоматически заполнить:

```txt
Откуда
Куда
```

---

# 13. Экран Настройки

Файл:

```txt
app/(tabs)/settings.tsx
```

Нужно реализовать:

```txt
статистику SQLite
количество users
количество drivers
количество tariffs
количество orders
количество user_addresses
количество favorite_routes
кнопку очистить историю заказов
кнопку сбросить базу SQLite
версию приложения
```

---

# 14. SQLite база

Используй таблицы из файла:

```txt
DATABASE.md
```

Обязательные таблицы:

```txt
users
drivers
tariffs
orders
user_addresses
favorite_routes
schema_migrations
```

---

# 15. Seed данные

При первом запуске нужно создать тестовые данные.

## User

```txt
Нурлан
+7 777 111 22 33
```

## Drivers

```txt
Айдос — Toyota Camry — 777 ABC 02 — 4.9
Нурлан — Hyundai Sonata — 505 KZ 02 — 4.8
Арман — Kia Rio — 123 QAZ 02 — 4.7
```

## Tariffs

```txt
economy — Эконом — 500 — 120
comfort — Комфорт — 800 — 170
business — Бизнес — 1200 — 250
```

---

# 16. Статусы заказа

Используй такие статусы:

```txt
idle
created
searching
driver_found
driver_coming
trip_started
trip_finished
```

Создай файл:

```txt
types/order.ts
```

В нем должны быть функции:

```ts
getOrderStatusText(status: string): string
getOrderStatusColor(status: string): string
```

Русские тексты:

```txt
idle              → Выберите маршрут
created           → Заказ создан
searching         → Ищем водителя...
driver_found      → Водитель найден
driver_coming     → Водитель едет к вам
trip_started      → Поездка началась
trip_finished     → Поездка завершена
```

---

# 17. Дизайн

Используй dark mobile style.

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

Правила UI:

```txt
темный фон
карточки с borderRadius 20
желтые акцентные кнопки
белый основной текст
серый вторичный текст
понятные отступы
StyleSheet.create
```

---

# 18. Важные правила кода

```txt
Не пиши весь код в одном файле.
Не смешивай UI и SQL.
Вся работа с базой должна быть в database/.
Вся карта должна быть в components/YandexMap.tsx.
Нижняя панель заказа должна быть в components/OrderPanel.tsx.
Утилиты держи в utils/.
Типы держи в types/.
```

---

# 19. Правила для Claude Code

Работай по этапам из:

```txt
TASKS.md
```

Не реализуй весь проект одним куском.

Сначала делай:

```txt
Stage 1 — базовые Tabs
Stage 2 — SQLite
Stage 3 — Yandex Map
Stage 4 — Order Flow
Stage 5 — History
Stage 6 — Drivers
Stage 7 — Tariffs
Stage 8 — Profile
Stage 9 — Addresses
Stage 10 — Favorite Routes
Stage 11 — Settings
```

После каждого этапа:

```txt
покажи список созданных файлов
покажи список измененных файлов
остановись
жди следующую команду
```

---

# 20. Команды установки

Проект должен работать после команд:

```bash
npx expo install expo-sqlite react-native-webview @expo/vector-icons
npx expo start -c
```

---

# 21. Главное

Цель — не production-приложение, а понятный обучающий MVP.

Код должен быть:

```txt
простым
понятным
пошаговым
обучающим
легко расширяемым
```