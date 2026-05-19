import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_TARIFFS = [
  { id: 1, code: 'economy', title: 'Эконом', start_price: 500, price_per_km: 120, is_active: true },
  { id: 2, code: 'comfort', title: 'Комфорт', start_price: 800, price_per_km: 170, is_active: true },
  { id: 3, code: 'business', title: 'Бизнес', start_price: 1200, price_per_km: 250, is_active: true },
];

export default function TariffsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Тарифы</Text>
        <Text style={styles.subtitle}>{MOCK_TARIFFS.length} тарифа (тестовые)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {MOCK_TARIFFS.map((tariff) => (
          <View key={tariff.id} style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.tariffTitle}>{tariff.title}</Text>
              <View style={[styles.badge, tariff.is_active ? styles.badgeActive : styles.badgeInactive]}>
                <Text style={styles.badgeText}>
                  {tariff.is_active ? 'Активен' : 'Откл.'}
                </Text>
              </View>
            </View>
            <Text style={styles.code}>{tariff.code}</Text>
            <View style={styles.priceRow}>
              <View style={styles.priceBlock}>
                <Text style={styles.priceLabel}>Посадка</Text>
                <Text style={styles.priceValue}>{tariff.start_price} ₸</Text>
              </View>
              <View style={styles.priceDivider} />
              <View style={styles.priceBlock}>
                <Text style={styles.priceLabel}>За км</Text>
                <Text style={styles.priceValue}>{tariff.price_per_km} ₸</Text>
              </View>
              <View style={styles.priceDivider} />
              <View style={styles.priceBlock}>
                <Text style={styles.priceLabel}>5 км пример</Text>
                <Text style={[styles.priceValue, styles.priceAccent]}>
                  {tariff.start_price + 5 * tariff.price_per_km} ₸
                </Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.formula}>
          <Text style={styles.formulaTitle}>Формула расчёта</Text>
          <Text style={styles.formulaText}>
            Цена = посадка + расстояние_км × цена_за_км
          </Text>
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            CRUD-управление тарифами появится в Stage 10.{'\n'}SQLite будет подключена в Stage 2.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    padding: 20,
    paddingBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#94a3b8',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    gap: 10,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tariffTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  code: {
    fontSize: 12,
    color: '#475569',
    fontFamily: 'monospace',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  priceBlock: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  priceDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#1e293b',
  },
  priceLabel: {
    fontSize: 11,
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  priceAccent: {
    color: '#facc15',
  },
  badge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeActive: {
    backgroundColor: '#14532d',
  },
  badgeInactive: {
    backgroundColor: '#450a0a',
  },
  badgeText: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
  formula: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    gap: 6,
  },
  formulaTitle: {
    fontSize: 13,
    color: '#facc15',
    fontWeight: '700',
  },
  formulaText: {
    fontSize: 13,
    color: '#94a3b8',
    fontFamily: 'monospace',
  },
  notice: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
  },
  noticeText: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 20,
  },
});
