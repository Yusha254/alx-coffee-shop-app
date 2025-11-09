import { TouchableOpacity, Text } from "react-native";
import { ButtonProps } from "@/interfaces";


export default function Button({
  variant = "primary",
  title,
  children,
  onPress,
  className
}: ButtonProps) {

  const baseStyles = "items-center justify-center my-2 mx-1";

  const variants = {
    primary: "w-full h-14 bg-[#C67C4E] rounded-2xl px-5 py-4",
    icon: "w-14 h-14 bg-[#C67C4E] rounded-xl p-3",
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`${baseStyles} ${variants[variant]} ${className || ""}`}
    >
      {title ? (
        <Text
          className="text-white text-base"
          style={{ fontFamily: "Sora_600SemiBold" }}
        >
          {title}
        </Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}
