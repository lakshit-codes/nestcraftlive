"use client";

import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import Hero from "../components/home/Hero";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const products = useSelector((state: RootState) => state.products.items);
  const router = useRouter();

  const handleNavigate = (route: string, slug?: string | null) => {
    if (route === "shop") {
      router.push("/shop");
    } else if (route === "product" && slug) {
      router.push(`/product/${slug}`);
    } else if (route === "cart") {
      router.push("/cart");
    } else if (route === "checkout") {
      router.push("/checkout");
    } else {
      router.push("/");
    }
  };

  return <Hero products={products} onNavigate={handleNavigate} />;
}
