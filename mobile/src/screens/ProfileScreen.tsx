import React from "react";
import { ScrollView, View } from "react-native";
import { Button, Card, Icon, Switch, Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import TopBar from "../components/TopBar";
import { colors } from "../theme/colors";
import { useSettings } from "../state/settings";

export default function ProfileScreen() {
  const { t } = useTranslation();
  const { language, setLanguage, anonymousMode, setAnonymousMode } = useSettings();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title="सखी" />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <Text variant="titleSmall" style={{ color: colors.mutedText, letterSpacing: 2 }}>
          PRIVACY
        </Text>
        <Text variant="headlineMedium" style={{ color: colors.text, marginTop: 8 }}>
          {t("profile.privacyTitle")}
        </Text>
        <Text style={{ color: colors.mutedText, marginTop: 10 }}>{t("profile.privacyDesc")}</Text>

        <Card style={{ marginTop: 16, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Icon source="eye-off" size={26} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium">{t("profile.anonymousMode")}</Text>
              <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 4 }}>
                {t("profile.anonymousModeDesc")}
              </Text>
            </View>
            <Switch value={anonymousMode} onValueChange={setAnonymousMode} />
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Icon source="delete-clock" size={26} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium">{t("profile.autoDelete")}</Text>
              <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 4 }}>
                {t("profile.autoDeleteDesc")}
              </Text>
              <View
                style={{
                  marginTop: 10,
                  alignSelf: "flex-start",
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 999,
                  backgroundColor: colors.primarySoft
                }}
              >
                <Text variant="labelSmall" style={{ color: colors.primary }}>
                  {t("profile.active7")}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: "#EEF3F8" }}>
          <Card.Content style={{ gap: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 23,
                  backgroundColor: colors.surface,
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <Icon source="shield-check" size={22} color={colors.primary} />
              </View>
              <Text variant="titleMedium">{t("profile.fullEncryption")}</Text>
            </View>
            <Text variant="bodySmall" style={{ color: colors.mutedText }}>
              {t("profile.fullEncryptionDesc")}
            </Text>
            <Button mode="outlined" onPress={() => {}} style={{ alignSelf: "flex-start" }}>
              {t("profile.settings")}
            </Button>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content style={{ gap: 10 }}>
            <Text variant="titleMedium">{t("common.language")}</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Button
                mode={language === "ne" ? "contained" : "outlined"}
                onPress={() => setLanguage("ne")}
                style={{ flex: 1 }}
              >
                {t("common.nepali")}
              </Button>
              <Button
                mode={language === "en" ? "contained" : "outlined"}
                onPress={() => setLanguage("en")}
                style={{ flex: 1 }}
              >
                {t("common.english")}
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Text
          style={{
            marginTop: 18,
            textAlign: "center",
            color: colors.mutedText,
            fontStyle: "italic"
          }}
        >
          “{t("profile.quote")}”
        </Text>

        <Text style={{ marginTop: 26, color: colors.mutedText, textAlign: "center" }}>
          {t("profile.needClarity")}
        </Text>
        <Button mode="contained" onPress={() => {}} style={{ marginTop: 10 }}>
          {t("profile.talkToUs")}
        </Button>
      </ScrollView>
    </View>
  );
}

