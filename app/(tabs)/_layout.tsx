import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: "#020617",
          borderTopColor: "#1e293b",
          borderTopWidth: 1,

          height: 72 + insets.bottom,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 14),
        },

        tabBarActiveTintColor: "#facc15",
        tabBarInactiveTintColor: "#94a3b8",

        tabBarLabelStyle: {
          fontSize: 9,
          fontWeight: "700",
        },

        tabBarIconStyle: {
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Карта",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "История",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="drivers"
        options={{
          title: "Водители",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="car-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="tariffs"
        options={{
          title: "Тарифы",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pricetag-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Профиль",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="addresses"
        options={{
          title: "Адреса",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="location-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="routes"
        options={{
          title: "Маршруты",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="navigate-outline" size={size - 4} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Настройки",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size - 4} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}