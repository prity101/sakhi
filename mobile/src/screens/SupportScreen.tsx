import React, { useMemo, useState } from "react";
import { FlatList, View } from "react-native";
import { Button, Card, Icon, IconButton, Text, TextInput } from "react-native-paper";
import { useTranslation } from "react-i18next";
import TopBar from "../components/TopBar";
import { colors } from "../theme/colors";

type Message = { id: string; from: "user" | "sakhi"; text: string; time: string };

export default function SupportScreen() {
  const { t } = useTranslation();
  const [draft, setDraft] = useState("");

  const [messages, setMessages] = useState<Message[]>(
    useMemo(
      () => [
        {
          id: "m1",
          from: "user",
          text: "Hello Sakhi, I am feeling very anxious today and don't know who to talk to.",
          time: "10:24 AM"
        },
        {
          id: "m2",
          from: "sakhi",
          text: "Hello! Thank you for reaching out. It's natural to feel anxious, and I am here with you. Would you like to try a deep breathing exercise or would you prefer to explain more about how you're feeling? I'm listening.",
          time: "10:25 AM"
        }
      ],
      []
    )
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TopBar title="सखी" />
      <View style={{ padding: 16, paddingBottom: 0, flex: 1 }}>
        <Text variant="headlineMedium" style={{ color: colors.primary }}>
          {t("support.title")}
        </Text>
        <Text style={{ color: colors.mutedText, marginTop: 6 }}>{t("support.hello")}</Text>

        <Card style={{ marginTop: 12, borderRadius: 999, backgroundColor: colors.surface }}>
          <Card.Content style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Icon source="shield-check" size={18} color={colors.primary} />
            <Text style={{ color: colors.mutedText }}>{t("support.confidentiality")}</Text>
          </Card.Content>
        </Card>

        <FlatList
          style={{ marginTop: 12 }}
          data={messages}
          keyExtractor={(m) => m.id}
          renderItem={({ item }) => (
            <View
              style={{
                alignSelf: item.from === "user" ? "flex-end" : "flex-start",
                maxWidth: "85%",
                marginBottom: 12
              }}
            >
              <Card
                style={{
                  borderRadius: 18,
                  backgroundColor: item.from === "user" ? colors.cardDark : colors.surface
                }}
              >
                <Card.Content>
                  <Text style={{ color: item.from === "user" ? "white" : colors.text }}>
                    {item.text}
                  </Text>
                </Card.Content>
              </Card>
              <Text
                variant="bodySmall"
                style={{
                  color: colors.mutedText,
                  marginTop: 4,
                  alignSelf: item.from === "user" ? "flex-end" : "flex-start"
                }}
              >
                {item.time}
              </Text>
            </View>
          )}
        />

        <View style={{ flexDirection: "row", gap: 12, marginTop: 6 }}>
          <Button mode="contained-tonal" style={{ flex: 1 }} onPress={() => {}}>
            {t("support.tryBreathing")}
          </Button>
          <Button mode="contained-tonal" style={{ flex: 1 }} onPress={() => {}}>
            {t("support.readArticles")}
          </Button>
        </View>

        <Text
          style={{
            marginTop: 16,
            textAlign: "center",
            color: colors.mutedText,
            fontStyle: "italic"
          }}
        >
          “{t("support.quote")}”
        </Text>
      </View>

      <View
        style={{
          padding: 12,
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          backgroundColor: colors.bg
        }}
      >
        <IconButton icon="plus" onPress={() => {}} />
        <TextInput
          mode="outlined"
          placeholder={t("support.placeholder")}
          value={draft}
          onChangeText={setDraft}
          style={{ flex: 1, backgroundColor: colors.surface }}
        />
        <IconButton
          icon="send"
          containerColor={colors.primary}
          iconColor="white"
          onPress={() => {
            if (!draft.trim()) return;
            setMessages((prev) => [
              ...prev,
              {
                id: String(Date.now()),
                from: "user",
                text: draft.trim(),
                time: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })
              }
            ]);
            setDraft("");
          }}
        />
      </View>
    </View>
  );
}

