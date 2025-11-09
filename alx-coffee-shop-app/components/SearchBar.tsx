import { View, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import Button from "@/components/Button"; // your icon button component

export default function SearchBar() {
  return (
    <View className="w-full flex-row items-center my-8">

      {/* Search Input Box */}
      <View className="flex-row items-center bg-[#3A3A3A] flex-1 rounded-xl px-4 py-1.5 mr-3">
        <Feather name="search" size={18} color="#ffffffcc" />

        <TextInput
          placeholder="Search coffee..."
          placeholderTextColor="#cccccc"
          className="text-white font-Sora ml-3 flex-1"
        />
      </View>

      {/* Separate Filter Button */}
      <Button variant="icon">
        <Feather name="sliders" size={18} color="white" />
      </Button>

    </View>
  );
}
