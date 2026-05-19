// Yandex Geocoder API
// Документация: https://yandex.ru/dev/geocode/doc/ru/
//
// Важно: Yandex Geocoder возвращает координаты в формате "lon lat"
// (долгота первой, широта второй). В приложении мы храним { lat, lon }.

export type GeocodedAddress = {
  lat: number;
  lon: number;
  title: string;
};

export type GeocodeError =
  | 'not_found'
  | 'network_error'
  | 'invalid_response'
  | 'bad_coordinates';

export type GeocodeResult =
  | { ok: true; data: GeocodedAddress }
  | { ok: false; error: GeocodeError; message: string };

// Ключевые слова, по которым считаем, что город уже указан
const CITY_HINTS = ['алмат', 'астан', 'шымкент', 'нур-султан', 'москв', 'санкт'];

function hasCity(address: string): boolean {
  const lower = address.toLowerCase();
  return CITY_HINTS.some((hint) => lower.includes(hint));
}
export async function reverseGeocode(
  apiKey: string,
  lat: number,
  lon: number
): Promise<string | null> {
  try {
    const url = `https://geocode-maps.yandex.ru/1.x/?apikey=${apiKey}&geocode=${lon},${lat}&format=json&lang=ru_RU`;
    const response = await fetch(url);
    if (!response.ok) {
      // Не показываем ошибку, просто возвращаем null
      // → в поле останутся координаты
      return null;
    }
    const data = await response.json();
    
    const found = data?.response?.GeoObjectCollection
      ?.featureMember?.[0]?.GeoObject;
    
    if (!found) return null;
    
    return found.metaDataProperty?.GeocoderMetaData?.text ?? null;
  } catch {
    return null;
  }
}
export async function geocodeAddress(
  apiKey: string,
  address: string,
): Promise<GeocodedAddress | null> {
  const result = await geocodeAddressDetailed(apiKey, address);
  return result.ok ? result.data : null;
}

export async function geocodeAddressDetailed(
  apiKey: string,
  rawAddress: string,
): Promise<GeocodeResult> {
  // Добавляем город, если его нет в запросе
  const address = hasCity(rawAddress) ? rawAddress : `${rawAddress}, Алматы`;

  const url =
    `https://geocode-maps.yandex.ru/1.x/?apikey=${apiKey}` +
    `&format=json&geocode=${encodeURIComponent(address)}&results=1&lang=ru_RU`;

  console.log('[geocodeAddress] URL:', url);

  let response: Response;
  try {
    response = await fetch(url);
  } catch (e) {
    console.log('[geocodeAddress] Network error:', e);
    return { ok: false, error: 'network_error', message: 'Нет соединения с интернетом.' };
  }

  if (!response.ok) {
    console.log('[geocodeAddress] HTTP error:', response.status, response.statusText);
    return {
      ok: false,
      error: 'network_error',
      message: `Сервер геокодера вернул ошибку ${response.status}. Попробуйте позже.`,
    };
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch (e) {
    console.log('[geocodeAddress] JSON parse error:', e);
    return { ok: false, error: 'invalid_response', message: 'Некорректный ответ сервера.' };
  }

  console.log('[geocodeAddress] Response:', JSON.stringify(json, null, 2));

  const members = (json as any)?.response?.GeoObjectCollection?.featureMember;

  if (!Array.isArray(members) || members.length === 0) {
    return {
      ok: false,
      error: 'not_found',
      message: `Адрес «${rawAddress}» не найден. Уточните запрос или укажите город.`,
    };
  }

  const geoObject = members[0]?.GeoObject;
  if (!geoObject) {
    return { ok: false, error: 'invalid_response', message: 'Некорректный ответ геокодера.' };
  }

  const pos: string | undefined = geoObject?.Point?.pos;
  if (!pos || typeof pos !== 'string') {
    return { ok: false, error: 'bad_coordinates', message: 'Геокодер не вернул координаты.' };
  }

  const parts = pos.split(' ').map(Number);
  if (parts.length !== 2 || parts.some(isNaN)) {
    console.log('[geocodeAddress] Bad coordinates string:', pos);
    return { ok: false, error: 'bad_coordinates', message: 'Не удалось разобрать координаты.' };
  }

  // Yandex возвращает "lon lat" — меняем порядок
  const [lon, lat] = parts;

  const title: string =
    geoObject?.metaDataProperty?.GeocoderMetaData?.text ?? address;

  console.log('[geocodeAddress] Found:', { lat, lon, title });

  return { ok: true, data: { lat, lon, title } };
}

