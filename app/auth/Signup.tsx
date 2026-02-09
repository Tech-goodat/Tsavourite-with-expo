import React, { useState } from "react";
import { TextInput, View, Pressable, Text, Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import AppText from "../components/AppText";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRouter } from "expo-router";
import { Image } from "expo-image";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [confirmHidden, setConfirmHidden] = useState(true);

  const router = useRouter();

  const handleSignup = () => {
    if (!username || !phoneNumber || !password || !confirmPassword) {
      Alert.alert("Error", "All required fields must be filled");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    console.log("Username:", username);
    console.log("Phone:", phoneNumber);
    console.log("Password:", password);

    Alert.alert("Success", "Account created!");
    router.push("/paymentData/PaymentData");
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
            <Image source={require('../../assets/images/bg.png')} style={{ width: 310, height: 310 }} />
          </View>

          {/* Page Title */}
          <View className="flex w-full items-center mt-6 mb-8">
            <AppText className="text-gray-300 text-4xl">Create A Tsavourite</AppText>
            <AppText className="text-lime-400 text-4xl">Account .</AppText>
          </View>

          {/* Input Fields */}
          <View className="flex w-full gap-4">
            {/* Username */}
            <View className="flex-row w-full items-center px-4 justify-between bg-neutral-800 rounded-md p-1">
              <TextInput
                placeholder="Username"
                placeholderTextColor="rgb(209, 213, 219)"
                value={username}
                onChangeText={setUsername}
                className="text-white px-4 py-3 flex-1"
              />
              <FontAwesome5 name="microphone-alt" size={20} color="rgb(160, 209, 0)" />
            </View>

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

            {/* Password */}
            <View className="flex-row w-full items-center px-4 justify-between bg-neutral-800 rounded-md p-1">
              <TextInput
                placeholder="Create password"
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

            {/* Confirm Password */}
            <View className="flex-row w-full items-center px-4 justify-between bg-neutral-800 rounded-md p-1">
              <TextInput
                placeholder="Confirm password"
                placeholderTextColor="rgb(209, 213, 219)"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={confirmHidden}
                className="text-white px-4 flex-1"
              />
              <Pressable onPress={() => setConfirmHidden(!confirmHidden)}>
                <MaterialCommunityIcons
                  name={confirmHidden ? "eye" : "eye-off"}
                  size={20}
                  color="rgb(160, 209, 0)"
                />
              </Pressable>
            </View>
          </View>

          {/* Submit Button */}
          <View className="w-full mt-6">
            <Pressable
              onPress={handleSignup}
              className="bg-lime-400 py-3 rounded-full items-center"
            >
              <Text className="text-neutral-900 text-lg font-bold">Open Account</Text>
            </Pressable>
          </View>

          {/* Navigation */}
          <View className="w-full flex-row mt-3 items-center justify-center">
            <AppText className="text-white items-center">Already have an account?</AppText>
            <Pressable onPress={() => router.push("/auth/Login")}>
              <AppText className="text-lime-400 items-center ml-3">Sign In</AppText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Signup;
