import { Product } from "@/types/product";
import { getProducts, saveProducts } from "@/utils/storage";

export interface PriceUpdate {
  productId: string;
  retailPrice?: number;
  wholesalePrice?: number;
  timestamp: number;
}

let syncCounter = 0;

export const mockFetchPriceUpdates = async (): Promise<PriceUpdate[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  syncCounter++;
  
  const fixtureUpdates: PriceUpdate[][] = [
    [],
    [
      { productId: "1", retailPrice: 159.99, wholesalePrice: 129.99, timestamp: Date.now() },
      { productId: "6", retailPrice: 329.99, wholesalePrice: 279.99, timestamp: Date.now() },
    ],
    [],
    [
      { productId: "2", retailPrice: 249.99, wholesalePrice: 199.99, timestamp: Date.now() },
    ],
    [],
    [],
  ];

  const updateIndex = (syncCounter - 1) % fixtureUpdates.length;
  return fixtureUpdates[updateIndex];
};

export const applyPriceUpdates = async (updates: PriceUpdate[]): Promise<number> => {
  if (updates.length === 0) {
    return 0;
  }

  const products = await getProducts();
  let updatedCount = 0;

  const updatedProducts = products.map((product) => {
    const update = updates.find((u) => u.productId === product.id);
    if (update) {
      updatedCount++;
      return {
        ...product,
        retailPrice: update.retailPrice ?? product.retailPrice,
        wholesalePrice: update.wholesalePrice ?? product.wholesalePrice,
      };
    }
    return product;
  });

  await saveProducts(updatedProducts);
  return updatedCount;
};

export const syncPrices = async (): Promise<{ success: boolean; updatedCount: number }> => {
  try {
    const updates = await mockFetchPriceUpdates();
    const updatedCount = await applyPriceUpdates(updates);
    return { success: true, updatedCount };
  } catch (error) {
    console.error("Error syncing prices:", error);
    return { success: false, updatedCount: 0 };
  }
};

export const getLastSyncTime = async (): Promise<number | null> => {
  try {
    const AsyncStorage = (await import("@react-native-async-storage/async-storage")).default;
    const data = await AsyncStorage.getItem("@pgl_last_sync");
    return data ? parseInt(data, 10) : null;
  } catch (error) {
    console.error("Error getting last sync time:", error);
    return null;
  }
};

export const setLastSyncTime = async (timestamp: number): Promise<void> => {
  try {
    const AsyncStorage = (await import("@react-native-async-storage/async-storage")).default;
    await AsyncStorage.setItem("@pgl_last_sync", timestamp.toString());
  } catch (error) {
    console.error("Error setting last sync time:", error);
  }
};
