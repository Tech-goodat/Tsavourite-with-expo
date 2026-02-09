import React, { useState } from "react";
import { TextInput, View, Pressable, Text, Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from "expo-router";
import { Image } from "expo-image";

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [passwordHidden, setPasswordHidden] = useState(true);

  const router = useRouter();

  const handleLogin = () => {
    if (!phoneNumber || !password) {
      Alert.alert("Error", "Please enter both phone number and password");
      return;
    }
    console.log("Phone:", phoneNumber);
    console.log("Password:", password);
    Alert.alert("Success", "Login submitted!");
    
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-900">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Image */}
          <View className="w-full items-center justify-center">
            <Image source={require('../../assets/images/bg.png')} style={{width:310, height:310}} />
          </View>

          {/* Page Title */}
          <View className="flex w-full items-center mt-10 mb-8">
            <AppText className="text-gray-300 text-4xl">Sign In To Your</AppText>
            <AppText className="text-lime-400 text-4xl">Account .</AppText>
          </View>

          {/* Input Fields */}
          <View className="flex w-full gap-4">
            {/* Phone Number */}
            <View className="flex-row w-full items-center px-4 justify-between bg-neutral-800 rounded-md p-1">
              <TextInput
                placeholder="Phone Number"
                placeholderTextColor="rgb(209, 213, 219)"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                className="text-white px-4 py-3 flex-1"
              />
              <FontAwesome5 name="microphone-alt" size={20} color="rgb(160, 209, 0)" />
            </View>

            {/* Password with toggle */}
            <View className="flex-row w-full items-center px-4 justify-between bg-neutral-800 rounded-md p-1">
              <TextInput
                placeholder="Password"
                placeholderTextColor="rgb(209, 213, 219)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={passwordHidden}
                className="text-white px-4 flex-1"
              />
              <Pressable onPress={() => setPasswordHidden(!passwordHidden)}>
                <MaterialCommunityIcons
                  name={passwordHidden ? "eye" : "eye-off"}
                  size={20}
                  color="rgb(160, 209, 0)"
                />
              </Pressable>
            </View>
          </View>

          {/* Submit Button */}
          <View className="w-full mt-6">
            <Pressable
              onPress={handleLogin}
              className="bg-lime-400 py-3 rounded-full items-center"
            >
              <Text className="text-neutral-900 text-lg font-bold">Login</Text>
            </Pressable>
          </View>

          {/* Navigation */}
          <View className="w-full flex-row mt-7 items-center justify-center">
            <AppText className="text-white items-center">Don't have an account?</AppText>
            <Pressable onPress={() => router.push("/auth/Signup")}>
              <AppText className="text-lime-400 items-center ml-3">Create One</AppText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
