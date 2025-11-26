import React, { useState, useEffect, useLayoutEffect } from "react";
import { View, StyleSheet, ScrollView, Dimensions, Pressable, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Product } from "@/types/product";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { toggleFavorite, isFavorite as checkIsFavorite } from "@/utils/favorites";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface ProductDetailScreenProps {
  route: {
    params: {
      product: Product;
    };
  };
}

export default function ProductDetailScreen({ route }: ProductDetailScreenProps) {
  const { product } = route.params;
  const { theme } = useTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    checkFavoriteStatus();
  }, [product.id]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={handleToggleFavorite}
          style={({ pressed }) => [styles.headerButton, { opacity: pressed ? 0.6 : 1 }]}
          hitSlop={8}
        >
          {isFavorited ? (
            <View style={styles.heartContainer}>
              <Feather 
                name="heart" 
                size={20} 
                color={theme.primary}
                style={styles.heartFilled}
              />
              <Feather 
                name="heart" 
                size={22} 
                color={theme.primary}
                style={styles.heartOutline}
              />
            </View>
          ) : (
            <Feather name="heart" size={22} color={theme.text} />
          )}
        </Pressable>
      ),
    });
  }, [navigation, isFavorited, theme]);

  const checkFavoriteStatus = async () => {
    try {
      const favorited = await checkIsFavorite(product.id);
      setIsFavorited(favorited);
    } catch (error) {
      console.error("Error checking favorite status:", error);
      setIsFavorited(false);
    }
  };

  const handleToggleFavorite = async () => {
    const previousStatus = isFavorited;
    setIsFavorited(!isFavorited);
    
    try {
      const newStatus = await toggleFavorite(product.id);
      setIsFavorited(newStatus);
    } catch (error) {
      setIsFavorited(previousStatus);
      Alert.alert("Error", "Failed to update favorite status. Please try again.");
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingBottom: insets.bottom + Spacing.xl,
      }}
    >
      {product.imageUrl && (
        <Image
          source={{ uri: product.imageUrl }}
          style={styles.headerImage}
          contentFit="cover"
        />
      )}

      <View style={styles.content}>
        <ThemedText
          style={[
            styles.name,
            {
              fontSize: Typography.headingLarge.fontSize,
              fontWeight: Typography.headingLarge.fontWeight,
            },
          ]}
        >
          {product.name}
        </ThemedText>

        {product.category && (
          <ThemedView
            style={[styles.categoryBadge, { backgroundColor: theme.backgroundSecondary }]}
          >
            <ThemedText
              style={[
                styles.categoryText,
                { color: theme.textSecondary, fontSize: Typography.caption.fontSize },
              ]}
            >
              {product.category}
            </ThemedText>
          </ThemedView>
        )}

        <View style={styles.pricesContainer}>
          <View style={styles.priceRow}>
            <ThemedText
              style={[styles.priceLabel, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              Retail Price
            </ThemedText>
            <ThemedText
              style={[
                styles.priceValue,
                {
                  color: theme.primary,
                  fontSize: Typography.priceLarge.fontSize,
                  fontWeight: Typography.priceLarge.fontWeight,
                },
              ]}
            >
              ₹{product.retailPrice.toFixed(2)}
            </ThemedText>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.priceRow}>
            <ThemedText
              style={[styles.priceLabel, { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize }]}
            >
              Wholesale Price
            </ThemedText>
            <ThemedText
              style={[
                styles.priceValue,
                {
                  fontSize: Typography.priceLarge.fontSize,
                  fontWeight: Typography.priceLarge.fontWeight,
                },
              ]}
            >
              ₹{product.wholesalePrice.toFixed(2)}
            </ThemedText>
          </View>
        </View>

        {product.description && (
          <View style={styles.descriptionContainer}>
            <ThemedText
              style={[
                styles.sectionTitle,
                {
                  fontSize: Typography.headingMedium.fontSize,
                  fontWeight: Typography.headingMedium.fontWeight,
                },
              ]}
            >
              Description
            </ThemedText>
            <ThemedText
              style={[
                styles.description,
                { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize },
              ]}
            >
              {product.description}
            </ThemedText>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 0.75,
  },
  content: {
    padding: Spacing.lg,
  },
  name: {
    marginBottom: Spacing.sm,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  categoryText: {},
  pricesContainer: {
    marginBottom: Spacing["2xl"],
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  priceLabel: {},
  priceValue: {},
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  descriptionContainer: {
    marginTop: Spacing.md,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  description: {
    lineHeight: 24,
  },
  headerButton: {
    marginRight: Spacing.lg,
  },
  heartContainer: {
    position: "relative",
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  heartFilled: {
    position: "absolute",
  },
  heartOutline: {
    position: "absolute",
  },
});
