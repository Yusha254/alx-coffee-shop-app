import { useState } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { COFFEE_DATA } from "@/constants/data";
import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";
import Button from "@/components/Button";

export default function OrderScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const product = COFFEE_DATA.find((p) => p.id === Number(id));
  const [isDelivery, setIsDelivery] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Address State
  const [address, setAddress] = useState({
    label: "Jl. Kpg Sutoyo",
    full: "Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.",
  });
  const [editModal, setEditModal] = useState(false);

  // Notes
  const [note, setNote] = useState("");

  // Payment dropdown
  const [showPayment, setShowPayment] = useState(false);

  const pickupLocations = [
    "City Mall Entrance",
    "Central Train Station Pickup Zone",
    "Community Market Pickup Point",
  ];
  const pickupLocation =
    pickupLocations[Math.floor(Math.random() * pickupLocations.length)];



  if (!product) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="font-Sora text-[#313131]">Order Not Found</Text>
      </View>
    );
  }
  const price = product.price.medium * quantity;
  const deliveryFee = isDelivery ? 1.0 : 0.0;
  const total = price + deliveryFee;
  return (
    <ScrollView className="flex-1 bg-white px-4" showsVerticalScrollIndicator={false}>
      <SafeAreaView>

        {/* Deliver / Pickup Toggle */}
        <View className="flex-row bg-[#F3F3F3] rounded-xl p-1 mt-4 w-full">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-lg ${isDelivery ? "bg-[#C67C4E]" : ""}`}
            onPress={() => setIsDelivery(true)}
          >
            <Text className={`text-center font-Sora text-base ${isDelivery ? "text-white" : "text-[#656565]"}`}>
              Deliver
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 py-3 rounded-lg ${!isDelivery ? "bg-[#C67C4E]" : ""}`}
            onPress={() => setIsDelivery(false)}
          >
            <Text className={`text-center font-Sora text-base ${!isDelivery ? "text-white" : "text-[#656565]"}`}>
              Pick Up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Address / Pickup Block */}
        <View className="mt-6">
          <Text className="font-Sora text-[18px] text-[#313131] font-semibold">
            {isDelivery ? "Delivery Address" : "Pickup Location"}
          </Text>

          <Text className="font-Sora text-[16px] text-[#313131] mt-2">
            {isDelivery ? address.label : pickupLocation}
          </Text>
          <Text className="text-[#7A7A7A] font-Sora text-[13px] mt-1">
            {isDelivery ? address.full : "We’ll notify the courier to meet you here."}
          </Text>

          {isDelivery && (
            <View className="flex-row space-x-3 mt-3">
              
              {/* Edit Address Button */}
              <TouchableOpacity
                className="flex-row items-center border border-[#C67C4E] rounded-full px-3 py-1.5"
                onPress={() => setEditModal(true)}
              >
                <Feather name="edit-3" size={16} color="#C67C4E" />
                <Text className="text-[#C67C4E] font-Sora ml-2 text-[13px]">Edit Address</Text>
              </TouchableOpacity>

              {/* Add Note */}
              <TouchableOpacity
                className="flex-row items-center border border-[#C67C4E] rounded-full px-3 py-1.5"
                onPress={() => setShowPayment(false)} // replace with note modal later
              >
                <Ionicons name="document-text-outline" size={16} color="#C67C4E" />
                <Text className="text-[#C67C4E] font-Sora ml-2 text-[13px]">Add Note</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Product Row */}
        <View className="mt-6 border-t border-[#E5E5E5] pt-6 flex-row items-center">
          <Image source={product.image} className="w-16 h-16 rounded-xl" />

          <View className="ml-4 flex-1">
            <Text className="font-Sora text-[16px] text-[#313131] font-semibold">
              {product.title}
            </Text>
            <Text className="text-[#7A7A7A] font-Sora text-[13px]">
              {product.category}
            </Text>
          </View>

          {/* Quantity Controls */}
          <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
              <Feather name="minus" size={18} color="#C67C4E" />
            </TouchableOpacity>

            <Text className="font-Sora text-[16px]">{quantity}</Text>

            <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
              <Feather name="plus" size={18} color="#C67C4E" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Discount Row */}
        <TouchableOpacity className="mt-6 flex-row items-center justify-between border border-[#E8E8E8] px-4 py-3 rounded-xl">
          <View className="flex-row items-center space-x-3">
            <MaterialIcons name="local-offer" size={18} color="#C67C4E" />
            <Text className="font-Sora text-[14px] text-[#313131]">1 Discount is Applied</Text>
          </View>
          <Feather name="chevron-right" size={20} color="#7A7A7A" />
        </TouchableOpacity>

        {/* Payment Dropdown */}
        <TouchableOpacity
          onPress={() => setShowPayment(!showPayment)}
          className="mt-6 flex-row items-center justify-between border border-[#E8E8E8] px-4 py-3 rounded-xl"
        >
          <View className="flex-row items-center space-x-3">
            <Ionicons name="wallet-outline" size={18} color="#C67C4E" />
            <Text className="font-Sora text-[14px] text-[#313131]">Cash / Wallet</Text>
          </View>
          <Feather name={showPayment ? "chevron-up" : "chevron-down"} size={20} color="#7A7A7A" />
        </TouchableOpacity>

        {showPayment && (
          <View className="mt-2 ml-10">
            <Text className="font-Sora text-[14px] text-[#313131]">Balance: $5.53</Text>
          </View>
        )}

        {/* Price Summary */}
        <View className="mt-6">
          <View className="flex-row justify-between">
            <Text className="text-[#7A7A7A] font-Sora text-[14px]">Price</Text>
            <Text className="font-Sora text-[14px]">${price.toFixed(2)}</Text>
          </View>

          <View className="flex-row justify-between mt-2">
            <Text className="text-[#7A7A7A] font-Sora text-[14px]">Delivery Fee</Text>
            <Text className="font-Sora text-[14px]">${deliveryFee.toFixed(2)}</Text>
          </View>
        </View>

        {/* Buy Button */}
        <View className="mt-8 mb-10">
          <Button title={`Order • $${total.toFixed(2)}`} onPress={() => router.push(`/order/${product.id}/delivery`)} />
        </View>

      </SafeAreaView>
    </ScrollView>
  );
}
