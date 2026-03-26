import React from "react";
import { Alert } from "react-native";
import { Button } from "react-native-paper";
import { useTranslation } from "react-i18next";

export default function QuickExitButton() {
  const { t } = useTranslation();

  return (
    <Button
      mode="outlined"
      compact
      onPress={() => {
        Alert.alert(
          t("common.quickExit"),
          "Prototype: Quick Exit will later instantly navigate away and clear local session data.",
          [{ text: "OK" }]
        );
      }}
    >
      {t("common.quickExit")}
    </Button>
  );
}

