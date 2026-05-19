import { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import {
  getDatabaseStats,
  clearOnlyOrders,
  resetDatabaseData,
  type DatabaseStats,
} from '@/database/db';

// Конфигурация строк таблицы статистики
const STAT_ROWS: { key: keyof DatabaseStats; icon: string }[] = [
  { key: 'users',           icon: '👤' },
  { key: 'drivers',         icon: '🚗' },
  { key: 'tariffs',         icon: '🏷' },
  { key: 'orders',          icon: '📋' },
  { key: 'user_addresses',  icon: '📍' },
  { key: 'favorite_routes', icon: '⭐' },
];

const EMPTY_STATS: DatabaseStats = {
  users: 0, drivers: 0, tariffs: 0,
  orders: 0, user_addresses: 0, favorite_routes: 0,
};

export default function SettingsScreen() {
  const [stats, setStats] = useState<DatabaseStats>(EMPTY_STATS);

  // Перезагружать статистику каждый раз, когда открывается вкладка
  useFocusEffect(
    useCallback(() => {
      setStats(getDatabaseStats());
    }, [])
  );

  function handleClearOrders() {
    Alert.alert(
      'Очистить историю',
      'Все заказы будут удалены. Продолжить?',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Очистить',
          style: 'destructive',
          onPress: () => {
            clearOnlyOrders();
            setStats(getDatabaseStats());
          },
        },
      ]
    );
  }

  function handleResetDatabase() {
    Alert.alert(
      'Сбросить базу данных',
      'Все данные будут удалены и пересозданы тестовые записи. Продолжить?',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Сбросить',
          style: 'destructive',
          onPress: () => {
            resetDatabaseData();
            setStats(getDatabaseStats());
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Настройки</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>База данных SQLite</Text>

        <View style={styles.card}>
          {STAT_ROWS.map(({ key, icon }, index) => {
            const count = stats[key];
            return (
              <View key={key}>
                <View style={styles.statRow}>
                  <Text style={styles.statIcon}>{icon}</Text>
                  <Text style={styles.statTable}>{key}</Text>
                  <Text style={[styles.statCount, count > 0 && styles.statCountActive]}>
                    {count}
                  </Text>
                </View>
                {index < STAT_ROWS.length - 1 && <View style={styles.divider} />}
              </View>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Действия</Text>

        <TouchableOpacity style={styles.buttonDanger} onPress={handleClearOrders}>
          <Text style={styles.buttonDangerText}>🗑 Очистить историю заказов</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonDestructive} onPress={handleResetDatabase}>
          <Text style={styles.buttonDestructiveText}>⚠️ Сбросить базу SQLite</Text>
        </TouchableOpacity>

        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Yandex Taxi Clone MVP</Text>
          <Text style={styles.appStage}>Stage 3 — SQLite Stats</Text>
          <Text style={styles.appNote}>taxi.db · expo-sqlite 16</Text>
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
  },
  content: {
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 2,
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    overflow: 'hidden',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 10,
  },
  statIcon: {
    fontSize: 18,
    width: 24,
  },
  statTable: {
    flex: 1,
    fontSize: 14,
    color: '#ffffff',
    fontFamily: 'monospace',
  },
  statCount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#475569',
    minWidth: 28,
    textAlign: 'right',
  },
  statCountActive: {
    color: '#facc15',
  },
  divider: {
    height: 1,
    backgroundColor: '#1e293b',
    marginHorizontal: 14,
  },
  buttonDanger: {
    backgroundColor: '#1c1917',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  buttonDangerText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ef4444',
  },
  buttonDestructive: {
    backgroundColor: '#1c0a0a',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#7f1d1d',
  },
  buttonDestructiveText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fca5a5',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 4,
  },
  appVersion: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  appStage: {
    fontSize: 13,
    color: '#facc15',
    fontWeight: '600',
  },
  appNote: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
  },
});
