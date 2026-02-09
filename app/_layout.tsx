import "./globals.css";
import { Stack } from "expo-router";
import React, { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { useFonts, AveriaLibre_400Regular, AveriaLibre_700Bold } from "@expo-google-fonts/averia-libre";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Load fonts
  const [fontsLoaded] = useFonts({
    "AveriaLibre-Regular": AveriaLibre_400Regular,
    "AveriaLibre-Bold": AveriaLibre_700Bold,
  });

  // Hide splash after fonts loaded
  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
