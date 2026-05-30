"use client";

import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import ProductGrid from "../../components/products/ProductGrid";
import { useRouter } from "next/navigation";

export default function ShopPage() {
  const products = useSelector((state: RootState) => state.products.items);
  const router = useRouter();

  const handleProductClick = (slug: string) => {
    router.push(`/product/${slug}`);
  };

  return <ProductGrid products={products} onProductClick={handleProductClick} />;
}
