/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface HeroConfig {
  editorialPrefix: string;
  headlineTitle: string;
  headlineEmphasis: string;
  narrativeBody: string;
  primaryButtonLabel: string;
  secondaryButtonLabel: string;
  trustIndicatorLabel: string;
  trustScoreValue: string;
  sculpturalAssetUrl: string;
  sculpturalAssetAlt: string;
}

export const HERO_COSMIC_CONFIG: HeroConfig = {
  editorialPrefix: "AESTHETIC NOBILITY • COLLECTION 2026",
  headlineTitle: "Sculpted Spaces for",
  headlineEmphasis: "Artful Living.",
  narrativeBody: "Nestcraft Living designs organic, architectural-grade furnishings forged with heirloom timber, Italian travertine, and French bouclé. Uniting timeless silhouettes with innovative customization.",
  primaryButtonLabel: "Explore Living Catalog",
  secondaryButtonLabel: "Configure Custom Atelier",
  trustIndicatorLabel: "Michelin-grade interior reviews globally",
  trustScoreValue: "4.95 Rating • 2,400+ Homes Configured",
  sculpturalAssetUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
  sculpturalAssetAlt: "Luxury living room setting displaying curved velvet sofas, warm plaster walls, and natural travertine coffee tables."
};

export interface TrustBadge {
  id: string;
  title: string;
  subtitle: string;
}

export const TRUST_CERTIFICATIONS: TrustBadge[] = [
  { id: "cert-1", title: "Italian Travertine Quarry Certification", subtitle: "Direct ethical sourcing from classic Tuscany quarries" },
  { id: "cert-2", title: "10-Year Structural Heirloom Guarantee", subtitle: "Double-reinforced mortise & tenon joints" },
  { id: "cert-3", title: "White-Glove Assembly & Fitting", subtitle: "Complimentary global distribution & home placement" }
];

export interface RoomGalleryItem {
  id: string;
  title: string;
  image: string;
  productsRef: string[];
}

export const ROOM_GALLERY_CONFIG: RoomGalleryItem[] = [
  { id: "room-1", title: "Travertine Minimalism Dining", image: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&q=80&w=800", productsRef: ["prod-2"] },
  { id: "room-2", title: "Curved Bouclé Lounge Nook", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800", productsRef: ["prod-1"] },
  { id: "room-3", title: "The Floating Bed Solitude", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800", productsRef: ["prod-4"] }
];
