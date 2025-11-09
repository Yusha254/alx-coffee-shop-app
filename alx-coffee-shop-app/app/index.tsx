import { View, Text, ImageBackground, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Button from "@/components/Button";

export default function Index() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black">
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Top Image Section */}
      <View className="flex-1 mt-4">
        <ImageBackground
          source={require("@/assets/images/image-onboarding.png")}
          resizeMode="cover"
          className="w-full h-full"
        >
          {/* Fade Gradient From Image to Black */}
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.4)", "rgba(0,0,0,0.8)", "#000"]}
            style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "5%",
            }}
          />      
        </ImageBackground>
      </View>

      <SafeAreaView className="px-4 pb-10">
        <View className="mt-[-120px]"> 
          {/* Pull the text upward slightly into the gradient overlap */}
          <Text className="text-white text-center font-semibold text-[32px] leading-[48px] tracking-[0.5px] font-Sora px-4">
            Fall in Love with Coffee in Blissful Delight!
          </Text>
          <Text className="text-white text-center opacity-80 text-[14px] leading-[21px] tracking-[1px] font-Sora mt-4 px-2">
            Welcome to our cozy coffee corner, where every cup is a delightful for you.
          </Text>
          {/* Button */}
          <View className="mt-8">
            <Button 
              title="Get Started" 
              onPress={() => router.replace("/(tabs)")} 
            />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
