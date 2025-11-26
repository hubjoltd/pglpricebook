import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Pressable
          onPress={() => onSelectCategory(null)}
          style={({ pressed }) => [
            styles.chip,
            {
              backgroundColor: selectedCategory === null ? theme.primary : theme.backgroundDefault,
              borderColor: selectedCategory === null ? theme.primary : theme.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <ThemedText
            style={[
              styles.chipText,
              {
                color: selectedCategory === null ? theme.buttonText : theme.text,
                fontSize: Typography.caption.fontSize,
                fontWeight: Typography.caption.fontWeight,
              },
            ]}
          >
            All
          </ThemedText>
        </Pressable>

        {categories.map((category) => (
          <Pressable
            key={category}
            onPress={() => onSelectCategory(category)}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: selectedCategory === category ? theme.primary : theme.backgroundDefault,
                borderColor: selectedCategory === category ? theme.primary : theme.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.chipText,
                {
                  color: selectedCategory === category ? theme.buttonText : theme.text,
                  fontSize: Typography.caption.fontSize,
                  fontWeight: Typography.caption.fontWeight,
                },
              ]}
            >
              {category}
            </ThemedText>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    textAlign: "center",
  },
});
