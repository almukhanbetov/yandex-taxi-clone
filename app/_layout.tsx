import 'react-native-reanimated';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from '@/database/db';

export default function RootLayout() {
  // Инициализация SQLite при первом запуске приложения
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="order/[id]"
          options={{
            headerShown: true,
            title: 'Детали заказа',
            headerStyle: { backgroundColor: '#020617' },
            headerTintColor: '#facc15',
            headerTitleStyle: { color: '#ffffff', fontWeight: 'bold' },
          }}
        />
      </Stack>
      <StatusBar style="light" />
    </>
  );
}
