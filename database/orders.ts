import { db } from './db';

// ─────────────────────────────────────────
// Тип строки таблицы orders
// ─────────────────────────────────────────
export type OrderRow = {
  id: number;
  user_id: number | null;
  from_address: string | null;
  to_address: string | null;
  from_lat: number | null;
  from_lon: number | null;
  to_lat: number | null;
  to_lon: number | null;
  tariff_id: number | null;
  tariff_title: string | null;
  distance_km: number | null;
  price: number | null;
  status: string;
  driver_id: number | null;
  created_at: string | null;
};

// ─────────────────────────────────────────
// Заказ с данными клиента и водителя (JOIN)
// Используется в истории заказов
// ─────────────────────────────────────────
export type OrderWithDetails = OrderRow & {
  user_name: string | null;
  user_phone: string | null;
  driver_name: string | null;
  driver_car: string | null;
  driver_plate: string | null;
  driver_rating: number | null;
};

// SQL для получения заказов с JOIN
const SELECT_ORDERS_WITH_DETAILS = `
  SELECT
    orders.*,
    users.name  AS user_name,
    users.phone AS user_phone,
    drivers.name   AS driver_name,
    drivers.car    AS driver_car,
    drivers.plate  AS driver_plate,
    drivers.rating AS driver_rating
  FROM orders
  LEFT JOIN users   ON users.id   = orders.user_id
  LEFT JOIN drivers ON drivers.id = orders.driver_id
`;

// ─────────────────────────────────────────
// Создать новый заказ
// ─────────────────────────────────────────
export type CreateOrderParams = {
  user_id: number;
  from_address: string;
  to_address: string;
  from_lat: number;
  from_lon: number;
  to_lat: number;
  to_lon: number;
  tariff_id: number;
  tariff_title: string;
  distance_km: number;
  price: number;
  driver_id: number;
};

export function createOrder(params: CreateOrderParams): number {
  const result = db.runSync(
    `INSERT INTO orders (
      user_id, from_address, to_address,
      from_lat, from_lon, to_lat, to_lon,
      tariff_id, tariff_title,
      distance_km, price,
      status, driver_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'created', ?, datetime('now', 'localtime'))`,
    [
      params.user_id,
      params.from_address,
      params.to_address,
      params.from_lat,
      params.from_lon,
      params.to_lat,
      params.to_lon,
      params.tariff_id,
      params.tariff_title,
      params.distance_km,
      params.price,
      params.driver_id,
    ]
  );
  return result.lastInsertRowId;
}

// ─────────────────────────────────────────
// Все заказы с деталями (для истории)
// Сортировка: новые сверху
// ─────────────────────────────────────────
export function getOrders(): OrderWithDetails[] {
  return db.getAllSync<OrderWithDetails>(
    SELECT_ORDERS_WITH_DETAILS + ' ORDER BY orders.id DESC'
  );
}

// ─────────────────────────────────────────
// Один заказ по ID с деталями
// ─────────────────────────────────────────
export function getOrderById(id: number): OrderWithDetails | null {
  return db.getFirstSync<OrderWithDetails>(
    SELECT_ORDERS_WITH_DETAILS + ' WHERE orders.id = ?',
    [id]
  );
}

// ─────────────────────────────────────────
// Обновить статус заказа
// Статусы: created → searching → driver_found → driver_coming → trip_started → trip_finished
// ─────────────────────────────────────────
export function updateOrderStatus(id: number, status: string): void {
  db.runSync('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
}

// ─────────────────────────────────────────
// Очистить всю историю заказов
// ─────────────────────────────────────────
export function clearOrders(): void {
  db.execSync('DELETE FROM orders');
}
