import React from "react";
import { Text, TextProps } from "react-native";

interface AppTextProps extends TextProps {
  children: React.ReactNode;
  bold?: boolean; // optional prop to use bold variant
}

export default function AppText({ children, style, bold = false, ...props }: AppTextProps) {
  return (
    <Text
      {...props}
      style={[
        { fontFamily: bold ? "AveriaLibre-Bold" : "AveriaLibre-Regular" },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
