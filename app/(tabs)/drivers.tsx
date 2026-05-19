import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_DRIVERS = [
  { id: 1, name: 'Айдос', car: 'Toyota Camry', plate: '777 ABC 02', rating: 4.9, is_active: true },
  { id: 2, name: 'Нурлан', car: 'Hyundai Sonata', plate: '505 KZ 02', rating: 4.8, is_active: true },
  { id: 3, name: 'Арман', car: 'Kia Rio', plate: '123 QAZ 02', rating: 4.7, is_active: false },
];

export default function DriversScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Водители</Text>
        <Text style={styles.subtitle}>{MOCK_DRIVERS.length} водителя (тестовые)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {MOCK_DRIVERS.map((driver) => (
          <View key={driver.id} style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{driver.name[0]}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.name}>{driver.name}</Text>
                <Text style={styles.car}>{driver.car}</Text>
                <Text style={styles.plate}>{driver.plate}</Text>
              </View>
              <View style={styles.right}>
                <Text style={styles.rating}>★ {driver.rating}</Text>
                <View style={[styles.badge, driver.is_active ? styles.badgeActive : styles.badgeInactive]}>
                  <Text style={styles.badgeText}>
                    {driver.is_active ? 'Активен' : 'Откл.'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            CRUD-управление водителями появится в Stage 9.{'\n'}SQLite будет подключена в Stage 2.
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
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#facc15',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  car: {
    fontSize: 13,
    color: '#94a3b8',
  },
  plate: {
    fontSize: 12,
    color: '#475569',
    fontFamily: 'monospace',
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  rating: {
    fontSize: 14,
    color: '#facc15',
    fontWeight: 'bold',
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
