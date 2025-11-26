import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import Constants from "expo-constants";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useScreenInsets } from "@/hooks/useScreenInsets";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const insets = useScreenInsets();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: Spacing.lg,
        paddingBottom: insets.paddingBottom,
      }}
    >
      <View style={styles.section}>
        <ThemedText
          style={[
            styles.sectionTitle,
            { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight },
          ]}
        >
          PDF Export
        </ThemedText>
        <ThemedView
          style={[
            styles.card,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <View style={styles.settingRow}>
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              Default Format
            </ThemedText>
            <ThemedText
              style={[styles.value, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              PDF
            </ThemedText>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.settingRow}>
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              Include Date
            </ThemedText>
            <ThemedText
              style={[styles.value, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              Yes
            </ThemedText>
          </View>
        </ThemedView>
      </View>

      <View style={styles.section}>
        <ThemedText
          style={[
            styles.sectionTitle,
            { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight },
          ]}
        >
          About
        </ThemedText>
        <ThemedView
          style={[
            styles.card,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <View style={styles.settingRow}>
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              App Name
            </ThemedText>
            <ThemedText
              style={[styles.value, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              PGL PriceBook
            </ThemedText>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.settingRow}>
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              Version
            </ThemedText>
            <ThemedText
              style={[styles.value, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              {Constants.expoConfig?.version || "1.0.0"}
            </ThemedText>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.settingRow}>
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              Company
            </ThemedText>
            <ThemedText
              style={[styles.value, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              PGL
            </ThemedText>
          </View>
        </ThemedView>
      </View>

      <View style={styles.section}>
        <ThemedText
          style={[
            styles.sectionTitle,
            { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight },
          ]}
        >
          Help
        </ThemedText>
        <ThemedView
          style={[
            styles.card,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <View style={styles.settingRow}>
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              Quick Start Guide
            </ThemedText>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <ThemedText
            style={[
              styles.helpText,
              { color: theme.textSecondary, fontSize: Typography.caption.fontSize },
            ]}
          >
            • Switch between Retail and Wholesale tabs to view different price lists
          </ThemedText>
          <ThemedText
            style={[
              styles.helpText,
              { color: theme.textSecondary, fontSize: Typography.caption.fontSize },
            ]}
          >
            • Use the search bar to quickly find products
          </ThemedText>
          <ThemedText
            style={[
              styles.helpText,
              { color: theme.textSecondary, fontSize: Typography.caption.fontSize },
            ]}
          >
            • Tap the share icon to export price lists as PDF
          </ThemedText>
          <ThemedText
            style={[
              styles.helpText,
              { color: theme.textSecondary, fontSize: Typography.caption.fontSize },
            ]}
          >
            • All prices are available offline
          </ThemedText>
        </ThemedView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  card: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  label: {
    flex: 1,
  },
  value: {
    marginLeft: Spacing.md,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: Spacing.sm,
  },
  helpText: {
    marginTop: Spacing.xs,
    lineHeight: 20,
  },
});
