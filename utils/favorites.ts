import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "@pgl_favorites";

export const getFavorites = async (): Promise<string[]> => {
  const data = await AsyncStorage.getItem(FAVORITES_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveFavorites = async (favorites: string[]): Promise<void> => {
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};

export const toggleFavorite = async (productId: string): Promise<boolean> => {
  const favorites = await getFavorites();
  const isFavorite = favorites.includes(productId);
  
  const newFavorites = isFavorite
    ? favorites.filter((id) => id !== productId)
    : [...favorites, productId];
  
  await saveFavorites(newFavorites);
  return !isFavorite;
};

export const isFavorite = async (productId: string): Promise<boolean> => {
  const favorites = await getFavorites();
  return favorites.includes(productId);
};
