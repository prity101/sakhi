import React from "react";
import { View } from "react-native";
import { IconButton, Text } from "react-native-paper";
import { colors } from "../theme/colors";
import LanguageToggle from "./LanguageToggle";
import QuickExitButton from "./QuickExitButton";

export default function TopBar({
  title,
  onMenuPress
}: {
  title?: string;
  onMenuPress?: () => void;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingTop: 8,
        paddingBottom: 8,
        backgroundColor: colors.bg
      }}
    >
      <IconButton icon="menu" onPress={onMenuPress} />
      <View style={{ flex: 1 }}>
        {title ? (
          <Text variant="titleMedium" style={{ color: colors.primary }}>
            {title}
          </Text>
        ) : null}
      </View>
      <LanguageToggle />
      <QuickExitButton />
    </View>
  );
}
