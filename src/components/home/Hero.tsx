/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HERO_COSMIC_CONFIG, TRUST_CERTIFICATIONS, ROOM_GALLERY_CONFIG } from "./HeroConfig";
export { HERO_COSMIC_CONFIG, TRUST_CERTIFICATIONS, ROOM_GALLERY_CONFIG };
import { ArrowRight, Star, ShieldCheck, Milestone, Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ProductDocument } from "../../models/product.model";

interface HeroProps {
  onNavigate: (route: string, activeId?: string | null) => void;
  products: ProductDocument[];
}

export default function Hero({ onNavigate, products }: HeroProps) {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);

  // Filter criteria from product categories
  const bestSellers = products.filter(p => p.categoryIds.includes("bestsellers"));
  const newArrivals = products.filter(p => p.categoryIds.includes("new-arrivals"));

  return (
    <div className="w-full bs-bg bs-primary-text bs-font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-16 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text block */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bs-border bs-rounded-full bs-surface">
              <span className="w-1.5 h-1.5 bs-accent-bg bs-rounded-full animate-ping" />
              <span className="text-xs tracking-widest bs-font-semibold bs-accent-text">
                {HERO_COSMIC_CONFIG.editorialPrefix}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl bs-font-serif bs-font-semibold tracking-tight !leading-tight">
                {HERO_COSMIC_CONFIG.headlineTitle} <br />
                <span className="bs-accent-text italic">
                  {HERO_COSMIC_CONFIG.headlineEmphasis}
                </span>
              </h1>
              <p className="text-base sm:text-lg bs-muted-text bs-font-normal max-w-xl !leading-relaxed">
                {HERO_COSMIC_CONFIG.narrativeBody}
              </p>
            </div>

            {/* Custom CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => onNavigate("shop")}
                className="inline-flex items-center justify-between px-6 py-4 bs-primary-bg bs-primary-fg-text bs-rounded bs-font-semibold text-sm transition-transform duration-200 active:scale-95 group shadow hover:opacity-90"
              >
                <span>{HERO_COSMIC_CONFIG.primaryButtonLabel}</span>
                <ArrowRight className="w-4 h-4 ml-6 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigate("shop")}
                className="inline-flex items-center justify-center px-6 py-4 bs-surface bs-primary-text bs-border bs-font-semibold bs-rounded text-sm hover:opacity-100 hover:scale-101 active:scale-95 transition-all"
              >
                {HERO_COSMIC_CONFIG.secondaryButtonLabel}
              </button>
            </div>

            {/* Trust highlights */}
            <div className="flex items-center gap-3 pt-6 border-t bs-border-subtle">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current bs-accent-text" />
                ))}
              </div>
              <div className="text-xs bs-font-medium">
                <span className="bs-primary-text mr-1 font-bold">{HERO_COSMIC_CONFIG.trustScoreValue}</span>
                <span className="bs-muted-text">({HERO_COSMIC_CONFIG.trustIndicatorLabel})</span>
              </div>
            </div>
          </div>

          {/* Graphical Asset with high-end furniture photography */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bs-accent-bg opacity-5 bs-rounded-lg blur-3xl -z-10 transform translate-x-4 translate-y-4" />
            <div className="overflow-hidden bs-rounded-lg bs-border bs-shadow-lg">
              <motion.img
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                src={HERO_COSMIC_CONFIG.sculpturalAssetUrl}
                alt={HERO_COSMIC_CONFIG.sculpturalAssetAlt}
                className="w-full h-[400px] md:h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Soft decorative badge */}
            <div className="absolute -bottom-6 -left-6 hidden md:block max-w-[200px] p-4 bs-surface bs-primary-text bs-border bs-rounded bs-shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 bs-accent-text" />
                <span className="text-xs bs-font-bold tracking-widest uppercase">Atelier Certified</span>
              </div>
              <p className="text-[11px] bs-muted-text">Individually hand-balanced & tested structural density.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY EXPLORER */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-b bs-border-subtle bg-opacity-40 bs-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest bs-accent-text bs-font-bold mb-2">CURATED LIVING</p>
              <h2 className="text-3xl bs-font-serif bs-font-semibold">Explore Design Families</h2>
            </div>
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-2 text-sm bs-accent-text bs-font-bold hover:underline"
            >
              <span>View catalog index</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: "living-room", title: "Living Spaces", items: "12 Designs", img: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=400" },
              { id: "dining-room", title: "Dining Chambers", items: "8 Designs", img: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&q=80&w=400" },
              { id: "bedroom", title: "Sleephaven Suites", items: "6 Designs", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=400" },
              { id: "lighting", title: "Atmosphere Lighting", items: "4 Designs", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=400" }
            ].map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate("shop")}
                className="group relative h-64 overflow-hidden bs-rounded bs-border-subtle bs-shadow cursor-pointer"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5" style={{ contentVisibility: "auto" }}>
                  <span className="text-[10px] uppercase tracking-widest text-white/70 font-mono mb-1">{cat.items}</span>
                  <p className="text-lg bs-font-serif bs-font-semibold text-white group-hover:text-[var(--bs-surface)] transition-colors">{cat.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BEST SELLERS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-widest bs-accent-text bs-font-bold mb-2">ICONIC CLASSICS</p>
              <h2 className="text-3xl bs-font-serif bs-font-semibold">Nestcraft Best Sellers</h2>
            </div>
            <button
              onClick={() => onNavigate("shop")}
              className="inline-flex items-center gap-1 text-sm bs-accent-text bs-font-bold hover:underline"
            >
              <span>Explore all</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestSellers.map((product) => {
              const mainImg = product.gallery.find(g => g.id === product.primaryImageId) || product.gallery[0];
              return (
                <div
                  key={product._id}
                  onClick={() => onNavigate("product", product.slug)}
                  className="group cursor-pointer space-y-4"
                >
                  <div className="relative overflow-hidden bs-rounded bs-border-subtle bs-shadow bs-surface">
                    <img
                      src={mainImg?.url}
                      alt={product.name}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-2.5 py-1 bs-secondary-bg bs-primary-text bs-rounded text-[10px] bs-font-semibold tracking-widest uppercase">
                      Best Seller
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg bs-font-serif bs-font-semibold group-hover:bs-accent-text transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm bs-muted-text mt-1 limit-lines-1">{product.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg bs-font-serif bs-font-semibold bs-accent-text">${product.pricing.price}</p>
                      <p className="text-xs bs-muted-text line-through">${product.pricing.compareAtPrice}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ROOM INSPIRATION GALLERY */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-b bs-border-subtle bs-surface bg-opacity-30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Gallery copy */}
            <div className="lg:col-span-4 space-y-6">
              <p className="text-xs uppercase tracking-widest bs-accent-text bs-font-bold">CURATED ATMOSPHERES</p>
              <h2 className="text-3xl sm:text-4xl bs-font-serif bs-font-semibold !leading-tight">
                Live Within a Hand-Crafted Dream.
              </h2>
              <p className="text-sm bs-muted-text !leading-relaxed">
                We believe exceptional furniture is more than structural utility — it is the emotional architecture of your space. Explore environments styled by global masters incorporating Nestcraft Living classics.
              </p>

              <div className="space-y-4 pt-4">
                {ROOM_GALLERY_CONFIG.map((room, index) => (
                  <button
                    key={room.id}
                    onClick={() => setActiveRoomIndex(index)}
                    className={`w-full text-left p-3 border-l-2 transition-all flex items-center justify-between ${
                      activeRoomIndex === index
                        ? "bs-border-accent bg-white bs-shadow-sm translate-x-2"
                        : "border-transparent bs-muted-text hover:text-[var(--bs-primary)]"
                    }`}
                  >
                    <span className="text-sm bs-font-semibold">{room.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 bs-accent-text" />
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery Viewer */}
            <div className="lg:col-span-8 relative">
              <div className="overflow-hidden h-[450px] bs-rounded bs-border bs-shadow-lg bs-bg relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRoomIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={ROOM_GALLERY_CONFIG[activeRoomIndex].image}
                      alt={ROOM_GALLERY_CONFIG[activeRoomIndex].title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating Product Indicator */}
                    <div className="absolute bottom-6 right-6 p-4 bg-white/95 backdrop-blur-md bs-primary-text bs-rounded bs-shadow-md border max-w-xs space-y-2">
                      <p className="text-[10px] tracking-wider uppercase bs-accent-text bs-font-bold">Featured Product</p>
                      <h4 className="text-sm bs-font-serif bs-font-semibold">
                        {ROOM_GALLERY_CONFIG[activeRoomIndex].title}
                      </h4>
                      <button
                        onClick={() => {
                          const currentProductSlug = products.find(p => p.categoryIds.includes(ROOM_GALLERY_CONFIG[activeRoomIndex].id) || p._id === ROOM_GALLERY_CONFIG[activeRoomIndex].productsRef[0])?.slug;
                          if (currentProductSlug) {
                            onNavigate("product", currentProductSlug);
                          } else {
                            onNavigate("shop");
                          }
                        }}
                        className="inline-flex items-center gap-1.5 text-xs bs-accent-text bs-font-bold hover:underline"
                      >
                        <span>View configurations</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <p className="text-xs uppercase tracking-widest bs-accent-text bs-font-bold">THE ATELIER RELEASES</p>
            <h2 className="text-4xl bs-font-serif bs-font-semibold">Behold Our New Arrivals</h2>
            <div className="h-0.5 w-16 bs-accent-bg mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {newArrivals.slice(0, 2).map((product) => {
              const mainImg = product.gallery.find(g => g.id === product.primaryImageId) || product.gallery[0];
              return (
                <div
                  key={product._id}
                  onClick={() => onNavigate("product", product.slug)}
                  className="group cursor-pointer relative overflow-hidden bs-rounded bs-border bs-shadow-lg bs-surface flex flex-col md:flex-row h-full"
                >
                  <div className="md:w-1/2 h-72 md:h-full relative overflow-hidden">
                    <img
                      src={mainImg?.url}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#211c16] text-[#f7f2e9] text-[90px]/1 pt-1.5 bs-rounded text-[10px] bs-font-semibold tracking-widest uppercase" style={{ fontSize: "10px" }}>
                      NEW RELEASE
                    </div>
                  </div>
                  
                  <div className="md:w-1/2 p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-mono tracking-widest bs-accent-text">Nestcraft Originals</span>
                      <h3 className="text-xl bs-font-serif bs-font-semibold group-hover:bs-accent-text transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs bs-muted-text leading-relaxed limit-lines-3">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t bs-border-subtle">
                      <div>
                        <p className="text-lg bs-font-serif bs-font-semibold bs-accent-text">${product.pricing.price}</p>
                        <p className="text-xs bs-muted-text">Variant prices available</p>
                      </div>
                      <span className="inline-flex items-center justify-center w-10 h-10 bs-primary-bg bs-primary-fg-text bs-rounded hover:opacity-90">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TRUST & CERTIFICATE SIGNALS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t bs-border-subtle bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TRUST_CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="flex gap-4 items-start p-2">
                <div className="p-3 bs-surface bs-accent-text bs-rounded bs-border-subtle">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm bs-font-bold tracking-tight bs-primary-text">{cert.title}</h4>
                  <p className="text-xs bs-muted-text leading-relaxed">{cert.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
