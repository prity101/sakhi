import "./i18n/i18n";
import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./navigation/RootNavigator";
import { paperTheme } from "./theme/paperTheme";
import { colors } from "./theme/colors";

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: "#E9EEF6" }}>
      <View
        style={{
          width: 420,
          maxWidth: "100%",
          minHeight: "100vh",
          alignSelf: "center",
          backgroundColor: colors.bg
        }}
      >
        <SafeAreaProvider>
          <PaperProvider theme={paperTheme}>
            <NavigationContainer>
              <RootNavigator />
            </NavigationContainer>
          </PaperProvider>
        </SafeAreaProvider>
      </View>
    </View>
  );
}

