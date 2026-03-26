import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Button, Card, RadioButton, Text, TextInput } from "react-native-paper";
import { useTranslation } from "react-i18next";
import TopBar from "../components/TopBar";
import { colors } from "../theme/colors";

export default function ReportScreen() {
  const { t } = useTranslation();
  const [safety, setSafety] = useState<"safe" | "help">("safe");
  const [anonymous, setAnonymous] = useState<"yes" | "no">("yes");
  const [description, setDescription] = useState("");

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title="सखी" />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: 12 }}>
          <Text variant="headlineMedium" style={{ color: colors.text }}>
            {t("report.title")}
          </Text>
          <Text style={{ color: colors.mutedText }}>
            {t("report.step", { current: 2, total: 4 })}
          </Text>
        </View>

        <View
          style={{
            height: 5,
            backgroundColor: "#D7E2EE",
            borderRadius: 99,
            marginTop: 10,
            overflow: "hidden"
          }}
        >
          <View style={{ width: "50%", height: 5, backgroundColor: colors.primary }} />
        </View>

        <Card style={{ marginTop: 16, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content>
            <Text variant="titleMedium">{t("report.areYouSafe")}</Text>
            <View style={{ marginTop: 12, gap: 10 }}>
              <Button
                mode={safety === "safe" ? "contained" : "outlined"}
                onPress={() => setSafety("safe")}
                buttonColor={safety === "safe" ? colors.primary : undefined}
              >
                {t("report.yesSafe")}
              </Button>
              <Button
                mode={safety === "help" ? "contained" : "outlined"}
                onPress={() => setSafety("help")}
                buttonColor={safety === "help" ? colors.danger : undefined}
                textColor={safety === "help" ? "white" : undefined}
              >
                {t("report.noHelp")}
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content>
            <Text variant="titleMedium">{t("report.anonymousQ")}</Text>
            <RadioButton.Group
              onValueChange={(v) => setAnonymous(v as "yes" | "no")}
              value={anonymous}
            >
              <View style={{ marginTop: 12, gap: 8 }}>
                <Card
                  style={{
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor: anonymous === "yes" ? colors.primary : colors.border,
                    backgroundColor: colors.surface
                  }}
                  onPress={() => setAnonymous("yes")}
                >
                  <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton value="yes" />
                    <View>
                      <Text>{t("report.anonymousYes")}</Text>
                      <Text variant="bodySmall" style={{ color: colors.mutedText }}>
                        {t("report.anonymousYesDesc")}
                      </Text>
                    </View>
                  </Card.Content>
                </Card>
                <Card
                  style={{
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor: anonymous === "no" ? colors.primary : colors.border,
                    backgroundColor: colors.surface
                  }}
                  onPress={() => setAnonymous("no")}
                >
                  <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton value="no" />
                    <View>
                      <Text>{t("report.anonymousNo")}</Text>
                      <Text variant="bodySmall" style={{ color: colors.mutedText }}>
                        {t("report.anonymousNoDesc")}
                      </Text>
                    </View>
                  </Card.Content>
                </Card>
              </View>
            </RadioButton.Group>
          </Card.Content>
        </Card>

        <Card style={{ marginTop: 12, borderRadius: 18, backgroundColor: colors.surface }}>
          <Card.Content>
            <Text variant="titleMedium">{t("report.describe")}</Text>
            <TextInput
              mode="outlined"
              placeholder={t("report.placeholder")}
              value={description}
              onChangeText={setDescription}
              multiline
              style={{ marginTop: 12, minHeight: 140 }}
            />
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
          “{t("report.quote")}”
        </Text>

        <View style={{ flexDirection: "row", gap: 12, marginTop: 18 }}>
          <Button mode="text" style={{ flex: 1 }} onPress={() => {}}>
            {t("common.saveDraft")}
          </Button>
          <Button mode="contained" style={{ flex: 1 }} onPress={() => {}}>
            {t("common.continue")}
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}

