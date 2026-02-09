import { SafeAreaView } from "react-native-safe-area-context";
import AppText from "./components/AppText";
import "./globals.css";
import { View } from "react-native";
import {Text, Pressable} from "react-native";
import{Image} from "expo-image";
import { useRouter } from "expo-router";


export default function Index() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1  bg-neutral-900">
      <View className="flex flex-col items-center justify-center">
        <AppText className="text-4xl text-lime-400">
          <Text>Tsavo<Text className="text-white">Rite</Text></Text>
        </AppText>
      </View>
      <View className="flex w-full items-center justify-center mt-[30px]">
        <Image source={require ('../assets/images/landing.png')} style={{width:300, height:300}}/>
      </View>
      <View className="flex  w-full mt-[40px] items-center text-center">
        <View className=" w-full flex flex-col items-center justify-center">
          <AppText className="text-4xl text-white text-center  ">Effortless, <AppText className="text-lime-400">Two Step</AppText> Payment</AppText> 
          <AppText className="text-white mt-6">Spare The Hustle For Another Day !</AppText> 
        </View>
      </View>
      <View className="mt-7 flex w-full items-center justify-center">
        <Pressable onPress={()=>router.push("/auth/Login")} className="bg-lime-400 w-[90%] py-3 rounded-full items-center justify-center">
          <Text className="text-neutral-900 text-lg font-bold">Get Started</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
