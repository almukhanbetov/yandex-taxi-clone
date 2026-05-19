// Статусы заказа — жизненный цикл поездки

export type OrderStatus =
  | 'idle'
  | 'created'
  | 'searching'
  | 'driver_found'
  | 'driver_coming'
  | 'trip_started'
  | 'trip_finished';

// Русский текст для каждого статуса
export function getOrderStatusText(status: string): string {
  const map: Record<string, string> = {
    idle:          'Выберите маршрут',
    created:       'Заказ создан',
    searching:     'Ищем водителя...',
    driver_found:  'Водитель найден',
    driver_coming: 'Водитель едет к вам',
    trip_started:  'Поездка началась',
    trip_finished: 'Поездка завершена',
  };
  return map[status] ?? status;
}

// Цвет статуса для UI
export function getOrderStatusColor(status: string): string {
  const map: Record<string, string> = {
    idle:          '#94a3b8', // серый
    created:       '#38bdf8', // синий
    searching:     '#facc15', // жёлтый
    driver_found:  '#22c55e', // зелёный
    driver_coming: '#22c55e',
    trip_started:  '#22c55e',
    trip_finished: '#94a3b8', // серый — завершено
  };
  return map[status] ?? '#94a3b8';
}
