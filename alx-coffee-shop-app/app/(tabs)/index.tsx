import { View, Text, StatusBar, Image, ScrollView } from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LocationSelector from "@/components/LocationSelector";
import SearchBar from "@/components/SearchBar";
import Pill from "@/components/Pill";
import { COFFEE_DATA } from "@/constants/data";
import ProductCard from "@/components/ProductCard";

export default function Index() {
  const categories = ["All Coffee", "Machiatto", "Latte", "Americano", "Cappuccino"];
  const [selectedCategory, setSelectedCategory] = useState("All Coffee");

  return (
    <View className="flex-1 bg-white">
      {/* 🔥 Top Dark Section */}
      <View className="bg-[#313131] pt-8 pb-20 relative">
        <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

        {/* Text + search content */}
        <SafeAreaView className="px-6">
          <LocationSelector />
          <SearchBar />
        </SafeAreaView>

        {/* ✅ Floating image */}
        <View className="absolute bottom-[-70px] w-full items-center">
          <Image
            source={require("@/assets/images/Banner.png")}
            className="w-[320px] h-[160px] rounded-2xl"
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Pills BELOW the floating image */}
      <View className="mt-24 mb-2">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24 }}
        >
          {categories.map((cat) => (
            <Pill
              key={cat}
              label={cat}
              selected={selectedCategory === cat}
              onPress={() => setSelectedCategory(cat)}
            />
          ))}
        </ScrollView>
      </View>
        {/* Products Grid */}
        <ScrollView showsVerticalScrollIndicator={false}>

            <View className="px-6 mt-6 pb-6 flex-row flex-wrap justify-between">
                {COFFEE_DATA.filter(item => selectedCategory === "All Coffee" || item.category === selectedCategory).map((item) => (
                    <ProductCard key={item.id} item={item} />
                ))}
            </View>
        </ScrollView>

    </View>
  );
}
