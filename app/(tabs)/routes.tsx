import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_ROUTES = [
  { id: 1, title: 'На работу', from: 'Дом — Абая 10', to: 'Работа — Достык 5' },
  { id: 2, title: 'Домой', from: 'Работа — Достык 5', to: 'Дом — Абая 10' },
  { id: 3, title: 'Школа', from: 'Дом — Абая 10', to: 'Школа — Навои 208' },
];

export default function RoutesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Избранные маршруты</Text>
        <Text style={styles.subtitle}>{MOCK_ROUTES.length} маршрута (тестовые)</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {MOCK_ROUTES.map((route) => (
          <View key={route.id} style={styles.card}>
            <Text style={styles.routeTitle}>{route.title}</Text>
            <View style={styles.routeBody}>
              <View style={styles.routeLine}>
                <View style={styles.dot} />
                <Text style={styles.routePoint}>{route.from}</Text>
              </View>
              <View style={styles.connector} />
              <View style={styles.routeLine}>
                <View style={[styles.dot, styles.dotTo]} />
                <Text style={styles.routePoint}>{route.to}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Создание/удаление маршрутов появится в Stage 13.{'\n'}
            Маршруты строятся из сохранённых адресов.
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
    gap: 12,
  },
  routeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#facc15',
  },
  routeBody: {
    gap: 0,
  },
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22c55e',
  },
  dotTo: {
    backgroundColor: '#ef4444',
  },
  connector: {
    width: 1,
    height: 16,
    backgroundColor: '#334155',
    marginLeft: 4.5,
  },
  routePoint: {
    fontSize: 13,
    color: '#94a3b8',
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
