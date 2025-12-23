import type { Product } from "../types/product";

export const initialProducts: Product[] = [
  {
    id: 1,
    name: "iPhone 15",
    price: 999,
    category: "Electronics",
    stock: 20,
    description: "Latest Apple smartphone",
  },
  {
    id: 2,
    name: "MacBook Air M2",
    price: 1299,
    category: "Electronics",
    stock: 10,
    description: "Apple laptop with M2 chip",
  },
  {
    id: 3,
    name: "Nike Air Max",
    price: 180,
    category: "Footwear",
    stock: 35,
    description: "Comfortable running shoes",
  },
  {
    id: 4,
    name: "Office Chair",
    price: 250,
    category: "Furniture",
    stock: 12,
    description: "Ergonomic office chair",
  },
  {
    id: 5,
    name: "Bluetooth Headphones",
    price: 150,
    category: "Accessories",
    stock: 40,
    description: "Noise cancelling headphones",
  },
  {
    id: 6,
    name: "Smart Watch",
    price: 299,
    category: "Electronics",
    stock: 18,
    description: "Fitness tracking smartwatch",
  },
];
