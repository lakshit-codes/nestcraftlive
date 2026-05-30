"use client";

import React from "react";
import CartOverview from "../../components/cart/CartOverview";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();

  return (
    <CartOverview
      onCheckoutClick={() => router.push("/checkout")}
      onExploreClick={() => router.push("/shop")}
    />
  );
}
