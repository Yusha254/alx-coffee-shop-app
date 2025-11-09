import { useState } from "react";
import { View, Text, Pressable, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function LocationSelector() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Nairobi, Kenya");

  const options = [
    "Nairobi, Kenya",
    "Mombasa, Kenya",
    "Kisumu, Kenya",
  ];

  return (
    <View className="w-full">

      {/* Top label */}
      <Text className="text-white/70 font-Sora text-[12px] leading-[15px] tracking-[1px]">
        Location
      </Text>

      {/* Selected Location Row */}
      <Pressable
        onPress={() => setOpen((prev) => !prev)}
        className="flex-row items-center mt-1"
      >
        <Text className="text-white font-Sora font-semibold text-[14px] leading-[20px]">
          {selected}
        </Text>

        <Feather
          name={open ? "chevron-up" : "chevron-down"}
          size={18}
          color="#ffffff"
        />
      </Pressable>

      {/* Dropdown */}
      {open && (
        <View className="mt-2 bg-[#2b2b2b] rounded-lg py-2 shadow-xl">
          {options.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => {
                setSelected(item);
                setOpen(false);
              }}
              className="px-3 py-2"
            >
              <Text className="text-white/90 font-Sora text-[14px]">
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

    </View>
  );
}
