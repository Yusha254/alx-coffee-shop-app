import { View, Text, Image, ScrollView } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { COFFEE_DATA } from "@/constants/data";
import { Feather } from "@expo/vector-icons";
import SizeSelector from "@/components/SizeSelector"
import { CoffeeSize } from "@/interfaces";
import Button from "@/components/Button";


export default function ProductDetail() {
  const [selectedSize, setSelectedSize] = useState<CoffeeSize>("medium");
  const { id } = useLocalSearchParams();
  const product = COFFEE_DATA.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="font-Sora text-[#313131]">Product Not Found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white px-4" showsVerticalScrollIndicator={false}>

      {/* ✅ Add top spacing so content starts below header */}
      <SafeAreaView>
        
        {/* Product Image */}
        <Image
          source={product.image}
          className="w-full h-60 rounded-[40px]"
          resizeMode="cover"
        />

        {/* Main content */}
        <View className="px-6 mt-6">
          {/* Title + Iced/Hot */}
          <View className="flex-row justify-between items-start">
            <View>
              <Text className="font-Sora text-[24px] font-semibold text-[#313131]">
                {product.title}
              </Text>
              <Text className="text-[#7A7A7A] font-Sora text-[14px] mt-1">
                Iced / Hot
              </Text>
            </View>

            {/* Icons */}
            <View className="flex-row space-x-3">
              <View className="h-10 w-10 bg-[#F9F2ED] rounded-xl items-center justify-center mx-1">
                <Feather name="truck" size={18} color="#C67C4E" />
              </View>
              <View className="h-10 w-10 bg-[#F9F2ED] rounded-xl items-center justify-center mx-1">
                <Feather name="droplet" size={18} color="#C67C4E" />
              </View>
              <View className="h-10 w-10 bg-[#F9F2ED] rounded-xl items-center justify-center mx-1">
                <Feather name="coffee" size={18} color="#C67C4E" />
              </View>
            </View>
          </View>

          {/* Rating */}
          <View className="flex-row items-center mt-4">
            <Feather name="star" size={18} color="#C67C4E" />
            <Text className="ml-2 font-Sora text-[16px] text-[#313131] font-semibold">
              {product.rating}
            </Text>
            <Text className="ml-1 text-[#7A7A7A] font-Sora text-[14px]">
              (120 reviews)
            </Text>
          </View>

          {/* Divider */}
          <View className="h-[1px] bg-[#E3E3E3] my-6" />

          {/* Description */}
          <Text className="font-Sora text-[18px] text-[#313131] font-semibold">
            Description
          </Text>
          <Text className="font-Sora text-[14px] text-[#7A7A7A] leading-6 mt-2">
            {product.description}
          </Text>
          <SizeSelector onChange={(s) => {
            const mapped =
            s === "S" ? "small" :
            s === "M" ? "medium" :
            "large";

            setSelectedSize(mapped);
          }} />

        </View>
        {/* ✅ Bottom Bar */}
        <View className="w-full flex-row items-center justify-between bg-white px-6 py-5 mt-8 rounded-3xl shadow-lg">

          {/* LEFT: PRICE */}
          <View>
            <Text className="font-Sora text-[16px] text-[#7A7A7A]">Price</Text>
            <Text className="font-Sora text-[24px] font-semibold text-[#313131] mt-1">
              KSh {product.price[selectedSize]}
            </Text>
          </View>

          {/* RIGHT: BUY NOW BUTTON */}
          <View className="items-end">
            <Button title="Buy Now" onPress={() => router.push(`/order/${product.id}`)}/>
          </View>

        </View>

      </SafeAreaView>
    </ScrollView>
  );
};