import { View, Text, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import Button from "@/components/Button";

export default function DeliveryTracking() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-white px-4" showsVerticalScrollIndicator={false}>
      <SafeAreaView>

        {/* Header */}
        <Text className="font-Sora text-[22px] text-[#313131] font-semibold mt-4">
          Track Order
        </Text>
        <Text className="font-Sora text-[14px] text-[#7A7A7A] mt-1">
          Order #{id} is on the way
        </Text>

        {/* Progress Steps */}
        <View className="mt-8 ml-1">
          {[
            { label: "Order Confirmed", done: true },
            { label: "Brewed & Ready", done: true },
            { label: "Out for Delivery", done: false },
          ].map((step, index) => (
            <View key={index} className="flex-row items-center mb-6">
              <View
                className={`w-5 h-5 rounded-full border-2 ${
                  step.done ? "border-[#C67C4E] bg-[#C67C4E]" : "border-[#C67C4E]"
                }`}
              />
              <Text
                className={`ml-3 font-Sora text-[15px] ${
                  step.done ? "text-[#313131]" : "text-[#7A7A7A]"
                }`}
              >
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Courier Card */}
        <View className="mt-2 border border-[#E8E8E8] rounded-2xl p-4 flex-row items-center">
          <Image
            source={{ uri: "https://i.pravatar.cc/100?img=12" }} // placeholder rider profile
            className="w-14 h-14 rounded-full"
          />

          <View className="ml-4 flex-1">
            <Text className="font-Sora text-[16px] font-semibold text-[#313131]">
              Your Courier is John
            </Text>
            <Text className="font-Sora text-[13px] text-[#7A7A7A] mt-1">
              Arriving in 10 - 15 minutes
            </Text>
          </View>

          <Feather name="phone" size={22} color="#C67C4E" />
        </View>

        {/* Map Placeholder */}
        <View className="mt-6 bg-[#F3F3F3] h-48 rounded-2xl items-center justify-center">
          <Feather name="map-pin" size={42} color="#C67C4E" />
          <Text className="text-[#7A7A7A] font-Sora text-[13px] mt-2">
            Map Preview
          </Text>
        </View>

        {/* Button */}
        <View className="mt-10 mb-12">
          <Button
            title="Order Received"
            onPress={() => router.replace("/")}
          />
        </View>

      </SafeAreaView>
    </ScrollView>
  );
}
