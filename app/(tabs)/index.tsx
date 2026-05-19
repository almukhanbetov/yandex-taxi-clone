import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import OrderPanel from '@/components/OrderPanel';
import YandexMap, { type MapPoint } from '@/components/YandexMap';

import { getRandomDriverFromDb, type DriverRow } from '@/database/drivers';
import { createOrder, updateOrderStatus } from '@/database/orders';
import { calculateTariffPrice, getActiveTariffs, type TariffRow } from '@/database/tariffs';
import { getCurrentUser } from '@/database/users';

import { calculateDistanceKm } from '@/utils/calculateDistance';
import { geocodeAddressDetailed, reverseGeocode } from '@/utils/geocodeAddress';

// ─────────────────────────────────────────
// ⚠️  Yandex Maps API ключ
// Получить: https://developer.tech.yandex.ru/
// ─────────────────────────────────────────
const YANDEX_API_KEY = 'ad5d3527-e3ab-4c16-b74f-ff4ff1663146';

const ALMATY_CENTER = { lat: 43.238949, lon: 76.889709 };

export default function MapScreen() {
  // ── Точки на карте ────────────────────
  const [fromPoint, setFromPoint] = useState<MapPoint | null>(null);
  const [toPoint,   setToPoint]   = useState<MapPoint | null>(null);

  // ── Текст в полях адресов ─────────────
  const [fromAddress, setFromAddress] = useState('');
  const [toAddress,   setToAddress]   = useState('');

  // ── Режим клика по карте ──────────────
  const [selecting, setSelecting] = useState<'from' | 'to'>('from');

  // ── Тарифы из SQLite ──────────────────
  const [tariffs,        setTariffs]        = useState<TariffRow[]>([]);
  const [selectedTariff, setSelectedTariff] = useState<TariffRow | null>(null);

  // ── Расчёты ───────────────────────────
  const [distanceKm, setDistanceKm] = useState(0);
  const [price,      setPrice]      = useState(0);

  // ── Статус заказа ─────────────────────
  const [orderStatus, setOrderStatus] = useState('idle');

  // ── Геокодирование (загрузка) ─────────
  const [isGeocoding, setIsGeocoding] = useState(false);

  // ── Stage 6: текущий заказ и водитель ─
  const [currentOrderId, setCurrentOrderId] = useState<number | null>(null);
  const [assignedDriver, setAssignedDriver] = useState<DriverRow | null>(null);
  const statusTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  function clearStatusTimers() {
    statusTimers.current.forEach(clearTimeout);
    statusTimers.current = [];
  }

  useEffect(() => () => clearStatusTimers(), []);

  // ─────────────────────────────────────────
  // Загрузка тарифов при каждом открытии вкладки
  // ─────────────────────────────────────────
  useFocusEffect(
    useCallback(() => {
      const active = getActiveTariffs();
      setTariffs(active);
      // Если выбранный тариф был деактивирован — сбрасываем выбор
      if (selectedTariff && !active.find((t) => t.id === selectedTariff.id)) {
        setSelectedTariff(null);
      }
    }, [selectedTariff]),
  );

  // ─────────────────────────────────────────
  // Пересчёт расстояния и цены при изменении точек или тарифа
  // ─────────────────────────────────────────
  useEffect(() => {
    if (fromPoint && toPoint) {
      const km = calculateDistanceKm(fromPoint, toPoint);
      setDistanceKm(km);
      if (selectedTariff) {
        setPrice(calculateTariffPrice(selectedTariff, km));
      }
    } else {
      setDistanceKm(0);
      setPrice(0);
    }
  }, [fromPoint, toPoint, selectedTariff]);
  
  // ─────────────────────────────────────────
  // Клик по карте → устанавливаем fromPoint или toPoint
  // ─────────────────────────────────────────
  const handleMapPress = useCallback(
  async ({ lat, lon }: { lat: number; lon: number }) => {  // ← добавить async
    if (selecting === 'from') {
      setFromPoint({ lat, lon, title: 'Откуда' });
      setFromAddress(`${lat.toFixed(5)}, ${lon.toFixed(5)}`); // временно координаты
      setSelecting('to');

      // Получаем читаемый адрес
      const address = await reverseGeocode(YANDEX_API_KEY, lat, lon);
      if (address) setFromAddress(address);

    } else {
      setToPoint({ lat, lon, title: 'Куда' });
      setToAddress(`${lat.toFixed(5)}, ${lon.toFixed(5)}`); // временно координаты

      // Получаем читаемый адрес
      const address = await reverseGeocode(YANDEX_API_KEY, lat, lon);
      if (address) setToAddress(address);
    }
  },
  [selecting],
);

  // ─────────────────────────────────────────
  // Геокодирование адреса «Откуда»
  // ─────────────────────────────────────────
  async function handleFindFrom() {
    if (!fromAddress.trim()) return;
    setIsGeocoding(true);
    setSelecting('from');
    const result = await geocodeAddressDetailed(YANDEX_API_KEY, fromAddress.trim());
    setIsGeocoding(false);
    if (!result.ok) {
      Alert.alert('Не найдено', result.message);
      return;
    }
    setFromPoint({ lat: result.data.lat, lon: result.data.lon, title: result.data.title });
    setFromAddress(result.data.title);
  }

  // ─────────────────────────────────────────
  // Геокодирование адреса «Куда»
  // ─────────────────────────────────────────
  async function handleFindTo() {
    if (!toAddress.trim()) return;
    setIsGeocoding(true);
    setSelecting('to');
    const result = await geocodeAddressDetailed(YANDEX_API_KEY, toAddress.trim());
    setIsGeocoding(false);
    if (!result.ok) {
      Alert.alert('Не найдено', result.message);
      return;
    }
    setToPoint({ lat: result.data.lat, lon: result.data.lon, title: result.data.title });
    setToAddress(result.data.title);
  }

  // ─────────────────────────────────────────
  // Кнопка «Заказать»
  // ─────────────────────────────────────────
  function handleOrder() {
    if (!fromPoint || !toPoint) {
      Alert.alert('Маршрут не выбран', 'Укажите точки Откуда и Куда.');
      return;
    }
    if (!selectedTariff) {
      Alert.alert('Тариф не выбран', 'Выберите тариф поездки.');
      return;
    }

    const user = getCurrentUser();
    if (!user) {
      Alert.alert('Ошибка', 'Пользователь не найден. Откройте вкладку «Профиль».');
      return;
    }

    const driver = getRandomDriverFromDb();
    if (!driver) {
      Alert.alert('Нет водителей', 'Нет активных водителей. Добавьте в разделе «Водители».');
      return;
    }

    const orderId = createOrder({
      user_id:      user.id,
      from_address: fromAddress || `${fromPoint.lat.toFixed(5)}, ${fromPoint.lon.toFixed(5)}`,
      to_address:   toAddress   || `${toPoint.lat.toFixed(5)}, ${toPoint.lon.toFixed(5)}`,
      from_lat:     fromPoint.lat,
      from_lon:     fromPoint.lon,
      to_lat:       toPoint.lat,
      to_lon:       toPoint.lon,
      tariff_id:    selectedTariff.id,
      tariff_title: selectedTariff.title,
      distance_km:  distanceKm,
      price,
      driver_id:    driver.id,
    });

    setCurrentOrderId(orderId);
    setOrderStatus('created');

    clearStatusTimers();

    const schedule = (status: string, delayMs: number) => {
      const t = setTimeout(() => {
        updateOrderStatus(orderId, status);
        setOrderStatus(status);
        if (status === 'driver_found') setAssignedDriver(driver);
      }, delayMs);
      statusTimers.current.push(t);
    };

    schedule('searching',     500);
    schedule('driver_found',  2500);
    schedule('driver_coming', 4500);
    schedule('trip_started',  7500);
    schedule('trip_finished', 11500);
  }

  // ─────────────────────────────────────────
  // Сброс всего
  // ─────────────────────────────────────────
  function handleReset() {
    clearStatusTimers();
    setFromPoint(null);
    setToPoint(null);
    setFromAddress('');
    setToAddress('');
    setSelecting('from');
    setDistanceKm(0);
    setPrice(0);
    setOrderStatus('idle');
    setCurrentOrderId(null);
    setAssignedDriver(null);
  }

  // ─────────────────────────────────────────
  // Рендер
  // ─────────────────────────────────────────
  return (
    <View style={styles.screen}>

      {/* Карта занимает всё свободное пространство */}
      <YandexMap
        apiKey={YANDEX_API_KEY}
        center={ALMATY_CENTER}
        fromPoint={fromPoint}
        toPoint={toPoint}
        zoom={12}
        onMapPress={handleMapPress}
      />

      {/* Нижняя панель заказа */}
      <SafeAreaView edges={['bottom']} style={styles.panel}>
        <OrderPanel
          fromAddress={fromAddress}
          toAddress={toAddress}
          onChangeFromAddress={(v) => { setFromAddress(v); setSelecting('from'); }}
          onChangeToAddress={(v)   => { setToAddress(v);   setSelecting('to');  }}
          onFindFromPress={handleFindFrom}
          onFindToPress={handleFindTo}
          isGeocoding={isGeocoding}
          fromPoint={fromPoint}
          toPoint={toPoint}
          tariffs={tariffs}
          selectedTariff={selectedTariff}
          onSelectTariff={setSelectedTariff}
          distanceKm={distanceKm}
          price={price}
          orderStatus={orderStatus}
          driver={['driver_found', 'driver_coming', 'trip_started', 'trip_finished'].includes(orderStatus) ? assignedDriver : null}
          onOrderPress={handleOrder}
          onResetPress={handleReset}
        />
      </SafeAreaView>

    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  panel: {
    backgroundColor: '#020617',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderColor: '#1e293b',
  },
});
