import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Tabs from "./Tabs";
import EmergencyScreen from "../screens/EmergencyScreen";
import ReportScreen from "../screens/ReportScreen";
import { SettingsProvider } from "../state/settings";

export type RootStackParamList = {
  Tabs: undefined;
  Emergency: undefined;
  Report: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <SettingsProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="Emergency" component={EmergencyScreen} />
        <Stack.Screen name="Report" component={ReportScreen} />
      </Stack.Navigator>
    </SettingsProvider>
  );
}

