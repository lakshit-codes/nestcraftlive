"use client";

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { Globe, Heart, ShoppingBag, Sparkles, Info, MapPin, Phone, Mail } from "lucide-react";
import { CATALOG_UI_CONFIG } from "../components/products/catalogConfig";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const cart = useSelector((state: RootState) => state.products.cart);
  const wishlist = useSelector((state: RootState) => state.products.wishlist);

  // Active locale representation: "en" | "it" | "es"
  const [activeLocale, setActiveLocale] = useState<string>("en");

  // Calculate cart qty
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // Locale translation simulation (Protocol 1 Under the Hood routing)
  const getLocalizedTitle = () => {
    if (activeLocale === "it") return "Nestcraft Living • L'Arte del Legno";
    if (activeLocale === "es") return "Nestcraft Living • Diseño Orgánico";
    return "Nestcraft Living • Artful Furniture Design";
  };

  // Switch locale safely and log client-side canonical strip action for /en
  const handleLocaleChange = (lang: string) => {
    if (lang === "en") {
      console.log("Protocol 1: Under-the-hood Strip triggered. Explicit /en/ canonical 301 stripped to root '/' link.");
    }
    setActiveLocale(lang);
  };

  return (
    <div className="min-h-screen bs-bg flex flex-col justify-between bs-primary-text bs-font-sans">
      
      {/* SOLID EDITORIAL UPPER TICKER */}
      <div className="w-full bg-[#1c1813] text-[#fafafa] py-2 px-4 text-center text-[10px] tracking-widest font-mono uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3 h-3 text-[#92754d] animate-pulse" />
        <span>Complementary Global White-Glove Installation on commissions over $3,000</span>
      </div>

      {/* HEADER NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md bs-border-b bs-shadow-sm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
          
          {/* Logo & Headline */}
          <Link href="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 bs-primary-bg bs-primary-fg-text bs-rounded flex items-center justify-center font-serif text-lg font-bold group-hover:bs-accent-bg transition-colors">
              N
            </div>
            <div>
              <span className="text-lg bs-font-serif bs-font-bold tracking-tight bs-primary-text block -mb-1">
                Nestcraft Living
              </span>
              <span className="text-[9px] tracking-widest uppercase font-mono bs-muted-text">
                Bologna • Tuscany
              </span>
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
            <Link
              href="/"
              className={`hover:bs-accent-text transition-colors cursor-pointer ${
                pathname === "/" ? "bs-accent-text font-bold" : ""
              }`}
            >
              Atelier
            </Link>
            <Link
              href="/shop"
              className={`hover:bs-accent-text transition-colors cursor-pointer ${
                pathname === "/shop" ? "bs-accent-text font-bold" : ""
              }`}
            >
              Collections
            </Link>
            <Link
              href="/cart"
              className={`hover:bs-accent-text transition-colors cursor-pointer ${
                pathname === "/cart" ? "bs-accent-text font-bold" : ""
              }`}
            >
              Orders ({cartCount})
            </Link>
          </nav>

          {/* Action Drawers: Wishlist, Cart widget, Language selector */}
          <div className="flex items-center gap-5">
            {/* Under-the-hood Language Routing interactive simulation trigger */}
            <div className="flex items-center gap-1 bg-zinc-50 border bs-border-subtle bs-rounded p-1 text-[11px] font-mono">
              <Globe className="w-3.5 h-3.5 bs-muted-text" />
              <select
                value={activeLocale}
                onChange={(e) => handleLocaleChange(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer font-sans font-medium text-xs px-1 bs-primary-text"
              >
                <option value="en">EN (Root)</option>
                <option value="it">IT (Rewrite)</option>
                <option value="es">ES (Rewrite)</option>
              </select>
            </div>

            {/* Wishlist representation */}
            <Link
              href="/shop"
              className="relative p-2 hover:bs-accent-bg bs-rounded transition-colors"
              title="Atelier Wishlist"
            >
              <Heart className="w-5 h-5 bs-primary-text" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bs-accent-bg text-white text-[9px]/1 pt-0.5 rounded-full text-center flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart link */}
            <Link
              href="/cart"
              className="relative p-2.5 bs-primary-bg bs-primary-fg-text bs-rounded hover:opacity-90 transition-all flex items-center gap-2 shadow-sm"
              title="Active bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-mono font-bold hidden sm:inline">{cartCount}</span>
            </Link>
          </div>

        </div>
      </header>

      {/* DYNAMIC TITLE BANNER FROM CHOSEN LANGUAGE */}
      <div className="py-3 px-4 bg-[#f2eadd] border-b bs-border-subtle text-center text-xs bs-font-medium flex items-center justify-center gap-2">
        <Info className="w-3.5 h-3.5 bs-accent-text shrink-0" />
        <span>{getLocalizedTitle()}</span>
        <span className="font-mono text-[10px] bs-muted-text">({activeLocale === "en" ? "Canonical Link: /" : `Slug rewritten internally keeping URL clean`})</span>
      </div>

      {/* RENDER ACTIVE PAGE PORTAL */}
      <main className="flex-grow">
        {children}
      </main>

      {/* FOOTER NAVIGATION */}
      <footer className="bg-[#1c1813] text-[#fafafa] pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#312c25]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bs-accent-bg text-white bs-rounded flex items-center justify-center font-serif text-sm font-bold">
                N
              </div>
              <span className="text-lg bs-font-serif tracking-tight font-bold">
                Nestcraft Living
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Crafting premium architectural luxury furniture configurations. Each design is forged with sustainable French wefted bouclés, solid heirloom timber hardwood blocks, and beautiful classic Italian travertine slabs.
            </p>
            <div className="text-[10px] tracking-wider font-mono text-zinc-500">
              © 2026 Nestcraft Living S.p.A. All rights reserved.
            </div>
          </div>

          {/* Contacts / Support Section */}
          <div className="md:col-span-4 space-y-4 text-xs text-zinc-300">
            <h4 className="text-sm font-bold tracking-widest font-mono uppercase text-[#eee7da]">Atelier Coordinates</h4>
            
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#92754d] shrink-0" />
                <span>Via Fondazza 42, Bologna, Italy<br />Quarry Workshop: Tuscany, IT</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#92754d] shrink-0" />
                <span>+39 051 229192 (International Atelier)</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#92754d] shrink-0" />
                <span>atelier@nestcraft-living.corp</span>
              </div>
            </div>
          </div>

          {/* Headless Newsletter Chronicle */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold tracking-widest font-mono uppercase text-[#eee7da]">
              Atelier Newsletter Subscription
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {CATALOG_UI_CONFIG.newsletterSub}
            </p>
            
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="architect@domain.com"
                className="w-full bg-zinc-800/40 text-xs border border-zinc-700 bs-rounded px-3 py-2 text-white focus:outline-none focus:border-[#92754d] placeholder-zinc-500"
              />
              <button
                onClick={() => alert(CATALOG_UI_CONFIG.newsletterSuccess)}
                className="px-4 py-2 bs-accent-bg text-white text-xs font-bold bs-rounded tracking-wide transition-all hover:opacity-90 active:scale-95 shrink-0"
              >
                {CATALOG_UI_CONFIG.newsletterButton}
              </button>
            </div>
          </div>

        </div>

        {/* Minimal border hall markers */}
        <div className="max-w-7xl mx-auto border-t border-zinc-800/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-500 font-mono">
          <p>AUTHENTIC TIMBER MATERIAL GUARANTEE • PEFC CERTIFIED</p>
          <div className="flex gap-6">
            <span className="hover:text-zinc-400 cursor-pointer">Bespoke Fitting Services</span>
            <span className="hover:text-zinc-400 cursor-pointer">Custom Dimensions Catalog</span>
            <span className="hover:text-zinc-400 cursor-pointer text-[#92754d]">Atelier Bologna</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
