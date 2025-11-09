import { View, Text, Image, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Button from "@/components/Button";
import { ProductCardProps } from "@/interfaces";
import { router } from "expo-router";

export default function ProductCard({ item }: ProductCardProps) {
  return (
    <Pressable
      onPress={() => router.push(`/product/${item.id}`)}
      className="bg-[#F9F2ED] p-1 rounded-2xl w-40 m-2"
    >
      {/* Image */}
      <View className="relative">
        <Image
          source={item.image}
          className="w-full h-36 rounded-xl"
          resizeMode="cover"
        />

        {/* Rating badge */}
        <View className="absolute right-2 top-2 bg-black/20 px-2 py-1 rounded-full flex-row items-center">
          <Feather name="star" size={12} color="gold" />
          <Text className="text-white font-Sora text-[12px] ml-1">
            {item.rating}
          </Text>
        </View>
      </View>

      {/* Title */}
      <Text className="mt-2 text-[#313131] font-Sora font-semibold text-[16px]">
        {item.title}
      </Text>

      {/* Category */}
      <Text className="text-[#7A7A7A] font-Sora text-[12px] mt-1">
        {item.category}
      </Text>

      {/* Price + add button */}
      <View className="flex-row items-center justify-between mt-3">
        <Text className="text-[#313131] font-Sora font-bold text-[18px]">
          ${item.price.medium.toFixed(2)}
        </Text>

        <Button
          variant="icon"
          className="h-10 w-10"
          onPress={(e) => {
            e.stopPropagation(); // ✅ prevent navigation when pressing "+"
          }}
        >
          <Feather name="plus" size={14} color="white" />
        </Button>
      </View>
    </Pressable>
  );
}
