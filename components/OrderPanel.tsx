import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { type MapPoint } from '@/components/YandexMap';
import { type TariffRow } from '@/database/tariffs';
import { type DriverRow } from '@/database/drivers';
import { getOrderStatusText, getOrderStatusColor } from '@/types/order';

// ─────────────────────────────────────────
// Props
// ─────────────────────────────────────────
type Props = {
  // Адресные поля
  fromAddress: string;
  toAddress: string;
  onChangeFromAddress: (v: string) => void;
  onChangeToAddress: (v: string) => void;
  onFindFromPress: () => void;
  onFindToPress: () => void;
  isGeocoding?: boolean;

  // Точки на карте
  fromPoint: MapPoint | null;
  toPoint: MapPoint | null;

  // Тарифы
  tariffs: TariffRow[];
  selectedTariff: TariffRow | null;
  onSelectTariff: (t: TariffRow) => void;

  // Расчёты
  distanceKm: number;
  price: number;

  // Статус и водитель
  orderStatus: string;
  driver?: DriverRow | null; // Stage 6

  // Сохранённые адреса и маршруты (Stage 12–13, пока не используются)
  savedAddresses?: unknown[];
  favoriteRoutes?: unknown[];
  onUseAddressAsFrom?: (a: unknown) => void;
  onUseAddressAsTo?: (a: unknown) => void;
  onUseFavoriteRoute?: (r: unknown) => void;

  // Действия
  onOrderPress: () => void;
  onResetPress: () => void;
};

