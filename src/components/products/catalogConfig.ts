/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CatalogLabels {
  mainHeader: string;
  catalogSubtitle: string;
  searchPlaceholder: string;
  categoryFilterAll: string;
  filterByCategoriesHeader: string;
  resultsCountLabel: string;
  noProductsFound: string;
  resetAllFilters: string;
  itemStockStatusInStock: string;
  itemStockStatusLowStock: string;
  itemStockStatusOutOfStock: string;
  pdpChooseOptionsTitle: string;
  pdpMaterialFinishTitle: string;
  pdpVariantLabel: string;
  pdpAddToCartButton: string;
  pdpAddToWishlistButton: string;
  pdpAddedToWishlistSuccess: string;
  pdpEnquiryFormHeadline: string;
  pdpEnquiryFormSub: string;
  pdpEnquiryNameLabel: string;
  pdpEnquiryEmailLabel: string;
  pdpEnquiryMsgLabel: string;
  pdpEnquirySubmit: string;
  pdpEnquirySuccessMsg: string;
  customWoodFinishesTitle: string;
  customFabricFibersTitle: string;
  customFurnitureSubmitEnquiry: string;
  checkoutHeadline: string;
  deliveryEstimateHeader: string;
  deliveryStandardMethod: string;
  deliveryStandardTime: string;
  deliveryPremiumMethod: string;
  deliveryPremiumTime: string;
  newsletterHeadline: string;
  newsletterSub: string;
  newsletterButton: string;
  newsletterSuccess: string;
}

export const CATALOG_UI_CONFIG: CatalogLabels = {
  mainHeader: "Atelier Furniture Collection",
  catalogSubtitle: "Curated heirloom creations showcasing unparalleled woodcraft and stone architecture",
  searchPlaceholder: "Search Aurelia, Travertine, Emerson...",
  categoryFilterAll: "All Master Designs",
  filterByCategoriesHeader: "CATEGORIES",
  resultsCountLabel: "sculptures matching discovery",
  noProductsFound: "No pieces matched the active query filters.",
  resetAllFilters: "Reset Catalog Filters",
  itemStockStatusInStock: "Available to Craft (In Stock)",
  itemStockStatusLowStock: "Limited Material Supply (Low Stock)",
  itemStockStatusOutOfStock: "Atelier Allocation Reserved",
  pdpChooseOptionsTitle: "Tailor Your Specification",
  pdpMaterialFinishTitle: "Selected Finish & Details",
  pdpVariantLabel: "Selected Variant",
  pdpAddToCartButton: "Add to Active Order",
  pdpAddToWishlistButton: "Save to Atelier Wishlist",
  pdpAddedToWishlistSuccess: "Aesthetic piece saved securely in your wishlist.",
  pdpEnquiryFormHeadline: "Custom Installation & Dimension Enquiry",
  pdpEnquiryFormSub: "Connect directly with our master woodworkers to arrange custom fitting, tailored sizes, or specialized materials for your residential project.",
  pdpEnquiryNameLabel: "Full Name",
  pdpEnquiryEmailLabel: "Email Address",
  pdpEnquiryMsgLabel: "Project Scope & Dimensions Details",
  pdpEnquirySubmit: "Request Tailored Atelier Quote",
  pdpEnquirySuccessMsg: "Atelier quote proposal received. Our master joiner will respond within 24 working hours.",
  customWoodFinishesTitle: "Premium Wood Slab & Stone Selections",
  customFabricFibersTitle: "Curated Textile & Bouclé Options",
  customFurnitureSubmitEnquiry: "Submit Bespoke Commission Request",
  checkoutHeadline: "Complete Your Commission",
  deliveryEstimateHeader: "Delivery & Specialized Fitting Services",
  deliveryStandardMethod: "Complimentary White-Glove Installation",
  deliveryStandardTime: "Ships in 6-8 weeks includes assembly and placement",
  deliveryPremiumMethod: "Atelier Insured Air Freight Priority",
  deliveryPremiumTime: "Ships in 3-4 weeks with certified building fitting",
  newsletterHeadline: "The Nestcraft Architectural Chronicle",
  newsletterSub: "Gain private invitation to seasonal furniture reveals, fabric releases, and organic design retrospectives.",
  newsletterButton: "Subscribe to Chronicle",
  newsletterSuccess: "Private invitation dispatched check your inbox soon."
};

export const CATEGORIES_LIST = [
  { id: "all", name: "All Master Designs" },
  { id: "living-room", name: "Living Spaces" },
  { id: "dining-room", name: "Dining Chambers" },
  { id: "bedroom", name: "Sleephaven Suites" },
  { id: "lighting", name: "Atmosphere Lighting" }
];
