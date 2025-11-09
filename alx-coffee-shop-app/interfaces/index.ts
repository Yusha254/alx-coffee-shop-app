import { GestureResponderEvent } from "react-native";
import React from "react";

type ButtonVariant = "primary" | "icon";
export type CoffeeSize = "small" | "medium" | "large";

export interface ButtonProps {
  variant?: ButtonVariant;
  title?: string;
  children?: React.ReactNode;
  onPress?: (e: GestureResponderEvent) => void;
  className?: string; // ✅ allow tailwind override
}

export interface Product {
  id: number;
  title: string;
  category: string;
  rating: number;
  description: string;
  image: any;
  price: {
    small: number;
    medium: number;
    large: number;
  };
}

export interface ProductCardProps {
  item: Product;
}

export interface PillProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}