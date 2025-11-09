import { useState } from "react";
import { View, Text, Pressable } from "react-native";

const SIZES = ["S", "M", "L"];

export default function SizeSelector({ onChange }: { onChange?: (size: string) => void }) {
  const [selected, setSelected] = useState("M"); // ✅ default medium

  const handleSelect = (size: string) => {
    setSelected(size);
    onChange?.(size);
  };

  return (
    <View className="mt-4">
      <Text className="font-Sora text-[18px] font-semibold text-[#313131] mb-3">
        Size
      </Text>

      <View className="flex-row justify-center gap-4">
        {SIZES.map((size) => {
          const active = selected === size;
          return (
            <Pressable
              key={size}
              onPress={() => handleSelect(size)}
              className={`
                w-20 h-14 rounded-2xl items-center justify-center border
                ${active ? "border-[#C67C4E] bg-[#E5C3A6]" : "bg-[#F9F2ED] border-[#E3E3E3]"}
              `}
            >
              <Text
                className={`
                  font-Sora text-[18px]
                  ${active ? "text-[#C67C4E] font-semibold" : "text-[#313131]"}
                `}
              >
                {size}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
