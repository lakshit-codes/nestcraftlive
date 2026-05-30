/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Trash2, Plus, Minus, Shield, ArrowRight, ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { removeFromCart, updateCartItemQuantity } from "../../redux/slices/productSlice";

interface CartOverviewProps {
  onCheckoutClick: () => void;
  onExploreClick: () => void;
}

export default function CartOverview({ onCheckoutClick, onExploreClick }: CartOverviewProps) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.products.cart);

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + parseFloat(item.price) * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const shipping = subtotal > 3000 ? 0 : 250; // White glove threshold delivery
  const estimatedTax = subtotal * 0.0825; // standard luxury tax
  const totalCost = subtotal + shipping + estimatedTax;

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bs-bg bs-primary-text bs-font-sans">
      
      <div className="flex items-center gap-3 mb-10 pb-4 border-b bs-border-subtle">
        <ShoppingBag className="w-6 h-6 bs-accent-text" />
        <h1 className="text-3xl bs-font-serif bs-font-semibold">Atelier Commission Drawer</h1>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* L: List of active order items */}
          <div className="lg:col-span-8 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex flex-col md:flex-row gap-6 p-6 bs-surface bs-border-subtle bs-rounded bs-shadow-sm justify-between"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 bs-bg overflow-hidden bs-rounded bs-border-subtle shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider bs-accent-text">
                      Sku: {item.sku}
                    </span>
                    <h3 className="text-base bs-font-serif bs-font-bold bs-primary-text">
                      {item.name}
                    </h3>
                    
                    {/* Selected variations */}
                    <div className="space-y-1 pt-1.5" style={{ contentVisibility: "auto" }}>
                      {Object.entries(item.selectedOptions).map(([k, v]) => (
                        <p key={k} className="text-xs bs-muted-text">
                          <span className="capitalize">{k}</span>: <span className="font-semibold bs-primary-text">{v}</span>
                        </p>
                      ))}
                      {item.customWood && (
                        <p className="text-[11px] bs-accent-text font-medium flex items-center gap-1">
                          <span className="w-1 h-1 bs-accent-bg rounded-full" />
                          Custom Slab: {item.customWood}
                        </p>
                      )}
                      {item.customFabric && (
                        <p className="text-[11px] bs-accent-text font-medium flex items-center gap-1">
                          <span className="w-1 h-1 bs-accent-bg rounded-full" />
                          Custom Fiber: {item.customFabric}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pricing / quantity modification panel */}
                <div className="md:text-right flex flex-row md:flex-col justify-between items-center md:items-end gap-4 border-t md:border-none pt-4 md:pt-0 bs-border-subtle">
                  <div className="text-right">
                    <span className="text-lg bs-font-serif bs-font-semibold bs-accent-text">
                      ${(parseFloat(item.price) * item.quantity).toFixed(0)}
                    </span>
                    <p className="text-xs bs-muted-text">(${item.price} each)</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 border bs-border-subtle bg-white bs-rounded">
                      <button
                        onClick={() =>
                          dispatch(
                            updateCartItemQuantity({ id: item._id, quantity: item.quantity - 1 })
                          )
                        }
                        className="p-1 px-2.5 bs-muted-text hover:text-[var(--bs-primary)] transition-colors active:scale-90"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs bs-font-bold px-2">{item.quantity}</span>
                      <button
                        onClick={() =>
                          dispatch(
                            updateCartItemQuantity({ id: item._id, quantity: item.quantity + 1 })
                          )
                        }
                        className="p-1 px-2.5 bs-muted-text hover:text-[var(--bs-primary)] transition-colors active:scale-90"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => dispatch(removeFromCart(item._id))}
                      className="p-2 bs-destructive-text bg-red-50 hover:bg-red-100 bs-rounded transition-colors active:scale-95"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* R: Order pricing and tax breakdown */}
          <div className="lg:col-span-4 p-8 bs-surface bs-border bs-rounded space-y-6">
            <h4 className="text-lg bs-font-serif bs-font-semibold pb-3 border-b bs-border-subtle">
              Commission Architecture
            </h4>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="bs-muted-text font-medium">Bespoke Architectural Subtotal</span>
                <span className="font-bold bs-primary-text">${subtotal.toFixed(0)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="bs-muted-text font-medium">White-Glove Dedicated Freight</span>
                <span className="font-bold bs-primary-text">
                  {shipping === 0 ? <span className="bs-secondary-text">Complimentary</span> : `$${shipping}`}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="bs-muted-text font-medium">Calculated Luxury Tax (8.25%)</span>
                <span className="font-bold bs-primary-text">${estimatedTax.toFixed(0)}</span>
              </div>

              <div className="h-px bg-dashed bs-border-subtle my-2" />

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-sm font-bold bs-primary-text">Est. Commission Total</span>
                <span className="text-xl bs-font-serif bs-font-semibold bs-accent-text">
                  ${totalCost.toFixed(0)}
                </span>
              </div>
            </div>

            {/* Guarantee clause badge */}
            <div className="flex gap-2 p-3 bg-white bs-rounded bs-border-subtle divide-x divide-orange-100">
              <Shield className="w-7 h-7 bs-accent-text flex-shrink-0" />
              <div className="pl-2 space-y-0.5">
                <p className="text-[10px] font-bold tracking-tight bs-primary-text">Nestcraft Atelier Bonded Safe</p>
                <p className="text-[9px] bs-muted-text">Fully insured custom cargo transport from Bologna & Tuscany directly.</p>
              </div>
            </div>

            {/* Secure payment pipeline checkout triggers */}
            <button
              onClick={onCheckoutClick}
              className="w-full flex items-center justify-between py-4 px-6 bs-primary-bg bs-primary-fg-text bs-rounded bs-font-semibold text-sm transition-transform duration-200 active:scale-98 shadow hover:opacity-90 cursor-pointer group"
            >
              <span>Verify Timber & Commission Out</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      ) : (
        <div className="text-center py-20 bg-opacity-20 bs-surface bs-border bs-rounded space-y-6">
          <div className="w-14 h-14 bs-accent-bg text-white bs-rounded-full mx-auto flex items-center justify-center opacity-30">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg bs-font-serif bs-font-semibold">Atelier Drawer Empty</h3>
            <p className="text-xs bs-muted-text max-w-sm mx-auto leading-relaxed">
              Begin customizing and curating your luxury space by browsing our master timber, marble and lighting pieces.
            </p>
          </div>
          <button
            onClick={onExploreClick}
            className="py-3 px-6 bs-accent-bg bs-primary-fg-text bs-rounded text-xs font-bold shadow hover:opacity-90 transition-transform active:scale-95"
          >
            Discover Design Collections
          </button>
        </div>
      )}

    </div>
  );
}
