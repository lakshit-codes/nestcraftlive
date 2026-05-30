/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CATALOG_UI_CONFIG } from "./catalogConfig";
import {
  Heart,
  ChevronLeft,
  Truck,
  Sparkles,
  ClipboardList,
  Wrench,
  CheckCircle,
  HelpCircle,
  Clock
} from "lucide-react";
import { ProductDocument } from "../../models/product.model";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { addToCart, toggleWishlist, submitEnquiry } from "../../redux/slices/productSlice";

interface ProductDetailProps {
  product: ProductDocument;
  onBackToCatalog: () => void;
  allProducts: ProductDocument[];
  onNavigateToProduct: (slug: string) => void;
}

export default function ProductDetail({ 
  product, 
  onBackToCatalog, 
  allProducts,
  onNavigateToProduct
}: ProductDetailProps) {
  const dispatch = useDispatch();
  const wishlist = useSelector((state: RootState) => state.products.wishlist);

  // Active image selector state
  const [activeImgId, setActiveImgId] = useState(product.primaryImageId);
  const activeImage = product.gallery.find((g) => g.id === activeImgId) || product.gallery[0];

  // Selected Option States
  const [selections, setSelections] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    product.options.forEach((opt) => {
      initial[opt.key] = opt.values[0];
    });
    return initial;
  });

  // Custom Atelier Configurator option overrides
  const [customWood, setCustomWood] = useState<string>("Premium Solid White Oak");
  const [customFabric, setCustomFabric] = useState<string>("Éclat Cream French Bouclé");

  // Project Enquiry form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryMsg, setEnquiryMsg] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Auto scroll to top on product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveImgId(product.primaryImageId);
    
    // reset configured choices
    const initial: Record<string, string> = {};
    product.options.forEach((opt) => {
      initial[opt.key] = opt.values[0];
    });
    setSelections(initial);
    setFormSubmitted(false);
  }, [product]);

  // Determine current calculated price mapping active variables
  const getCalculatedPrice = () => {
    // Basic dynamic scaling based on selected options or customization premium
    let basePrice = parseFloat(product.pricing.price);
    
    // Walnut and brass options carry high-end custom premiums
    Object.entries(selections).forEach(([key, val]) => {
      const lowerVal = (val as string).toLowerCase();
      if (lowerVal.includes("walnut")) basePrice += 100;
      if (lowerVal.includes("brass")) basePrice += 250;
      if (lowerVal.includes("king")) basePrice += 300;
      if (lowerVal.includes("96\"")) basePrice += 400;
      if (lowerVal.includes("108\"")) basePrice += 550;
    });

    if (customWood.includes("Walnut")) basePrice += 150;
    if (customWood.includes("Blackened Ash")) basePrice += 100;
    if (customFabric.includes("Truffle Velvet")) basePrice += 75;

    return basePrice.toString();
  };

  const calculatedPrice = getCalculatedPrice();

  const handleOptionSelect = (key: string, value: string) => {
    setSelections((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const isWished = wishlist.includes(product._id);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        sku: product.sku,
        quantity: 1,
        price: calculatedPrice,
        selectedOptions: selections,
        imageUrl: activeImage.url,
        customWood,
        customFabric
      })
    );
    // Visual user feedback alert simulated organically inside layout
    alert(`Added 1 item of "${product.name}" to your active commission order.`);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    dispatch(
      submitEnquiry({
        productId: product._id,
        fullName,
        email,
        message: enquiryMsg,
        type: "quote",
        woodFinish: customWood,
        fabricSelection: customFabric
      })
    );

    setFormSubmitted(true);
    setFullName("");
    setEmail("");
    setEnquiryMsg("");
  };

  // Curate Related products matching categories
  const relatedProducts = allProducts
    .filter((p) => p._id !== product._id && p.categoryIds.some(cat => product.categoryIds.includes(cat)))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 bs-bg bs-primary-text bs-font-sans">
      
      {/* Back to Catalog trigger button */}
      <button
        onClick={onBackToCatalog}
        className="inline-flex items-center gap-2 mb-10 text-xs tracking-widest uppercase bs-accent-text bs-font-bold hover:underline transition-all cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Return to Catalog Index</span>
      </button>

      {/* PRIMARY PDP LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        
        {/* Left Column: Multipurpose Gallery & Thumbnails */}
        <div className="lg:col-span-7 space-y-4">
          <div className="overflow-hidden bs-rounded bs-border bs-shadow-lg bs-surface relative aspect-[4/3]">
            <img
              src={activeImage?.url}
              alt={activeImage?.alt}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Thumbnail list */}
          <div className="grid grid-cols-3 gap-4">
            {product.gallery.map((img) => (
              <button
                key={img.id}
                onClick={() => setActiveImgId(img.id)}
                className={`relative overflow-hidden aspect-[4/3] bs-rounded bs-border-subtle bs-surface ${
                  activeImgId === img.id ? "ring-2 ring-[var(--bs-accent)]" : "opacity-80"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Attribute Selector & Commission Details */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest bs-accent-text bs-font-semibold">
              {product.sku}
            </span>
            <h1 className="text-3xl sm:text-4xl bs-font-serif bs-font-semibold leading-tight mt-1">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-4 mt-3">
              <span className="text-2xl bs-font-serif bs-font-semibold bs-accent-text">${calculatedPrice}</span>
              <span className="text-sm bs-muted-text line-through">${product.pricing.compareAtPrice}</span>
            </div>
            <p className="text-sm bs-muted-text leading-relaxed mt-4">
              {product.description}
            </p>
          </div>

          {/* ATTRIBUTES & SELECTION MODULE */}
          <div className="space-y-6 pt-6 border-t bs-border-subtle">
            <h3 className="text-xs uppercase tracking-widest bs-primary-text bs-font-bold">
              {CATALOG_UI_CONFIG.pdpChooseOptionsTitle}
            </h3>

            {product.options.map((opt) => (
              <div key={opt.id} className="space-y-2">
                <span className="text-xs bs-font-medium bs-muted-text">{opt.name}:</span>
                <div className="flex flex-wrap gap-2">
                  {opt.values.map((val) => {
                    const isSelected = selections[opt.key] === val;
                    return (
                      <button
                        key={val}
                        onClick={() => handleOptionSelect(opt.key, val)}
                        className={`px-4 py-2 text-xs bs-rounded bs-font-semibold transition-all border ${
                          isSelected
                            ? "bs-primary-bg bs-primary-fg-text border-[var(--bs-primary)]"
                            : "bs-surface bs-primary-text bs-border-subtle hover:bs-accent-bg"
                        }`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* CUSTOM ATELIER CUSTOMIZER BLOCK */}
          <div className="p-6 bs-surface bs-border bs-rounded space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b bs-border-subtle">
              <Sparkles className="w-5 h-5 bs-accent-text" />
              <h4 className="text-sm font-bold tracking-tight bs-primary-text">Atelier Customizer Console</h4>
            </div>

            {/* Custom slab/stone selector */}
            <div className="space-y-3">
              <span className="text-xs bs-font-semibold bs-primary-text">{CATALOG_UI_CONFIG.customWoodFinishesTitle}</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: "White Oak", spec: "Premium Solid White Oak" },
                  { name: "Natural Walnut", spec: "Figured Walnut Walnut Slab" },
                  { name: "Blackened Ash", spec: "Ebonized Coal Ash" }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setCustomWood(item.spec)}
                    className={`p-2.5 text-center bs-rounded transition-all text-xs border flex flex-col items-center justify-center gap-1 ${
                      customWood === item.spec
                        ? "bs-accent-bg bs-primary-fg-text border-[var(--bs-accent)] shadow-sm"
                        : "bg-white bs-primary-text bs-border-subtle hover:opacity-80"
                    }`}
                  >
                    <span className="font-bold">{item.name}</span>
                    <span className="text-[9px] opacity-70">Hand-Rubbed</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom fabric upholstery */}
            <div className="space-y-3">
              <span className="text-xs bs-font-semibold bs-primary-text">{CATALOG_UI_CONFIG.customFabricFibersTitle}</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: "Éclat Cream Bouclé", detail: "Cream" },
                  { name: "Truffle Velvet", detail: "Velvet" },
                  { name: "Sage Linen", detail: "Linen" }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setCustomFabric(item.name)}
                    className={`p-2.5 text-center bs-rounded transition-all text-xs border flex flex-col items-center justify-center gap-1 ${
                      customFabric === item.name
                        ? "bs-accent-bg bs-primary-fg-text border-[var(--bs-accent)] shadow-sm"
                        : "bg-white bs-primary-text bs-border-subtle hover:opacity-80"
                    }`}
                  >
                    <span className="font-bold">{item.detail}</span>
                    <span className="text-[9px] opacity-70">French Wefted</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* COMMISSION TRIGGERS */}
          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              className="w-full py-4 px-6 bs-primary-bg bs-primary-fg-text bs-rounded bs-font-semibold text-sm transition-transform duration-200 active:scale-98 shadow hover:opacity-90 cursor-pointer"
            >
              {CATALOG_UI_CONFIG.pdpAddToCartButton}
            </button>

            <button
              onClick={() => {
                dispatch(toggleWishlist(product._id));
                alert(CATALOG_UI_CONFIG.pdpAddedToWishlistSuccess);
              }}
              className="w-full py-4 px-6 bs-surface bs-primary-text bs-border bs-font-semibold bs-rounded text-sm hover:bs-primary-bg hover:bs-primary-fg-text transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isWished ? "fill-red-500 text-red-500" : ""}`} />
              <span>{isWished ? "Remove from Atelier Wishlist" : CATALOG_UI_CONFIG.pdpAddToWishlistButton}</span>
            </button>
          </div>

          {/* DELIVERY & SERVICES INFO */}
          <div className="space-y-3 pt-6 border-t bs-border-subtle">
            <h5 className="text-xs uppercase font-mono tracking-wider bs-muted-text">{CATALOG_UI_CONFIG.deliveryEstimateHeader}</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bs-surface border bs-border-subtle bs-rounded text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold bs-primary-text">
                  <Truck className="w-3.5 h-3.5 bs-accent-text" />
                  <span>{CATALOG_UI_CONFIG.deliveryStandardMethod}</span>
                </div>
                <p className="bs-muted-text leading-relaxed">{CATALOG_UI_CONFIG.deliveryStandardTime}</p>
              </div>

              <div className="p-3 bs-surface border bs-border-subtle bs-rounded text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold bs-primary-text">
                  <Wrench className="w-3.5 h-3.5 bs-accent-text" />
                  <span>White-Glove Placement</span>
                </div>
                <p className="bs-muted-text leading-relaxed">Full room setup, floor protection, package removal included.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* PROJECT ENQUIRY & QUOTE FORM */}
      <section className="py-12 p-8 bs-surface bs-border bs-rounded mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-2.5 bs-accent-bg text-white bs-rounded inline-block">
              <ClipboardList className="w-6 h-6" />
            </div>
            <h3 className="text-2xl bs-font-serif bs-font-semibold">{CATALOG_UI_CONFIG.pdpEnquiryFormHeadline}</h3>
            <p className="text-xs bs-muted-text leading-relaxed">
              {CATALOG_UI_CONFIG.pdpEnquiryFormSub}
            </p>
            <div className="pt-2 space-y-2 text-xs bs-muted-text">
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Typical engineering callback time: &lt; 2 hours</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>CAD drawings and timber swatches available on demand</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {formSubmitted ? (
              <div className="h-full flex flex-col justify-center items-center text-center p-8 bs-bg bs-border bs-rounded space-y-4">
                <CheckCircle className="w-12 h-12 bs-secondary-text animate-bounce" />
                <h4 className="text-lg bs-font-serif bs-font-semibold mt-2">Enquiry Sent Successfully</h4>
                <p className="text-xs bs-muted-text max-w-sm leading-relaxed">
                  {CATALOG_UI_CONFIG.pdpEnquirySuccessMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="px-4 py-2 bs-primary-bg bs-primary-fg-text bs-rounded text-xs font-bold shadow"
                >
                  Submit Another Project Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs bs-font-medium bs-muted-text">{CATALOG_UI_CONFIG.pdpEnquiryNameLabel}</label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Richard Rogers"
                      className="w-full p-2.5 bg-white bs-border-subtle bs-rounded text-xs focus:outline-none focus:ring-1 focus:ring-[var(--bs-accent)]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs bs-font-medium bs-muted-text">{CATALOG_UI_CONFIG.pdpEnquiryEmailLabel}</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="richard@architect.com"
                      className="w-full p-2.5 bg-white bs-border-subtle bs-rounded text-xs focus:outline-none focus:ring-1 focus:ring-[var(--bs-accent)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-white bs-border-subtle bs-rounded text-[11px] space-y-1">
                    <span className="bs-muted-text">Requested Wood Finish:</span>
                    <p className="font-bold bs-primary-text">{customWood}</p>
                  </div>
                  <div className="p-3 bg-white bs-border-subtle bs-rounded text-[11px] space-y-1">
                    <span className="bs-muted-text">Requested Weft Fibers:</span>
                    <p className="font-bold bs-primary-text">{customFabric}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs bs-font-medium bs-muted-text">{CATALOG_UI_CONFIG.pdpEnquiryMsgLabel}</label>
                  <textarea
                    rows={4}
                    value={enquiryMsg}
                    onChange={(e) => setEnquiryMsg(e.target.value)}
                    placeholder="Provide bespoke sizing considerations, layout obstacles, or additional custom requests."
                    className="w-full p-2.5 bg-white bs-border-subtle bs-rounded text-xs focus:outline-none focus:ring-1 focus:ring-[var(--bs-accent)] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-6 bs-accent-bg bs-primary-fg-text bs-rounded bs-font-semibold text-xs uppercase tracking-wider transition-all hover:opacity-90 active:scale-98"
                >
                  {CATALOG_UI_CONFIG.pdpEnquirySubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* RELATED HEIRLOOMS CATALOG */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest bs-accent-text bs-font-bold mb-2">COMPLETE THE HARMONY</span>
            <h2 className="text-2xl bs-font-serif bs-font-semibold">Complementary Pieces</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((p) => {
              const pImg = p.gallery.find(gi => gi.id === p.primaryImageId) || p.gallery[0];
              return (
                <div
                  key={p._id}
                  onClick={() => onNavigateToProduct(p.slug)}
                  className="group cursor-pointer space-y-3"
                >
                  <div className="relative overflow-hidden bs-rounded bs-border-subtle bs-surface aspect-[4/3] bs-shadow-sm">
                    <img
                      src={pImg?.url}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-start px-1">
                    <div>
                      <h4 className="text-sm bs-font-serif bs-font-semibold limit-lines-1 group-hover:bs-accent-text transition-colors">
                        {p.name}
                      </h4>
                      <p className="text-[11px] bs-muted-text mt-0.5">{p.sku}</p>
                    </div>
                    <span className="text-sm bs-font-semibold bs-accent-text">${p.pricing.price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
}
