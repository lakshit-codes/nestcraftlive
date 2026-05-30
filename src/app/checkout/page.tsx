"use client";

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";
import { clearCart } from "../../redux/slices/productSlice";
import { CreditCard, Truck, Calendar, Sparkles, CheckCircle, ArrowLeft } from "lucide-react";
import { CATALOG_UI_CONFIG } from "../../components/products/catalogConfig";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const onBackToCart = () => router.push("/cart");
  const onNavigateHome = () => router.push("/");
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.products.cart);

  // checkout form fields
  const [shippingName, setShippingName] = useState("");
  const [shippingEmail, setShippingEmail] = useState("");
  const [shippingPhone, setShippingPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [cardNo, setCardNo] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [completedOrder, setCompletedOrder] = useState<string | null>(null);

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const shippingCharge = deliveryMethod === "premium" ? 450 : (subtotal > 3000 ? 0 : 250);
  const estimatedTax = subtotal * 0.0825;
  const grandTotal = subtotal + shippingCharge + estimatedTax;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingEmail || !shippingAddress || !cardNo) {
      alert("Please fill out all required commissioning details.");
      return;
    }

    // Generate a luxury order serial signature
    const orderId = `NCL-COM-${Date.now().toString().substr(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    setCompletedOrder(orderId);
    dispatch(clearCart());
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bs-bg bs-primary-text bs-font-sans">
      
      {/* Return link */}
      {!completedOrder && (
        <button
          onClick={onBackToCart}
          className="inline-flex items-center gap-2 mb-8 text-xs tracking-widest uppercase bs-accent-text bs-font-bold hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Edit Commission bag</span>
        </button>
      )}

      {completedOrder ? (
        // Completed Order Success Screen
        <div className="max-w-xl mx-auto text-center p-12 bs-surface bs-border bs-rounded bs-shadow-lg space-y-6">
          <div className="w-16 h-16 bs-secondary-bg text-white bs-rounded-full flex items-center justify-center mx-auto shadow-md">
            <CheckCircle className="w-8 h-8 animate-pulse text-zinc-900" />
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase font-mono tracking-widest bs-accent-text">Commission Verified Successfully</p>
            <h2 className="text-3xl bs-font-serif bs-font-semibold">Order #{completedOrder}</h2>
            <p className="text-xs bs-muted-text max-w-sm mx-auto leading-relaxed">
              We have initialized the custom crafting sequence for your residential project. A project director from Nestcraft Living has been assigned to contact you within 24 working hours to arrange design consultations or blueprint review.
            </p>
          </div>

          <div className="p-4 bg-white bs-border-subtle bs-rounded text-xs space-y-2 divide-y divide-zinc-100">
            <div className="flex justify-between py-1">
              <span className="bs-muted-text">Shipping Recipient:</span>
              <span className="font-bold bs-primary-text">{shippingName}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="bs-muted-text">Dedicated Delivery Tier:</span>
              <span className="font-bold bs-primary-text">
                {deliveryMethod === "premium" ? CATALOG_UI_CONFIG.deliveryPremiumMethod : CATALOG_UI_CONFIG.deliveryStandardMethod}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="bs-muted-text">Scheduled Timeline:</span>
              <span className="font-bold bs-accent-text">
                {deliveryMethod === "premium" ? CATALOG_UI_CONFIG.deliveryPremiumTime : CATALOG_UI_CONFIG.deliveryStandardTime}
              </span>
            </div>
          </div>

          <button
            onClick={onNavigateHome}
            className="w-full py-4 bs-primary-bg bs-primary-fg-text bs-rounded bs-font-semibold text-xs uppercase tracking-wider shadow"
          >
            Return to Atelier Homepage
          </button>
        </div>
      ) : (
        // Active Checkout layout
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* L: Shipping Form & Secure Payment */}
          <form onSubmit={handleOrderSubmit} className="lg:col-span-8 space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl bs-font-serif bs-font-semibold border-b bs-border-subtle pb-3">
                {CATALOG_UI_CONFIG.checkoutHeadline}
              </h2>

              {/* Shipping section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs bs-font-semibold bs-muted-text">Full Legal Name *</label>
                  <input
                    required
                    type="text"
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    placeholder="Richard Rogers"
                    className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs bs-font-semibold bs-muted-text">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={shippingEmail}
                    onChange={(e) => setShippingEmail(e.target.value)}
                    placeholder="richard@architects.com"
                    className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs bs-font-semibold bs-muted-text">Phone Contact Number *</label>
                  <input
                    required
                    type="tel"
                    value={shippingPhone}
                    onChange={(e) => setShippingPhone(e.target.value)}
                    placeholder="+1 (555) 0192"
                    className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs bs-font-semibold bs-muted-text">City *</label>
                  <input
                    required
                    type="text"
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    placeholder="New York"
                    className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs bs-font-semibold bs-muted-text">Bespoke Destination Address *</label>
                  <input
                    required
                    type="text"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Flat 14A, 100 Park Avenue"
                    className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Delivery specialized tier selector */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-bold bs-primary-text flex items-center gap-2">
                <Truck className="w-4 h-4 bs-accent-text" />
                <span>Dedicated Delivery Scheduling</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("standard")}
                  className={`p-4 text-left border bs-rounded transition-all ${
                    deliveryMethod === "standard"
                      ? "bs-accent-bg bs-primary-fg-text border-[var(--bs-accent)] shadow-sm"
                      : "bg-white bs-primary-text bs-border-subtle hover:bs-accent-bg"
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold font-mono">Standard Delivery</span>
                    <span className="text-xs font-bold font-mono">
                      {subtotal > 3000 ? "Complimentary" : "$250"}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed opacity-90">
                    {CATALOG_UI_CONFIG.deliveryStandardTime}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("premium")}
                  className={`p-4 text-left border bs-rounded transition-all ${
                    deliveryMethod === "premium"
                      ? "bs-accent-bg bs-primary-fg-text border-[var(--bs-accent)] shadow-sm"
                      : "bg-white bs-primary-text bs-border-subtle hover:bs-accent-bg"
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold font-mono">Uninsured Priority Option</span>
                    <span className="text-xs font-bold font-mono">$450</span>
                  </div>
                  <p className="text-[11px] leading-relaxed opacity-90">
                    {CATALOG_UI_CONFIG.deliveryPremiumTime}
                  </p>
                </button>
              </div>
            </div>

            {/* Premium Secure payment details */}
            <div className="p-6 bs-surface bs-border bs-rounded space-y-4">
              <div className="flex items-center gap-2 border-b bs-border-subtle pb-3">
                <CreditCard className="w-5 h-5 bs-accent-text" />
                <h3 className="text-sm font-bold tracking-tight bs-primary-text">Bespoke Atelier Billing</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs bs-font-semibold bs-muted-text">Bonded Card Number *</label>
                  <input
                    required
                    type="text"
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    placeholder="4111 •••• •••• 1827"
                    maxLength={19}
                    className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs bs-font-semibold bs-muted-text">Expiration Date *</label>
                    <input
                      required
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs bs-font-semibold bs-muted-text">CVV Code *</label>
                    <input
                      required
                      type="text"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      maxLength={4}
                      className="w-full p-3 bg-white bs-border-subtle bs-rounded text-xs focus:ring-1 focus:ring-[var(--bs-accent)] focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Execute transaction button */}
            <button
              type="submit"
              className="w-full py-4 bs-primary-bg bs-primary-fg-text bs-rounded bs-font-semibold text-xs uppercase tracking-widest transition-all hover:opacity-95 active:scale-98 shadow-md cursor-pointer"
            >
              Verify Architectural Commission • Pay ${(grandTotal).toFixed(0)}
            </button>
          </form>

          {/* R: Order Summary details */}
          <div className="lg:col-span-4 p-6 bs-surface bs-border bs-rounded space-y-6">
            <h3 className="text-sm bs-font-serif bs-font-semibold pb-3 border-b bs-border-subtle">
              Commission Breakdown
            </h3>

            <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item._id} className="flex gap-3 justify-between items-start text-xs border-b bs-border-subtle pb-3">
                  <div className="space-y-1">
                    <p className="font-bold bs-primary-text limit-lines-1">{item.name}</p>
                    <p className="bs-muted-text font-mono text-[10px]">{item.sku} • Qty {item.quantity}</p>
                    {item.customWood && <p className="text-[10px] bs-accent-text">{item.customWood}</p>}
                  </div>
                  <span className="font-semibold bs-accent-text">${(parseFloat(item.price) * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between">
                <span className="bs-muted-text">Atelier Base Total:</span>
                <span className="font-bold bs-primary-text">${subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="bs-muted-text">White-Glove Transport:</span>
                <span className="font-bold bs-primary-text">
                  {shippingCharge === 0 ? <span className="bs-secondary-text">Complimentary</span> : `$${shippingCharge}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="bs-muted-text">Estimated State Tax:</span>
                <span className="font-bold bs-primary-text">${estimatedTax.toFixed(0)}</span>
              </div>
              <div className="h-px bg-zinc-100 my-2" />
              <div className="flex justify-between items-baseline pt-1">
                <span className="font-semibold bs-primary-text">Bespoke Total Duty:</span>
                <span className="text-lg bs-font-serif bs-font-semibold bs-accent-text">${grandTotal.toFixed(0)}</span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
