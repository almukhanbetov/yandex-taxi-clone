import { db } from './db';

// ─────────────────────────────────────────
// Тип строки таблицы drivers
// is_active хранится как 0/1 в SQLite
// ─────────────────────────────────────────
export type DriverRow = {
  id: number;
  name: string;
  car: string;
  plate: string;
  rating: number;
  is_active: number; // 1 = активен, 0 = отключён
};

// ─────────────────────────────────────────
// Все водители
// ─────────────────────────────────────────
export function getDrivers(): DriverRow[] {
  return db.getAllSync<DriverRow>(
    'SELECT * FROM drivers ORDER BY id ASC'
  );
}

// ─────────────────────────────────────────
// Только активные водители
// Используются при назначении на заказ
// ─────────────────────────────────────────
export function getActiveDrivers(): DriverRow[] {
  return db.getAllSync<DriverRow>(
    'SELECT * FROM drivers WHERE is_active = 1 ORDER BY id ASC'
  );
}

// ─────────────────────────────────────────
// Водитель по ID
// ─────────────────────────────────────────
export function getDriverById(id: number): DriverRow | null {
  return db.getFirstSync<DriverRow>(
    'SELECT * FROM drivers WHERE id = ?',
    [id]
  );
}

// ─────────────────────────────────────────
// Случайный активный водитель
// Используется при создании заказа
// ─────────────────────────────────────────
export function getRandomDriverFromDb(): DriverRow | null {
  return db.getFirstSync<DriverRow>(
    'SELECT * FROM drivers WHERE is_active = 1 ORDER BY RANDOM() LIMIT 1'
  );
}

// ─────────────────────────────────────────
// Создать нового водителя
// ─────────────────────────────────────────
export function createDriver(
  name: string,
  car: string,
  plate: string,
  rating: number
): number {
  const result = db.runSync(
    'INSERT INTO drivers (name, car, plate, rating, is_active) VALUES (?, ?, ?, ?, 1)',
    [name, car, plate, rating]
  );
  return result.lastInsertRowId;
}

// ─────────────────────────────────────────
// Обновить данные водителя
// ─────────────────────────────────────────
export function updateDriver(
  id: number,
  name: string,
  car: string,
  plate: string,
  rating: number
): void {
  db.runSync(
    'UPDATE drivers SET name = ?, car = ?, plate = ?, rating = ? WHERE id = ?',
    [name, car, plate, rating, id]
  );
}

// ─────────────────────────────────────────
// Активировать водителя
// ─────────────────────────────────────────
export function activateDriver(id: number): void {
  db.runSync('UPDATE drivers SET is_active = 1 WHERE id = ?', [id]);
}

// ─────────────────────────────────────────
// Деактивировать водителя (не удалять!)
// Водитель остаётся в базе, просто не получает заказы
// ─────────────────────────────────────────
export function deactivateDriver(id: number): void {
  db.runSync('UPDATE drivers SET is_active = 0 WHERE id = ?', [id]);
}
