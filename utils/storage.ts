import AsyncStorage from "@react-native-async-storage/async-storage";
import { Product } from "@/types/product";

const STORAGE_KEY = "@pgl_products";

export const getProducts = async (): Promise<Product[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return getDefaultProducts();
  } catch (error) {
    console.error("Error loading products:", error);
    return getDefaultProducts();
  }
};

export const saveProducts = async (products: Product[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error("Error saving products:", error);
  }
};

export const getDefaultProducts = (): Product[] => {
  return [
    {
      id: "1",
      name: "Premium Steel Pipes - 6m",
      retailPrice: 1250.0,
      wholesalePrice: 950.0,
      description: "High-grade steel pipes, 6 meter length, corrosion resistant",
      category: "Steel Products",
    },
    {
      id: "2",
      name: "Copper Wire 2.5mm",
      retailPrice: 450.0,
      wholesalePrice: 350.0,
      description: "Pure copper electrical wire, 2.5mm thickness",
      category: "Electrical",
    },
    {
      id: "3",
      name: "PVC Conduit 20mm",
      retailPrice: 85.0,
      wholesalePrice: 65.0,
      description: "Durable PVC electrical conduit, 20mm diameter",
      category: "Electrical",
    },
    {
      id: "4",
      name: "Cement Bag 50kg",
      retailPrice: 320.0,
      wholesalePrice: 280.0,
      description: "Premium Portland cement, 50kg bag",
      category: "Construction Materials",
    },
    {
      id: "5",
      name: "Paint Roller Set",
      retailPrice: 180.0,
      wholesalePrice: 140.0,
      description: "Professional paint roller with tray and handle",
      category: "Painting Supplies",
    },
    {
      id: "6",
      name: "Hammer Drill 800W",
      retailPrice: 2800.0,
      wholesalePrice: 2300.0,
      description: "Professional grade hammer drill, 800W power",
      category: "Power Tools",
    },
    {
      id: "7",
      name: "Safety Helmet",
      retailPrice: 250.0,
      wholesalePrice: 190.0,
      description: "Industrial safety helmet, CE certified",
      category: "Safety Equipment",
    },
    {
      id: "8",
      name: "Measuring Tape 5m",
      retailPrice: 95.0,
      wholesalePrice: 75.0,
      description: "Heavy-duty measuring tape, 5 meter length",
      category: "Hand Tools",
    },
    {
      id: "9",
      name: "LED Work Light",
      retailPrice: 580.0,
      wholesalePrice: 450.0,
      description: "Portable LED work light, 50W, rechargeable",
      category: "Lighting",
    },
    {
      id: "10",
      name: "Screwdriver Set 12pc",
      retailPrice: 420.0,
      wholesalePrice: 330.0,
      description: "Professional screwdriver set with 12 pieces",
      category: "Hand Tools",
    },
    {
      id: "11",
      name: "Plywood Sheet 18mm",
      retailPrice: 1850.0,
      wholesalePrice: 1550.0,
      description: "Marine grade plywood, 18mm thickness, 8x4 feet",
      category: "Wood Products",
    },
    {
      id: "12",
      name: "Door Hinges (Pair)",
      retailPrice: 120.0,
      wholesalePrice: 95.0,
      description: "Stainless steel door hinges, heavy duty",
      category: "Hardware",
    },
    {
      id: "13",
      name: "Angle Grinder 900W",
      retailPrice: 2200.0,
      wholesalePrice: 1800.0,
      description: "Heavy duty angle grinder, 900W motor",
      category: "Power Tools",
    },
    {
      id: "14",
      name: "Extension Cable 10m",
      retailPrice: 380.0,
      wholesalePrice: 310.0,
      description: "Heavy duty extension cable, 10 meter length",
      category: "Electrical",
    },
    {
      id: "15",
      name: "Tile Adhesive 20kg",
      retailPrice: 450.0,
      wholesalePrice: 370.0,
      description: "Premium tile adhesive, 20kg bag",
      category: "Construction Materials",
    },
  ];
};
