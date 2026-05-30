"use client";

import React, { useRef } from "react";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { setProducts } from "../redux/slices/productSlice";
import { INITIAL_PRODUCTS } from "../lib/db";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialized = useRef(false);
  if (!initialized.current) {
    store.dispatch(setProducts(INITIAL_PRODUCTS));
    initialized.current = true;
  }
  return <Provider store={store}>{children}</Provider>;
}
