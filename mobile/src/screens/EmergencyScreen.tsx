import React, { useMemo, useState } from "react";
import { Alert, Linking, View } from "react-native";
import { Button, Card, Icon, Text } from "react-native-paper";
import { useTranslation } from "react-i18next";
import TopBar from "../components/TopBar";
import { colors } from "../theme/colors";

export default function EmergencyScreen() {
  const { t } = useTranslation();
  const [locationActive, setLocationActive] = useState(false);

  const emergencyNumber = useMemo(() => "100", []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title={t("emergency.title")} />
      <View style={{ padding: 16, flex: 1 }}>
        <Text variant="headlineMedium" style={{ color: colors.text, marginTop: 8 }}>
          {t("emergency.areYouSafe")}
        </Text>
        <Text variant="bodyMedium" style={{ color: colors.mutedText, marginTop: 10 }}>
          {t("emergency.helpIsTapAway")}
        </Text>

        <Card
          style={{
            marginTop: 18,
            borderRadius: 140,
            alignSelf: "center",
            width: 260,
            height: 260,
            backgroundColor: colors.danger,
            justifyContent: "center"
          }}
          onPress={() => {
            void Linking.openURL(`tel:${emergencyNumber}`);
          }}
        >
          <Card.Content style={{ alignItems: "center" }}>
            <Icon source="phone" size={44} color="white" />
            <Text variant="titleLarge" style={{ color: "white", marginTop: 14 }}>
              {t("emergency.callNow")}
            </Text>
            <Text variant="bodyMedium" style={{ color: "#FFECEC", marginTop: 8 }}>
              {t("emergency.emergencyServices")}
            </Text>
          </Card.Content>
        </Card>

        <Card
          style={{ marginTop: 20, borderRadius: 18, backgroundColor: "#E8E6FF" }}
          onPress={() => {
            Alert.alert(
              t("emergency.alertTrusted"),
              "Prototype: will send SMS to 3 trusted contacts once backend + SMS provider are connected.",
              [{ text: "OK" }]
            );
          }}
        >
          <Card.Content style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Icon source="account-group" size={26} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium" style={{ color: colors.text }}>
                {t("emergency.alertTrusted")}
              </Text>
              <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 4 }}>
                {t("emergency.alertTrustedDesc")}
              </Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Icon source="map-marker" size={26} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text variant="titleMedium" style={{ color: colors.text }}>
                {t("emergency.shareLocation")}
              </Text>
              <Text variant="bodySmall" style={{ color: colors.mutedText, marginTop: 4 }}>
                {t("emergency.shareLocationDesc")}
              </Text>
            </View>
            <Button
              mode={locationActive ? "contained" : "outlined"}
              onPress={() => setLocationActive((v) => !v)}
            >
              {locationActive ? "On" : "Off"}
            </Button>
          </Card.Content>
        </Card>

        <View
          style={{
            marginTop: 12,
            borderRadius: 18,
            backgroundColor: "#D5D5D5",
            height: 160,
            justifyContent: "flex-end",
            overflow: "hidden"
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              paddingHorizontal: 12,
              paddingVertical: 10,
              flexDirection: "row",
              alignItems: "center",
              gap: 10
            }}
          >
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: locationActive ? colors.danger : "#9AA8B7"
              }}
            />
            <Text style={{ color: colors.text }}>{t("emergency.locationActive")}</Text>
          </View>
        </View>

        <Text
          style={{
            marginTop: 18,
            textAlign: "center",
            color: colors.mutedText,
            fontStyle: "italic"
          }}
        >
          “{t("emergency.quote")}”
        </Text>
      </View>
    </View>
  );
}

