export interface Product {
  id: string;
  name: string;
  retailPrice: number;
  wholesalePrice: number;
  description?: string;
  category?: string;
  imageUrl?: string;
}
