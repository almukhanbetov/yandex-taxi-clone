import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_ADDRESSES = [
  { id: 1, title: 'Дом', address: 'Абая 10, Алматы', lat: 43.238949, lon: 76.889709 },
  { id: 2, title: 'Работа', address: 'Достык 5, Алматы', lat: 43.241200, lon: 76.930100 },
  { id: 3, title: 'Школа', address: 'Навои 208, Алматы', lat: 43.250000, lon: 76.900000 },
];

export default function AddressesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Мои адреса</Text>
        <Text style={styles.subtitle}>{MOCK_ADDRESSES.length} адреса (тестовые)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {MOCK_ADDRESSES.map((addr) => (
          <View key={addr.id} style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.iconBlock}>
                <Text style={styles.icon}>
                  {addr.title === 'Дом' ? '🏠' : addr.title === 'Работа' ? '🏢' : '🏫'}
                </Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.addrTitle}>{addr.title}</Text>
                <Text style={styles.addrText}>{addr.address}</Text>
                <Text style={styles.coords}>
                  {addr.lat.toFixed(6)}, {addr.lon.toFixed(6)}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Добавление/удаление адресов появится в Stage 12.{'\n'}
            Геокодер Яндекс будет подключён тогда же.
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
  iconBlock: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 22,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  addrTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  addrText: {
    fontSize: 13,
    color: '#94a3b8',
  },
  coords: {
    fontSize: 11,
    color: '#475569',
    fontFamily: 'monospace',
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
