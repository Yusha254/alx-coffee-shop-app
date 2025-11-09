import { Tabs } from "expo-router";
import { Feather } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopWidth: 0,
          elevation: 0,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Feather
              name="home"
              size={26}
              color={focused ? "#C67C4E" : "#9E9E9E"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favourites"
        options={{
          headerShown: true,
          headerTitle: "Favourites",
          headerTitleStyle: { fontFamily: "Sora_600SemiBold" },
          tabBarIcon: ({ focused }) => (
            <Feather
              name="heart"
              size={26}
              color={focused ? "#C67C4E" : "#9E9E9E"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          headerShown: true,
          headerTitle: "Cart",
          headerTitleStyle: { fontFamily: "Sora_600SemiBold" },
          tabBarIcon: ({ focused }) => (
            <Feather
              name="shopping-cart"
              size={26}
              color={focused ? "#C67C4E" : "#9E9E9E"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          headerShown: true,
          headerTitle: "Notifications",
          headerTitleStyle: { fontFamily: "Sora_600SemiBold" },
          tabBarIcon: ({ focused }) => (
            <Feather
              name="bell"
              size={26}
              color={focused ? "#C67C4E" : "#9E9E9E"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
