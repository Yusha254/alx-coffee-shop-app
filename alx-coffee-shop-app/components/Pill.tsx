// components/Pill.tsx
import React from "react";
import { Text, Pressable } from "react-native";
import { PillProps } from "@/interfaces";


const Pill: React.FC<PillProps> = ({ label, selected = false, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      className={`
        px-4 py-1.5 rounded-full border 
        ${selected ? "bg-[#C67C4E] border-[#C67C4E]" : "bg-[#F9F2ED] border-[#F9F2ED]"}
        mr-2
      `}
    >
      <Text className={`
        text-sm font-semibold 
        ${selected ? "text-white" : "text-black"}
      `}>
        {label}
      </Text>
    </Pressable>
  );
};

export default Pill;