// ─────────────────────────────────────────
// Компонент — только UI, никакого SQL
// ─────────────────────────────────────────
export default function OrderPanel({
  fromAddress,
  toAddress,
  onChangeFromAddress,
  onChangeToAddress,
  onFindFromPress,
  onFindToPress,
  isGeocoding = false,
  fromPoint,
  toPoint,
  tariffs,
  selectedTariff,
  onSelectTariff,
  distanceKm,
  price,
  orderStatus,
  driver,
  onOrderPress,
  onResetPress,
}: Props) {
  const canOrder =
    fromPoint !== null &&
    toPoint !== null &&
    selectedTariff !== null &&
    orderStatus === 'idle';

  const hasRoute  = fromPoint !== null && toPoint !== null;
  const statusColor = getOrderStatusColor(orderStatus);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* ── Заголовок ─────────────────────── */}
      <View style={styles.row}>
        <Text style={styles.panelTitle}>Заказ такси</Text>
        {orderStatus !== 'idle' && (
          <Text style={[styles.statusBadge, { color: statusColor }]}>
            {getOrderStatusText(orderStatus)}
          </Text>
        )}
      </View>

      {/* ── Поле Откуда ───────────────────── */}
      <View style={styles.fieldBlock}>
        <View style={styles.fieldHeader}>
          <Text style={styles.fieldLabel}>📍 ОТКУДА</Text>
          <TouchableOpacity
            style={styles.findBtn}
            onPress={onFindFromPress}
            disabled={isGeocoding}
          >
            {isGeocoding ? (
              <ActivityIndicator size="small" color="#facc15" />
            ) : (
              <Text style={styles.findBtnText}>Найти</Text>
            )}
          </TouchableOpacity>
        </View>
        <TextInput
          style={[styles.input, fromPoint && styles.inputFilled]}
          value={fromAddress}
          onChangeText={onChangeFromAddress}
          placeholder="Введите адрес отправления"
          placeholderTextColor="#334155"
          returnKeyType="search"
          onSubmitEditing={onFindFromPress}
        />
      </View>

      {/* ── Поле Куда ─────────────────────── */}
      <View style={styles.fieldBlock}>
        <View style={styles.fieldHeader}>
          <Text style={styles.fieldLabel}>🏁 КУДА</Text>
          <TouchableOpacity
            style={styles.findBtn}
            onPress={onFindToPress}
            disabled={isGeocoding}
          >
            {isGeocoding ? (
              <ActivityIndicator size="small" color="#facc15" />
            ) : (
              <Text style={styles.findBtnText}>Найти</Text>
            )}
          </TouchableOpacity>
        </View>
        <TextInput
          style={[styles.input, toPoint && styles.inputFilled]}
          value={toAddress}
          onChangeText={onChangeToAddress}
          placeholder="Введите адрес назначения"
          placeholderTextColor="#334155"
          returnKeyType="search"
          onSubmitEditing={onFindToPress}
        />
      </View>

      {/* ── Тарифы ────────────────────────── */}
      {tariffs.length > 0 && (
        <View style={styles.tariffsBlock}>
          <Text style={styles.fieldLabel}>ТАРИФ</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tariffRow}
          >
            {tariffs.map((t) => {
              const active = selectedTariff?.id === t.id;
              return (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.tariffChip, active && styles.tariffChipActive]}
                  onPress={() => onSelectTariff(t)}
                >
                  <Text style={[styles.tariffTitle, active && styles.tariffTitleActive]}>
                    {t.title}
                  </Text>
                  <Text style={[styles.tariffPrice, active && styles.tariffPriceActive]}>
                    от {t.start_price} ₸
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* ── Расстояние и цена ─────────────── */}
      {hasRoute && selectedTariff && (
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Расстояние</Text>
            <Text style={styles.infoValue}>{distanceKm} км</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Цена</Text>
            <Text style={[styles.infoValue, styles.infoPrice]}>{price} ₸</Text>
          </View>
        </View>
      )}

      {/* ── Водитель (Stage 6) ────────────── */}
      {driver && (
        <View style={styles.driverCard}>
          <Text style={styles.driverTitle}>🚗 Ваш водитель</Text>
          <Text style={styles.driverName}>{driver.name}</Text>
          <Text style={styles.driverInfo}>
            {driver.car} · {driver.plate} · ★ {driver.rating}
          </Text>
        </View>
      )}

      {/* ── Кнопка Заказать ───────────────── */}
      <TouchableOpacity
        style={[styles.orderBtn, !canOrder && styles.orderBtnDisabled]}
        onPress={onOrderPress}
        disabled={!canOrder}
      >
        <Text style={[styles.orderBtnText, !canOrder && styles.orderBtnTextDisabled]}>
          {orderStatus === 'idle' ? '🚕 Заказать' : getOrderStatusText(orderStatus)}
        </Text>
      </TouchableOpacity>

      {/* ── Кнопка Сбросить ───────────────── */}
      {(fromPoint || toPoint || orderStatus !== 'idle') && (
        <TouchableOpacity style={styles.resetBtn} onPress={onResetPress}>
          <Text style={styles.resetBtnText}>Сбросить</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

// ─────────────────────────────────────────
// Стили
// ─────────────────────────────────────────
const styles = StyleSheet.create({
  scroll: {
    maxHeight: 420,
  },
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 20,
  },

  // Заголовок
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statusBadge: {
    fontSize: 12,
    fontWeight: '700',
  },

  // Адресные поля
  fieldBlock: {
    gap: 6,
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 0.8,
  },
  findBtn: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    minWidth: 56,
    alignItems: 'center',
  },
  findBtnText: {
    fontSize: 12,
    color: '#facc15',
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#0f172a',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1e293b',
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: '#ffffff',
  },
  inputFilled: {
    borderColor: '#22c55e',
  },

  // Тарифы
  tariffsBlock: {
    gap: 8,
  },
  tariffRow: {
    gap: 8,
    paddingBottom: 2,
  },
  tariffChip: {
    backgroundColor: '#0f172a',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1e293b',
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 90,
  },
  tariffChipActive: {
    backgroundColor: '#facc15',
    borderColor: '#facc15',
  },
  tariffTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94a3b8',
  },
  tariffTitleActive: {
    color: '#0f172a',
  },
  tariffPrice: {
    fontSize: 11,
    color: '#475569',
    marginTop: 2,
  },
  tariffPriceActive: {
    color: '#0f172a',
  },

  // Инфо-строка
  infoRow: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  infoDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#1e293b',
  },
  infoLabel: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  infoPrice: {
    color: '#facc15',
  },

  // Водитель
  driverCard: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#22c55e',
    padding: 12,
    gap: 4,
  },
  driverTitle: {
    fontSize: 11,
    color: '#22c55e',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  driverInfo: {
    fontSize: 13,
    color: '#94a3b8',
  },

  // Кнопки
  orderBtn: {
    backgroundColor: '#facc15',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  orderBtnDisabled: {
    backgroundColor: '#1e293b',
  },
  orderBtnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  orderBtnTextDisabled: {
    color: '#475569',
  },
  resetBtn: {
    borderRadius: 12,
    paddingVertical: 13,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  resetBtnText: {
    fontSize: 14,
    color: '#94a3b8',
    fontWeight: '600',
  },
});
