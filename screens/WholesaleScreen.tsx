import React, { useState, useEffect, useLayoutEffect } from "react";
import { View, StyleSheet, FlatList, Pressable, ActivityIndicator, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { RootStackParamList } from "@/navigation/RootNavigator";
import { ThemedText } from "@/components/ThemedText";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { useTheme } from "@/hooks/useTheme";
import { useScreenInsets } from "@/hooks/useScreenInsets";
import { Product } from "@/types/product";
import { getProducts } from "@/utils/storage";
import { generatePricePDF } from "@/utils/pdfExport";
import { getUniqueCategories } from "@/utils/categories";
import { Spacing, Typography } from "@/constants/theme";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function WholesaleScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const insets = useScreenInsets();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={handleExportPDF}
          style={({ pressed }) => [styles.headerButton, { opacity: pressed ? 0.6 : 1 }]}
          hitSlop={8}
        >
          <Feather name="share-2" size={22} color={theme.primary} />
        </Pressable>
      ),
    });
  }, [navigation, products]);

  useEffect(() => {
    loadProducts();

    const unsubscribe = navigation.addListener("focus", () => {
      loadProducts();
    });

    return unsubscribe;
  }, [navigation]);

  const loadProducts = async () => {
    try {
      const loadedProducts = await getProducts();
      setProducts(loadedProducts);
    } catch (error) {
      Alert.alert("Error", "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      await generatePricePDF(filteredProducts, "wholesale");
    } catch (error) {
      Alert.alert("Export Failed", "Unable to generate PDF. Please try again.");
    }
  };

  const categories = getUniqueCategories(products);
  
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === null || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.backgroundRoot }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Search products..." />
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            priceType="wholesale"
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
          />
        )}
        contentContainerStyle={{
          paddingTop: Spacing.sm,
          paddingBottom: insets.paddingBottom,
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="package" size={48} color={theme.textSecondary} />
            <ThemedText
              style={[
                styles.emptyText,
                { color: theme.textSecondary, fontSize: Typography.bodyRegular.fontSize },
              ]}
            >
              No products found
            </ThemedText>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerButton: {
    marginRight: Spacing.lg,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Spacing["4xl"],
  },
  emptyText: {
    marginTop: Spacing.lg,
  },
});
