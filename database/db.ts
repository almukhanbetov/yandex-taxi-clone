import * as SQLite from 'expo-sqlite';

// Открываем базу данных taxi.db (создаётся автоматически при первом запуске)
export const db = SQLite.openDatabaseSync('taxi.db');

// ─────────────────────────────────────────
// Главная функция инициализации
// Вызывается один раз при старте приложения
// ─────────────────────────────────────────
export function initDatabase(): void {
  createTables();
  seedUsers();
  seedDrivers();
  seedTariffs();
}

// ─────────────────────────────────────────
// Создание таблиц
// ─────────────────────────────────────────
function createTables(): void {
  // Таблица миграций (для отслеживания версий схемы)
  db.execSync(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version    INTEGER PRIMARY KEY,
      name       TEXT NOT NULL,
      executed_at TEXT NOT NULL
    );
  `);

  // Пользователи / клиенты
  db.execSync(`
    CREATE TABLE IF NOT EXISTS users (
      id    INTEGER PRIMARY KEY AUTOINCREMENT,
      name  TEXT NOT NULL,
      phone TEXT NOT NULL
    );
  `);

  // Водители
  db.execSync(`
    CREATE TABLE IF NOT EXISTS drivers (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      name      TEXT NOT NULL,
      car       TEXT NOT NULL,
      plate     TEXT NOT NULL,
      rating    REAL NOT NULL,
      is_active INTEGER DEFAULT 1
    );
  `);

  // Тарифы
  db.execSync(`
    CREATE TABLE IF NOT EXISTS tariffs (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      code         TEXT NOT NULL UNIQUE,
      title        TEXT NOT NULL,
      start_price  INTEGER NOT NULL,
      price_per_km INTEGER NOT NULL,
      is_active    INTEGER DEFAULT 1
    );
  `);

  // Заказы
  db.execSync(`
    CREATE TABLE IF NOT EXISTS orders (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id      INTEGER,
      from_address TEXT,
      to_address   TEXT,
      from_lat     REAL,
      from_lon     REAL,
      to_lat       REAL,
      to_lon       REAL,
      tariff_id    INTEGER,
      tariff_title TEXT,
      distance_km  REAL,
      price        INTEGER,
      status       TEXT,
      driver_id    INTEGER,
      created_at   TEXT,
      FOREIGN KEY (user_id)   REFERENCES users(id),
      FOREIGN KEY (driver_id) REFERENCES drivers(id),
      FOREIGN KEY (tariff_id) REFERENCES tariffs(id)
    );
  `);
}

// ─────────────────────────────────────────
// Seed: пользователь
// ─────────────────────────────────────────
export function seedUsers(): void {
  const count = db.getFirstSync<{ cnt: number }>('SELECT COUNT(*) as cnt FROM users');
  if (count && count.cnt > 0) return; // Уже есть данные

  db.runSync(
    'INSERT INTO users (name, phone) VALUES (?, ?)',
    ['Нурлан', '+7 777 111 22 33']
  );
}

// ─────────────────────────────────────────
// Seed: водители
// ─────────────────────────────────────────
export function seedDrivers(): void {
  const count = db.getFirstSync<{ cnt: number }>('SELECT COUNT(*) as cnt FROM drivers');
  if (count && count.cnt > 0) return;

  const drivers = [
    ['Айдос', 'Toyota Camry',    '777 ABC 02', 4.9],
    ['Нурлан', 'Hyundai Sonata', '505 KZ 02',  4.8],
    ['Арман',  'Kia Rio',        '123 QAZ 02', 4.7],
  ];

  for (const [name, car, plate, rating] of drivers) {
    db.runSync(
      'INSERT INTO drivers (name, car, plate, rating, is_active) VALUES (?, ?, ?, ?, 1)',
      [name, car, plate, rating]
    );
  }
}

// ─────────────────────────────────────────
// Seed: тарифы
// ─────────────────────────────────────────
export function seedTariffs(): void {
  const count = db.getFirstSync<{ cnt: number }>('SELECT COUNT(*) as cnt FROM tariffs');
  if (count && count.cnt > 0) return;

  const tariffs = [
    ['economy', 'Эконом',  500,  120],
    ['comfort', 'Комфорт', 800,  170],
    ['business','Бизнес',  1200, 250],
  ];

  for (const [code, title, start_price, price_per_km] of tariffs) {
    db.runSync(
      'INSERT INTO tariffs (code, title, start_price, price_per_km, is_active) VALUES (?, ?, ?, ?, 1)',
      [code, title, start_price, price_per_km]
    );
  }
}

// ─────────────────────────────────────────
// Статистика базы данных
// ─────────────────────────────────────────
export type DatabaseStats = {
  users:           number;
  drivers:         number;
  tariffs:         number;
  orders:          number;
  user_addresses:  number;
  favorite_routes: number;
};

export function getDatabaseStats(): DatabaseStats {
  const tables = ['users', 'drivers', 'tariffs', 'orders', 'user_addresses', 'favorite_routes'];
  const stats: Record<string, number> = {};

  for (const table of tables) {
    try {
      const row = db.getFirstSync<{ cnt: number }>(`SELECT COUNT(*) as cnt FROM ${table}`);
      stats[table] = row?.cnt ?? 0;
    } catch {
      // Таблица ещё не создана (появится в следующих этапах)
      stats[table] = 0;
    }
  }

  return stats as DatabaseStats;
}

// ─────────────────────────────────────────
// Очистить только историю заказов
// ─────────────────────────────────────────
export function clearOnlyOrders(): void {
  db.execSync('DELETE FROM orders');
}

// ─────────────────────────────────────────
// Сбросить все данные и пересоздать seed
// ─────────────────────────────────────────
export function resetDatabaseData(): void {
  db.execSync('DELETE FROM orders');
  db.execSync('DELETE FROM users');
  db.execSync('DELETE FROM drivers');
  db.execSync('DELETE FROM tariffs');

  seedUsers();
  seedDrivers();
  seedTariffs();
}
