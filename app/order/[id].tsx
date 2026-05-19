import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.idBlock}>
          <Text style={styles.idLabel}>Заказ</Text>
          <Text style={styles.idValue}>#{id ?? '—'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Клиент</Text>
          <Row label="Имя" value="Нурлан" />
          <Divider />
          <Row label="Телефон" value="+7 777 111 22 33" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Маршрут</Text>
          <Row label="Откуда" value="Абая 10, Алматы" />
          <Divider />
          <Row label="Куда" value="Mega Center, Алматы" />
          <Divider />
          <Row label="Координаты" value="43.238949, 76.889709 → ..." mono />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Поездка</Text>
          <Row label="Тариф" value="Эконом" />
          <Divider />
          <Row label="Расстояние" value="5.4 км" />
          <Divider />
          <Row label="Цена" value="1 148 ₸" accent />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Водитель</Text>
          <Row label="Имя" value="Айдос" />
          <Divider />
          <Row label="Машина" value="Toyota Camry" />
          <Divider />
          <Row label="Номер" value="777 ABC 02" mono />
          <Divider />
          <Row label="Рейтинг" value="★ 4.9" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Статус</Text>
          <Row label="Статус" value="Поездка завершена" green />
          <Divider />
          <Row label="Дата" value="17.05.2026 14:32" />
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Реальные данные из SQLite появятся в Stage 8.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type RowProps = {
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
  green?: boolean;
};

function Row({ label, value, mono, accent, green }: RowProps) {
  return (
    <View style={rowStyles.row}>
      <Text style={rowStyles.label}>{label}</Text>
      <Text
        style={[
          rowStyles.value,
          mono && rowStyles.mono,
          accent && rowStyles.accent,
          green && rowStyles.green,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

function Divider() {
  return <View style={rowStyles.divider} />;
}

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  label: {
    fontSize: 14,
    color: '#94a3b8',
  },
  value: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },
  mono: {
    fontFamily: 'monospace',
    fontSize: 12,
  },
  accent: {
    color: '#facc15',
    fontSize: 16,
  },
  green: {
    color: '#22c55e',
  },
  divider: {
    height: 1,
    backgroundColor: '#1e293b',
    marginVertical: 10,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 16,
    gap: 12,
  },
  idBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  idLabel: {
    fontSize: 16,
    color: '#94a3b8',
  },
  idValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#facc15',
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    padding: 16,
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  notice: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 14,
    marginTop: 4,
  },
  noticeText: {
    fontSize: 13,
    color: '#94a3b8',
    textAlign: 'center',
  },
});
