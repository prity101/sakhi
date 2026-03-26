import React from "react";
import { Button } from "react-native-paper";
import { useSettings } from "../state/settings";

export default function LanguageToggle() {
  const { language, setLanguage } = useSettings();
  const next = language === "ne" ? "en" : "ne";

  return (
    <Button
      mode="outlined"
      compact
      onPress={() => setLanguage(next)}
      style={{ marginRight: 8 }}
    >
      {language === "ne" ? "EN" : "ने"}
    </Button>
  );
}

