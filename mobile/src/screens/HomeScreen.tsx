import React from "react";
import { Image, ScrollView, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import { colors } from "../theme/colors";
import TopBar from "../components/TopBar";

type Props = { navigation: any };

export default function HomeScreen({ navigation }: Props) {
  const { t } = useTranslation();

  const go = (routeName: "Emergency" | "Report") => {
    const parent = navigation.getParent?.();
    if (parent?.navigate) parent.navigate(routeName);
    else navigation.navigate?.(routeName);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title="सखी" />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <Text variant="headlineMedium" style={{ color: colors.primary, marginTop: 12 }}>
          {t("home.headline")}
        </Text>
        <Text variant="bodyMedium" style={{ color: colors.mutedText, marginTop: 10 }}>
          {t("home.subhead")}
        </Text>

        <Card style={{ marginTop: 16, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=60"
              }}
              style={{ height: 150, borderRadius: 14 }}
            />
          </Card.Content>
        </Card>

        <Card
          style={{ marginTop: 16, borderRadius: 18, backgroundColor: colors.cardDark }}
          onPress={() => go("Emergency")}
        >
          <Card.Content>
            <Text variant="titleMedium" style={{ color: "white" }}>
              {t("home.getHelp")}
            </Text>
            <Text variant="bodySmall" style={{ color: "#D7E6F2", marginTop: 6 }}>
              {t("home.getHelpDesc")}
            </Text>
          </Card.Content>
        </Card>

        <Card
          style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.primarySoft }}
          onPress={() => go("Report")}
        >
          <Card.Content>
            <Text variant="titleMedium" style={{ color: colors.primary }}>
              {t("home.reportIncident")}
            </Text>
            <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 6 }}>
              {t("home.reportIncidentDesc")}
            </Text>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.cardLight }}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: colors.primary }}>
              {t("home.talk")}
            </Text>
            <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 6 }}>
              {t("home.talkDesc")}
            </Text>
          </Card.Content>
        </Card>

        <Text variant="titleMedium" style={{ marginTop: 22, color: colors.text }}>
          {t("home.furtherSupport")}
        </Text>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: colors.text }}>
              {t("home.rights")}
            </Text>
            <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 6 }}>
              {t("home.rightsDesc")}
            </Text>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: colors.text }}>
              {t("home.resources")}
            </Text>
            <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 6 }}>
              {t("home.resourcesDesc")}
            </Text>
          </Card.Content>
        </Card>

        <Text
          style={{
            marginTop: 22,
            textAlign: "center",
            color: colors.mutedText,
            fontStyle: "italic"
          }}
        >
          “Change starts with yourself, and you are not alone in this journey.”
        </Text>
      </ScrollView>
    </View>
  );
}
