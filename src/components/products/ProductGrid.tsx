/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CATALOG_UI_CONFIG, CATEGORIES_LIST } from "./catalogConfig";
import { Search, Heart, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { ProductDocument } from "../../models/product.model";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { selectCategory, setSearchQuery, toggleWishlist } from "../../redux/slices/productSlice";

interface ProductGridProps {
  products: ProductDocument[];
  onProductClick: (slug: string) => void;
}

export default function ProductGrid({ products, onProductClick }: ProductGridProps) {
  const dispatch = useDispatch();
  const selectedCategory = useSelector((state: RootState) => state.products.selectedCategory);
  const searchQuery = useSelector((state: RootState) => state.products.searchQuery);
  const wishlist = useSelector((state: RootState) => state.products.wishlist);

  // Perform client-side filtering on pre-seeded records
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.categoryIds.includes(selectedCategory);
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bs-bg bs-primary-text bs-font-sans">
      
      {/* Editorial Catalog Heading */}
      <div className="text-center space-y-4 mb-16">
        <span className="text-xs tracking-widest bs-accent-text bs-font-bold uppercase">Nestcraft Atelier Catalog</span>
        <h1 className="text-3xl sm:text-5xl bs-font-serif bs-font-semibold tracking-tight leading-none">
          {CATALOG_UI_CONFIG.mainHeader}
        </h1>
        <p className="text-base bs-muted-text max-w-xl mx-auto leading-relaxed">
          {CATALOG_UI_CONFIG.catalogSubtitle}
        </p>
        <div className="h-0.5 w-16 bs-accent-bg mx-auto mt-4" />
      </div>

      {/* FILTER & EXPLORATION TOOLBAR */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12 items-start">
        {/* Sidebar categories (Desktop layout) */}
        <div className="hidden lg:block space-y-6 p-6 bs-surface bs-border bs-rounded">
          <div className="flex items-center gap-2 pb-3 border-b bs-border-subtle">
            <SlidersHorizontal className="w-4 h-4 bs-accent-text" />
            <span className="text-xs bs-font-bold tracking-widest">{CATALOG_UI_CONFIG.filterByCategoriesHeader}</span>
          </div>
          <div className="flex flex-col gap-2">
            {CATEGORIES_LIST.map((cat) => (
              <button
                key={cat.id}
                onClick={() => dispatch(selectCategory(cat.id))}
                className={`w-full text-left py-2 px-3 bs-rounded text-sm bs-font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bs-primary-bg bs-primary-fg-text shadow"
                    : "hover:bs-accent-bg hover:bs-primary-text"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Main contents */}
        <div className="lg:col-span-3 space-y-8">
          {/* Search bar & Mobile category list */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bs-muted-text" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder={CATALOG_UI_CONFIG.searchPlaceholder}
                className="w-full pl-11 pr-4 py-3 bg-white bs-border bs-rounded text-sm bs-primary-text placeholder-[var(--bs-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--bs-accent)] transition-all"
              />
            </div>

            <div className="text-xs bs-muted-text bs-font-medium font-mono text-right w-full md:w-auto">
              {filteredProducts.length} {CATALOG_UI_CONFIG.resultsCountLabel}
            </div>
          </div>

          {/* Category Horizontal Pills (For mobile view only) */}
          <div className="flex lg:hidden overflow-x-auto gap-2 pb-2 scrollbar-none w-full">
            {CATEGORIES_LIST.map((cat) => (
              <button
                key={cat.id}
                onClick={() => dispatch(selectCategory(cat.id))}
                className={`whitespace-nowrap px-4 py-2 bs-rounded text-xs bs-font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bs-primary-bg bs-primary-fg-text shadow"
                    : "bs-surface bs-primary-text bs-border-subtle"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* PRODUCT CARDS GRID */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((p) => {
                const isWished = wishlist.includes(p._id);
                const primaryImg = p.gallery.find(g => g.id === p.primaryImageId) || p.gallery[0];
                return (
                  <div
                    key={p._id}
                    className="group relative flex flex-col justify-between h-full space-y-4"
                  >
                    {/* Media trigger */}
                    <div 
                      onClick={() => onProductClick(p.slug)}
                      className="relative overflow-hidden bs-rounded bs-surface bs-border-subtle bs-shadow aspect-[4/5] cursor-pointer"
                    >
                      <img
                        src={primaryImg?.url}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Floating actions and secondary elements */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(toggleWishlist(p._id));
                        }}
                        className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm bs-primary-text bs-rounded-full shadow-md hover:bg-white active:scale-90 transition-all border bs-border-subtle"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isWished ? "fill-red-500 text-red-500" : "bs-primary-text"
                          }`}
                        />
                      </button>

                      {/* Accent highlight banner */}
                      {p.categoryIds.includes("bestsellers") && (
                        <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-widest font-mono bs-secondary-bg bs-primary-text px-2 py-0.5 bs-rounded">
                          Atelier Classic
                        </span>
                      )}
                    </div>

                    {/* Metadata & Pricing info */}
                    <div className="flex justify-between items-start pt-1 px-1">
                      <div className="space-y-1 max-w-[70%]">
                        <h3 
                          onClick={() => onProductClick(p.slug)}
                          className="text-base bs-font-serif bs-font-semibold tracking-tight limit-lines-1 cursor-pointer group-hover:bs-accent-text transition-colors"
                        >
                          {p.name}
                        </h3>
                        <p className="text-xs bs-muted-text font-mono tracking-tight">{p.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-base bs-font-serif bs-font-semibold bs-accent-text">${p.pricing.price}</p>
                        <p className="text-[10px] bs-muted-text line-through">${p.pricing.compareAtPrice}</p>
                      </div>
                    </div>

                    {/* Interaction Trigger CTA */}
                    <div className="px-1 pt-1">
                      <button
                        onClick={() => onProductClick(p.slug)}
                        className="w-full flex items-center justify-between py-2.5 px-4 bs-surface bs-primary-text bs-border bs-rounded text-xs bs-font-semibold hover:bs-primary-bg hover:bs-primary-fg-text active:scale-98 transition-all group/btn"
                      >
                        <span>Tailor Specification</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-16 text-center bs-surface bs-border bs-rounded space-y-4">
              <p className="text-lg bs-font-serif bs-font-medium bs-primary-text">
                {CATALOG_UI_CONFIG.noProductsFound}
              </p>
              <button
                onClick={() => {
                  dispatch(selectCategory("all"));
                  dispatch(setSearchQuery(""));
                }}
                className="py-2.5 px-5 bs-primary-bg bs-primary-fg-text bs-rounded text-xs bs-font-semibold transition-transform active:scale-95 shadow"
              >
                {CATALOG_UI_CONFIG.resetAllFilters}
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
