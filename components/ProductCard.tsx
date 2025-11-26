import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Product } from "@/types/product";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";

interface ProductCardProps {
  product: Product;
  priceType: "retail" | "wholesale";
  onPress?: () => void;
}

export function ProductCard({ product, priceType, onPress }: ProductCardProps) {
  const { theme } = useTheme();
  const price = priceType === "retail" ? product.retailPrice : product.wholesalePrice;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: pressed ? theme.backgroundSecondary : theme.backgroundDefault,
          borderColor: theme.border,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={styles.content}>
        {product.imageUrl && (
          <Image source={{ uri: product.imageUrl }} style={styles.image} contentFit="cover" />
        )}
        <View style={styles.info}>
          <ThemedText style={[styles.name, { fontSize: Typography.bodyLarge.fontSize }]}>
            {product.name}
          </ThemedText>
          <ThemedText
            style={[
              styles.price,
              {
                color: priceType === "retail" ? theme.primary : theme.text,
                fontSize: Typography.priceRegular.fontSize,
                fontWeight: Typography.priceRegular.fontWeight,
              },
            ]}
          >
            ₱{price.toFixed(2)}
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: BorderRadius.sm,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  content: {
    padding: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.xs,
  },
  info: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    flex: 1,
    marginRight: Spacing.md,
  },
  price: {
    flexShrink: 0,
  },
});
