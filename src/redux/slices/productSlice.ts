/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductDocument } from "../../models/product.model";

export interface CartItem {
  _id: string;
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  price: string;
  selectedOptions: Record<string, string>;
  imageUrl: string;
  customWood?: string;
  customFabric?: string;
}

export interface ProductState {
  items: ProductDocument[];
  selectedCategory: string;
  searchQuery: string;
  cart: CartItem[];
  wishlist: string[]; // List of product IDs
  activeProductId: string | null;
  enquiries: Array<{
    id: string;
    productId?: string;
    fullName: string;
    email: string;
    message: string;
    type: "quote" | "general" | "delivery";
    woodFinish?: string;
    fabricSelection?: string;
    timestamp: string;
  }>;
  recentlyViewed: string[]; // List of product IDs
}

const initialState: ProductState = {
  items: [],
  selectedCategory: "all",
  searchQuery: "",
  cart: [],
  wishlist: [],
  activeProductId: null,
  enquiries: [],
  recentlyViewed: []
};

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<ProductDocument[]>) => {
      state.items = action.payload;
    },
    selectCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setActiveProduct: (state, action: PayloadAction<string | null>) => {
      state.activeProductId = action.payload;
      if (action.payload && !state.recentlyViewed.includes(action.payload)) {
        state.recentlyViewed = [action.payload, ...state.recentlyViewed].slice(0, 4);
      }
    },
    addToCart: (state, action: PayloadAction<Omit<CartItem, "_id">>) => {
      // Find matches in existing cart items with identical options and custom choices if any
      const existingIndex = state.cart.findIndex(
        item =>
          item.productId === action.payload.productId &&
          JSON.stringify(item.selectedOptions) === JSON.stringify(action.payload.selectedOptions) &&
          item.customWood === action.payload.customWood &&
          item.customFabric === action.payload.customFabric
      );

      if (existingIndex > -1) {
        state.cart[existingIndex].quantity += action.payload.quantity;
      } else {
        const uniqueId = `cart-itm-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
        state.cart.push({ ...action.payload, _id: uniqueId });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter(item => item._id !== action.payload);
    },
    updateCartItemQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.cart.find(i => i._id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
    clearCart: (state) => {
      state.cart = [];
    },
    toggleWishlist: (state, action: PayloadAction<string>) => {
      const idx = state.wishlist.indexOf(action.payload);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
      } else {
        state.wishlist.push(action.payload);
      }
    },
    submitEnquiry: (state, action: PayloadAction<Omit<ProductState["enquiries"][0], "id" | "timestamp">>) => {
      const newEnquiry = {
        ...action.payload,
        id: `enq-${Date.now()}`,
        timestamp: new Date().toISOString()
      };
      state.enquiries.push(newEnquiry);
    }
  }
});

export const {
  setProducts,
  selectCategory,
  setSearchQuery,
  setActiveProduct,
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
  toggleWishlist,
  submitEnquiry
} = productSlice.actions;

export default productSlice.reducer;
