import { db } from './db';

// ─────────────────────────────────────────
// Тип строки таблицы tariffs
// ─────────────────────────────────────────
export type TariffRow = {
  id: number;
  code: string;        // 'economy' | 'comfort' | 'business'
  title: string;       // 'Эконом' | 'Комфорт' | 'Бизнес'
  start_price: number; // цена посадки в тенге
  price_per_km: number;// цена за км в тенге
  is_active: number;   // 1 = активен, 0 = отключён
};

// ─────────────────────────────────────────
// Все тарифы
// ─────────────────────────────────────────
export function getTariffs(): TariffRow[] {
  return db.getAllSync<TariffRow>(
    'SELECT * FROM tariffs ORDER BY id ASC'
  );
}

// ─────────────────────────────────────────
// Только активные тарифы
// Используются на экране карты
// ─────────────────────────────────────────
export function getActiveTariffs(): TariffRow[] {
  return db.getAllSync<TariffRow>(
    'SELECT * FROM tariffs WHERE is_active = 1 ORDER BY id ASC'
  );
}

// ─────────────────────────────────────────
// Тариф по ID
// ─────────────────────────────────────────
export function getTariffById(id: number): TariffRow | null {
  return db.getFirstSync<TariffRow>(
    'SELECT * FROM tariffs WHERE id = ?',
    [id]
  );
}

// ─────────────────────────────────────────
// Расчёт цены поездки
// Формула: start_price + distance_km * price_per_km
// ─────────────────────────────────────────
export function calculateTariffPrice(
  tariff: TariffRow,
  distanceKm: number
): number {
  return Math.round(tariff.start_price + distanceKm * tariff.price_per_km);
}

// ─────────────────────────────────────────
// Создать новый тариф
// ─────────────────────────────────────────
export function createTariff(
  code: string,
  title: string,
  startPrice: number,
  pricePerKm: number
): number {
  const result = db.runSync(
    'INSERT INTO tariffs (code, title, start_price, price_per_km, is_active) VALUES (?, ?, ?, ?, 1)',
    [code, title, startPrice, pricePerKm]
  );
  return result.lastInsertRowId;
}

// ─────────────────────────────────────────
// Обновить тариф
// ─────────────────────────────────────────
export function updateTariff(
  id: number,
  title: string,
  startPrice: number,
  pricePerKm: number
): void {
  db.runSync(
    'UPDATE tariffs SET title = ?, start_price = ?, price_per_km = ? WHERE id = ?',
    [title, startPrice, pricePerKm, id]
  );
}

// ─────────────────────────────────────────
// Активировать тариф
// ─────────────────────────────────────────
export function activateTariff(id: number): void {
  db.runSync('UPDATE tariffs SET is_active = 1 WHERE id = ?', [id]);
}

// ─────────────────────────────────────────
// Деактивировать тариф (не удалять!)
// Тариф остаётся в заказах, просто не предлагается новым клиентам
// ─────────────────────────────────────────
export function deactivateTariff(id: number): void {
  db.runSync('UPDATE tariffs SET is_active = 0 WHERE id = ?', [id]);
}
