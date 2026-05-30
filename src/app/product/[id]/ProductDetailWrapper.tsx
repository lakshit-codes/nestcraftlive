"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../redux/store";
import { setActiveProduct } from "../../../redux/slices/productSlice";
import ProductDetail from "../../../components/products/ProductDetail";
import { useRouter } from "next/navigation";

export default function ProductDetailWrapper({ slug }: { slug: string }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const products = useSelector((state: RootState) => state.products.items);

  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    if (product) {
      dispatch(setActiveProduct(product._id));
    }
  }, [product, dispatch]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-serif font-semibold">Product Not Found</h2>
        <p className="text-sm text-zinc-500 mt-2">The design configuration you requested does not exist.</p>
      </div>
    );
  }

  return (
    <ProductDetail
      product={product}
      allProducts={products}
      onBackToCatalog={() => router.push("/shop")}
      onNavigateToProduct={(slug) => router.push(`/product/${slug}`)}
    />
  );
}
