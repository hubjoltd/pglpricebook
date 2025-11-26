import { Product } from "@/types/product";

export const getUniqueCategories = (products: Product[]): string[] => {
  const categories = products
    .map((p) => p.category)
    .filter((c): c is string => c !== undefined && c !== null);
  return Array.from(new Set(categories)).sort();
};
