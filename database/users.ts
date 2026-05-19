import { db } from './db';

// ─────────────────────────────────────────
// Тип строки таблицы users
// ─────────────────────────────────────────
export type UserRow = {
  id: number;
  name: string;
  phone: string;
};

// ─────────────────────────────────────────
// Получить первого пользователя (текущий клиент)
// В MVP всегда один пользователь с id=1
// ─────────────────────────────────────────
export function getCurrentUser(): UserRow | null {
  return db.getFirstSync<UserRow>('SELECT * FROM users LIMIT 1');
}

// ─────────────────────────────────────────
// Получить всех пользователей
// ─────────────────────────────────────────
export function getUsers(): UserRow[] {
  return db.getAllSync<UserRow>('SELECT * FROM users ORDER BY id ASC');
}

// ─────────────────────────────────────────
// Создать нового пользователя
// ─────────────────────────────────────────
export function createUser(name: string, phone: string): number {
  const result = db.runSync(
    'INSERT INTO users (name, phone) VALUES (?, ?)',
    [name, phone]
  );
  return result.lastInsertRowId;
}

// ─────────────────────────────────────────
// Обновить данные текущего пользователя
// ─────────────────────────────────────────
export function updateCurrentUser(name: string, phone: string): void {
  const user = getCurrentUser();
  if (!user) return;

  db.runSync(
    'UPDATE users SET name = ?, phone = ? WHERE id = ?',
    [name, phone, user.id]
  );
}
