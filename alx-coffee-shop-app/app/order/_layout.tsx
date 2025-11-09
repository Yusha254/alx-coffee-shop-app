import { Stack } from "expo-router";
import { Pressable, View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Platform, StatusBar } from "react-native";

export default function OrderLayout() {
  return (
<Stack
  screenOptions={{
    header: () => (
      <View
        style={{
          paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 40, // safe top
          height: 80, // total header height
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 16,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Feather name="arrow-left" size={22} color="#313131" />
        </Pressable>
        <Text style={{ fontSize: 18, fontWeight: "600" }}>Order</Text>
        <Pressable>

        </Pressable>
      </View>
    ),
  }}
/>

  );
}
