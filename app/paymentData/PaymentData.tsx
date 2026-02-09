import React, { useState } from "react";
import {  View, Text, TextInput, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Entypo from '@expo/vector-icons/Entypo';

const steps = ["Rent Details", "Water Details", "Power Details"];

export default function DataForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  // Form state
  const [rentAccount, setRentAccount] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [phone, setPhone] = useState("");

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };
  const prev = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <View className="flex-col gap-4">
            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
              placeholder="Account Number"
              placeholderTextColor="rgb(209, 213, 219)"
              value={rentAccount}
              onChangeText={setRentAccount}
              className=" text-white text-[12px] px-4 py-3 rounded-md"
            />
            <MaterialIcons name="account-balance" size={20} color="rgb(160, 209, 0)" />
            </View>
            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
              placeholder="Recurrent Amount"
              placeholderTextColor="rgb(209, 213, 219)"
              value={rentAmount}
              onChangeText={setRentAmount}
              className=" text-white text-[12px] px-4 py-3 rounded-md"
            />
            <FontAwesome name="money" size={24}  color="rgb(160, 209, 0)" />
            </View>
            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
              placeholder="Phone number to prompt"
              placeholderTextColor="rgb(209, 213, 219)"
              value={phone}
              onChangeText={setPhone}
              className=" text-white text-[12px] px-4 py-3 rounded-md"
            />
            <Entypo name="old-phone" size={20} color="rgb(160, 209, 0)" />
            </View>
          </View>
        );
      case 1:
        return (
          <View className="flex-col gap-4">
            {/* Replace with water form fields */}
            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput 
            placeholder="Your Account Number"
            placeholderTextColor="rgb(209, 213, 219)"
            className=" text-white text-[12px] px-4 py-3 rounded-md" 
            />
            <MaterialIcons name="account-balance" size={20} color="rgb(160, 209, 0)" />
            </View>

            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
            placeholder="Recurrent Amount"
            placeholderTextColor="rgb(209, 213, 219)"
            className=" text-white text-[12px] px-4 py-3 rounded-md" 
              
              />
              <FontAwesome name="money" size={24}  color="rgb(160, 209, 0)" />
            </View>
            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
             placeholder="Phone number to prompt"
             placeholderTextColor="rgb(209, 213, 219)"
             className=" text-white text-[12px] px-4 py-3 rounded-md" 
             />
             <Entypo name="old-phone" size={20} color="rgb(160, 209, 0)" />
            </View>

          </View>
        );
      case 2:
        return (
          <View className="flex-col gap-4">
            {/* Replace with power form fields */}
            <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
             placeholder="Account Number"
              placeholderTextColor="rgb(209, 213, 219)"
              className=" text-white text-[12px] px-4 py-3 rounded-md" 
              />
              <MaterialIcons name="account-balance" size={20} color="rgb(160, 209, 0)" />
              
              </View>
              <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
             placeholder="Recurrent Amount"
              placeholderTextColor="rgb(209, 213, 219)"
              className=" text-white px-4 text-[12px] py-3 rounded-md" 
              />
                <FontAwesome name="money" size={24}  color="rgb(160, 209, 0)" />
              </View>
              <View className="flex-row justify-between rounded-md p-1  px-4 items-center bg-neutral-800">
            <TextInput
             placeholder="Phone number to prompt"
              placeholderTextColor="rgb(209, 213, 219)"
              className=" text-white text-[12px] px-4 py-3 rounded-md"
               />
               <Entypo name="old-phone" size={20} color="rgb(160, 209, 0)" />
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-900 p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Step Indicators */}
        <View className="flex-row justify-between mb-4">
          {steps.map((label, i) => (
            <View key={i} className="flex-1 items-center">
              <Text className={`text-xs font-bold ${step === i ? 'text-lime-400' : 'text-gray-400'}`}>{label}</Text>
              <View className={`h-1 w-full rounded-full mt-1 ${step >= i ? 'bg-lime-400' : 'bg-gray-600'}`} />
            </View>
          ))}
        </View>

        {/* Step Content */}
        <View className="p-4  rounded-xl mb-4">{renderStepContent()}</View>

        {/* Navigation Buttons */}
        <View className="flex-row justify-between">
          {step > 0 ? (
            <Pressable onPress={prev} className="px-6 py-3 bg-gray-600 rounded-md">
              <Text className="text-white text-sm">Back</Text>
            </Pressable>
          ) : <View />}

          {step < steps.length - 1 ? (
            <Pressable onPress={next} className="px-6 py-3 bg-lime-400 rounded-md">
              <Text className="text-gray-900 text-sm">Next</Text>
            </Pressable>
          ) : (
            <Pressable onPress={() => router.push("/")} className="px-6 py-3 bg-lime-400 rounded-md">
              <Text className="text-gray-900 text-sm">Submit</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
