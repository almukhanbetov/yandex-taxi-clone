import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_ORDERS = [
  { id: 1, from: 'Абая 10', to: 'Mega Center', tariff: 'Эконом', price: 1148, status: 'trip_finished', date: '17.05.2026' },
  { id: 2, from: 'Достык 5', to: 'Аэропорт', tariff: 'Бизнес', price: 3200, status: 'trip_finished', date: '16.05.2026' },
  { id: 3, from: 'Сейфуллина 10', to: 'ТЦ Есентай', tariff: 'Комфорт', price: 1870, status: 'trip_finished', date: '15.05.2026' },
];

export default function HistoryScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>История заказов</Text>
        <Text style={styles.subtitle}>{MOCK_ORDERS.length} поездки (тестовые)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {MOCK_ORDERS.map((order) => (
          <View key={order.id} style={styles.card}>
            <View style={styles.cardRow}>
              <Text style={styles.cardFrom}>📍 {order.from}</Text>
              <Text style={styles.cardPrice}>{order.price} ₸</Text>
            </View>
            <Text style={styles.cardTo}>🏁 {order.to}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.cardTariff}>{order.tariff}</Text>
              <Text style={styles.cardDate}>{order.date}</Text>
            </View>
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Реальные данные появятся после Stage 7.{'\n'}SQLite будет подключена в Stage 2.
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
    gap: 8,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardFrom: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
    flex: 1,
  },
  cardPrice: {
    fontSize: 16,
    color: '#facc15',
    fontWeight: 'bold',
  },
  cardTo: {
    fontSize: 14,
    color: '#94a3b8',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  cardTariff: {
    fontSize: 12,
    color: '#38bdf8',
    fontWeight: '600',
  },
  cardDate: {
    fontSize: 12,
    color: '#475569',
  },
  notice: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  noticeText: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 20,
  },
});
