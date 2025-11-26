import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, Pressable, ActivityIndicator, Alert } from "react-native";
import Constants from "expo-constants";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useScreenInsets } from "@/hooks/useScreenInsets";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";
import { syncPrices, getLastSyncTime, setLastSyncTime } from "@/utils/priceSync";
import { RootStackParamList } from "@/navigation/RootNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SettingsScreen() {
  const { theme } = useTheme();
  const insets = useScreenInsets();
  const navigation = useNavigation<NavigationProp>();
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);

  useEffect(() => {
    loadLastSyncTime();
  }, []);

  const loadLastSyncTime = async () => {
    const timestamp = await getLastSyncTime();
    if (timestamp) {
      const date = new Date(timestamp);
      setLastSync(date.toLocaleString());
    }
  };

  const handleSyncPrices = async () => {
    setSyncing(true);
    try {
      const result = await syncPrices();
      const now = Date.now();
      await setLastSyncTime(now);
      await loadLastSyncTime();

      if (result.success) {
        Alert.alert(
          "Sync Complete",
          result.updatedCount > 0
            ? `${result.updatedCount} product price(s) updated successfully.`
            : "All prices are up to date."
        );
      } else {
        Alert.alert("Sync Failed", "Unable to sync prices. Please try again.");
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred while syncing prices.");
    } finally {
      setSyncing(false);
    }
  };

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
          Price Sync
        </ThemedText>
        <ThemedView
          style={[
            styles.card,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
                Sync Product Prices
              </ThemedText>
              {lastSync && (
                <ThemedText
                  style={[
                    styles.syncSubtext,
                    { color: theme.textSecondary, fontSize: Typography.caption.fontSize },
                  ]}
                >
                  Last synced: {lastSync}
                </ThemedText>
              )}
            </View>
            <Pressable
              onPress={handleSyncPrices}
              disabled={syncing}
              style={({ pressed }) => [
                styles.syncButton,
                {
                  backgroundColor: theme.primary,
                  opacity: pressed || syncing ? 0.7 : 1,
                },
              ]}
            >
              {syncing ? (
                <ActivityIndicator size="small" color={theme.buttonText} />
              ) : (
                <Feather name="refresh-cw" size={18} color={theme.buttonText} />
              )}
            </Pressable>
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

      <View style={styles.section}>
        <ThemedText
          style={[
            styles.sectionTitle,
            { fontSize: Typography.headingMedium.fontSize, fontWeight: Typography.headingMedium.fontWeight },
          ]}
        >
          Legal
        </ThemedText>
        <ThemedView
          style={[
            styles.card,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <Pressable
            onPress={() => navigation.navigate("PrivacyPolicy")}
            style={({ pressed }) => [
              styles.linkRow,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <ThemedText style={[styles.label, { fontSize: Typography.bodyRegular.fontSize }]}>
              Privacy Policy
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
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
  syncButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  syncSubtext: {
    marginTop: Spacing.xs,
  },
  linkRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
});
