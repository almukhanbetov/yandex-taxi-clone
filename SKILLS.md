# SKILLS.md

# Coding Skills / Rules for Claude Code

Этот файл описывает правила, по которым Claude Code должен писать код в проекте **Yandex Taxi Clone MVP**.

---

# 1. Главный стиль работы

Работай пошагово.

Не реализуй весь проект сразу.

Один этап — одна понятная задача.

После каждого этапа:

```txt
1. покажи список созданных файлов
2. покажи список измененных файлов
3. кратко объясни, что сделано
4. остановись
```

---

# 2. React Native правила

Используй:

```txt
functional components
TypeScript
StyleSheet.create
useState
useMemo
useCallback
useEffect
useFocusEffect
```

Не используй class components.

Не используй лишние библиотеки без необходимости.

---

# 3. Expo Router правила

Структура маршрутов должна быть такой:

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

## app/\_layout.tsx

Главный layout.

Здесь можно:

```txt
инициализировать SQLite
подключить Stack
скрыть header
```

## app/(tabs)/\_layout.tsx

Здесь должны быть Tabs:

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

# 4. TypeScript правила

Для каждой таблицы создать тип:

```txt
UserRow
DriverRow
TariffRow
OrderRow
UserAddressRow
FavoriteRouteRow
```

Не использовать `any`, если можно написать нормальный тип.

Допускается `any` только там, где React Native WebView event сложно типизировать.

---

# 5. SQLite правила

Используй:

```txt
expo-sqlite
```

Все SQL-запросы должны быть только в папке:

```txt
database/
```

Запрещено писать SQL прямо в UI-экранах.

---

# 6. Рекомендуемые database файлы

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

# 7. Что должно быть в database/db.ts

```txt
открытие базы taxi.db
initDatabase()
seedUsers()
seedDrivers()
seedTariffs()
getDatabaseStats()
clearOnlyOrders()
resetDatabaseData()
```

---

# 8. Что должно быть в database/users.ts

```txt
getCurrentUser()
getUsers()
createUser()
updateCurrentUser()
```

---

# 9. Что должно быть в database/drivers.ts

```txt
getDrivers()
getActiveDrivers()
getDriverById()
getRandomDriverFromDb()
createDriver()
updateDriver()
activateDriver()
deactivateDriver()
```

---

# 10. Что должно быть в database/tariffs.ts

```txt
getTariffs()
getActiveTariffs()
getTariffById()
calculateTariffPrice()
createTariff()
updateTariff()
activateTariff()
deactivateTariff()
```

---

# 11. Что должно быть в database/orders.ts

```txt
createOrder()
getOrders()
getOrderById()
updateOrderStatus()
clearOrders()
```

Заказы должны возвращаться с JOIN:

```txt
users
drivers
```

Чтобы в истории можно было показать:

```txt
имя клиента
телефон клиента
имя водителя
машину
номер
рейтинг
```

---

# 12. Что должно быть в database/userAddresses.ts

```txt
getUserAddresses()
createUserAddress()
deleteUserAddress()
```

---

# 13. Что должно быть в database/favoriteRoutes.ts

```txt
getFavoriteRoutes()
createFavoriteRoute()
deleteFavoriteRoute()
```

---

# 14. UI правила

Используй dark style:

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

Используй:

```txt
borderRadius: 16-24
padding: 12-18
cards
clear buttons
readable text
```

---

# 15. Компоненты

Обязательные компоненты:

```txt
components/YandexMap.tsx
components/OrderPanel.tsx
```

---

# 16. YandexMap правила

`components/YandexMap.tsx` должен:

```txt
использовать react-native-webview
иметь fallback для web через iframe
принимать apiKey
принимать center
принимать fromPoint
принимать toPoint
возвращать lat/lon при клике
показывать маркеры
строить маршрут
```

Тип точки:

```ts
export type MapPoint = {
  lat: number;
  lon: number;
  title: string;
};
```

Props:

```ts
type Props = {
  apiKey: string;
  center: {
    lat: number;
    lon: number;
  };
  zoom?: number;
  fromPoint: MapPoint | null;
  toPoint: MapPoint | null;
  onMapPress: (coords: { lat: number; lon: number }) => void;
};
```

---

# 17. OrderPanel правила

`components/OrderPanel.tsx` должен быть только UI-компонентом.

Он не должен напрямую обращаться к SQLite.

Он должен принимать props:

```txt
fromAddress
toAddress
onChangeFromAddress
onChangeToAddress
onFindFromPress
onFindToPress
fromPoint
toPoint
price
distanceKm
tariffs
selectedTariff
onSelectTariff
orderStatus
driver
savedAddresses
favoriteRoutes
onUseAddressAsFrom
onUseAddressAsTo
onUseFavoriteRoute
onOrderPress
onResetPress
```

---

# 18. Order Status правила

Создать:

```txt
types/order.ts
```

Статусы:

```txt
idle
created
searching
driver_found
driver_coming
trip_started
trip_finished
```

Функции:

```ts
getOrderStatusText(status: string): string
getOrderStatusColor(status: string): string
```

---

# 19. Distance правила

Создать:

```txt
utils/calculateDistance.ts
```

Функция:

```ts
calculateDistanceKm(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number }
): number
```

Можно использовать Haversine formula.

---

# 20. Geocoder правила

Создать:

```txt
utils/geocodeAddress.ts
```

Функция:

```ts
geocodeAddress(apiKey: string, address: string)
```

Возвращает:

```ts
{
  lat: number;
  lon: number;
  title: string;
}
```

---

# 21. Правила для заказов

При нажатии "Заказать":

```txt
1. проверить fromPoint
2. проверить toPoint
3. проверить currentUser
4. проверить selectedTariff
5. получить случайного активного водителя
6. создать заказ в SQLite со статусом created
7. обновить статус searching
8. через setTimeout менять статусы
9. каждый статус сохранять в SQLite
```

---

# 22. Правила для водителей

Водителя нельзя физически удалять, если он может быть в заказах.

Использовать:

```txt
is_active = 0
```

для отключения.

---

# 23. Правила для тарифов

Тариф нельзя физически удалять, если он может быть в заказах.

Использовать:

```txt
is_active = 0
```

для отключения.

---

# 24. Правила для Settings

Экран настроек должен показывать статистику:

```txt
users
drivers
tariffs
orders
user_addresses
favorite_routes
```

И иметь кнопки:

```txt
Очистить историю заказов
Сбросить базу SQLite
```

---

# 25. Важное правило

Не переписывай рабочие файлы без необходимости.

Перед изменением большого файла сначала объясни план.

Если задача большая — разбей ее на маленькие изменения.
