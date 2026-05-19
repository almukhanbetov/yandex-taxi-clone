// Haversine formula — расчёт расстояния между двумя точками на сфере (Земля)
// Возвращает расстояние в километрах, округлённое до 1 знака после запятой

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function calculateDistanceKm(
  from: { lat: number; lon: number },
  to:   { lat: number; lon: number },
): number {
  const R    = 6371; // радиус Земли в км
  const dLat = toRad(to.lat - from.lat);
  const dLon = toRad(to.lon - from.lon);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c * 10) / 10; // 1 знак: 5.4 км
}
