/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductDocument } from "../models/product.model";

// A pre-compiled set of luxury, modern products from Nestcraft Living
export const INITIAL_PRODUCTS: ProductDocument[] = [
  {
    _id: "prod-1",
    name: "Aurelia Bouclé Lounge Chair",
    sku: "NCL-CH-001",
    slug: "aurelia-boucle-lounge-chair",
    description: "Sinuously curved lounge chair upholstered in premium tactile French bouclé fabric. The Aurelia pairs sculptural organic form with ergonomic cradling comfort, resting on a concealed solid oak revolving base.",
    status: "active",
    type: "physical",
    categoryIds: ["living-room", "lounge", "bestsellers"],
    pricing: {
      price: "1850",
      compareAtPrice: "2400"
    },
    options: [
      {
        id: "opt-1",
        name: "Upholstery",
        key: "fabric",
        values: ["Éclat Cream Bouclé", "Truffle Velvet", "Sage Herringbone"]
      },
      {
        id: "opt-2",
        name: "Plinth Base",
        key: "base",
        values: ["Smoked Oak", "Natural Walnut", "Brushed Brass"]
      }
    ],
    variants: [
      { _id: "v-1-1", key: "fabric:cream,base:oak", title: "Aurelia Lounge Chair - Cream Bouclé / Smoked Oak", price: "1850", stock: 12, status: "active" },
      { _id: "v-1-2", key: "fabric:cream,base:walnut", title: "Aurelia Lounge Chair - Cream Bouclé / Natural Walnut", price: "1950", stock: 8, status: "active" },
      { _id: "v-1-3", key: "fabric:cream,base:brass", title: "Aurelia Lounge Chair - Cream Bouclé / Brushed Brass", price: "2100", stock: 4, status: "active" },
      { _id: "v-1-4", key: "fabric:truffle,base:oak", title: "Aurelia Lounge Chair - Truffle Velvet / Smoked Oak", price: "1850", stock: 5, status: "active" },
      { _id: "v-1-5", key: "fabric:truffle,base:walnut", title: "Aurelia Lounge Chair - Truffle Velvet / Natural Walnut", price: "1950", stock: 6, status: "active" }
    ],
    gallery: [
      { id: "img-1-1", url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800", alt: "Aurelia Bouclé Lounge Chair in creamy white bouclé, elegant side view" },
      { id: "img-1-2", url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800", alt: "Aurelia Lounge Chair in luxury residential setting" },
      { id: "img-1-3", url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800", alt: "Detailed textural closeup of the French upholstery fabric" }
    ],
    primaryImageId: "img-1-1",
    primaryCategoryId: "living-room"
  },
  {
    _id: "prod-2",
    name: "Travertine Monolith Dining Table",
    sku: "NCL-TB-002",
    slug: "travertine-monolith-dining-table",
    description: "Sculpted from hand-selected, honed Italian travertine, this monumental dining table features twin fluted column pedestals and a thick bullnose slab. The raw beauty of open-pore natural stone is retained and oil-sealed for endurance.",
    status: "active",
    type: "physical",
    categoryIds: ["dining-room", "tables", "new-arrivals"],
    pricing: {
      price: "4200",
      compareAtPrice: "4800"
    },
    options: [
      {
        id: "opt-3",
        name: "Stone Finish",
        key: "stone",
        values: ["Honed Ivory Travertine", "Filled Classic Travertine", "Noce Dark Travertine"]
      },
      {
        id: "opt-4",
        name: "Dimensions",
        key: "length",
        values: ["78\" (6 Seater)", "96\" (8 Seater)", "108\" (10 Seater)"]
      }
    ],
    variants: [
      { _id: "v-2-1", key: "stone:ivory,length:78", title: "Travertine Table 78\" - Honed Ivory", price: "4200", stock: 3, status: "active" },
      { _id: "v-2-2", key: "stone:ivory,length:96", title: "Travertine Table 96\" - Honed Ivory", price: "4600", stock: 2, status: "active" },
      { _id: "v-2-3", key: "stone:classic,length:78", title: "Travertine Table 78\" - Filled Classic", price: "4350", stock: 5, status: "active" },
      { _id: "v-2-4", key: "stone:classic,length:96", title: "Travertine Table 96\" - Filled Classic", price: "4750", stock: 1, status: "active" }
    ],
    gallery: [
      { id: "img-2-1", url: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800", alt: "Travertine Monolith Dining Table, displaying majestic ivory stone textures" },
      { id: "img-2-2", url: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&q=80&w=800", alt: "Dining space featuring Travertine Monolith Table paired with linen chairs" }
    ],
    primaryImageId: "img-2-1",
    primaryCategoryId: "dining-room"
  },
  {
    _id: "prod-3",
    name: "Emerson Organic Oak Credenza",
    sku: "NCL-CR-003",
    slug: "emerson-organic-oak-credenza",
    description: "An elegant low-profile buffet boasting seamless curved oak tambour doors that slide back to reveal adjustable shelving and solid black walnut drawers. Resting on gently tapered structural dowel columns.",
    status: "active",
    type: "physical",
    categoryIds: ["dining-room", "living-room", "storage"],
    pricing: {
      price: "2900",
      compareAtPrice: "3400"
    },
    options: [
      {
        id: "opt-5",
        name: "Oak Hues",
        key: "oak",
        values: ["Warm White Oak", "Ebonized Charcoal Oak", "Fumed Harvest Oak"]
      }
    ],
    variants: [
      { _id: "v-3-1", key: "oak:white", title: "Emerson Credenza - Warm White Oak", price: "2900", stock: 7, status: "active" },
      { _id: "v-3-2", key: "oak:charcoal", title: "Emerson Credenza - Ebonized Charcoal Oak", price: "3100", stock: 4, status: "active" },
      { _id: "v-3-3", key: "oak:harvest", title: "Emerson Credenza - Fumed Harvest Oak", price: "2900", stock: 2, status: "active" }
    ],
    gallery: [
      { id: "img-3-1", url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800", alt: "Emerson Organic Oak Credenza positioned against plaster walls" },
      { id: "img-3-2", url: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=800", alt: "Detail of the tambour slatted doors curving around the corners" }
    ],
    primaryImageId: "img-3-1",
    primaryCategoryId: "dining-room"
  },
  {
    _id: "prod-4",
    name: "Serenade Floating Platform Bed",
    sku: "NCL-BD-004",
    slug: "serenade-floating-platform-bed",
    description: "A cantilevered premium bed frame creating an ethereal floating sensation. Designed with an ultra-wide upholstered back panel in high-grade Belgian linen containing integrated smart charging outlets and dimmable soft backlighting lanes.",
    status: "active",
    type: "physical",
    categoryIds: ["bedroom", "beds", "new-arrivals"],
    pricing: {
      price: "3150",
      compareAtPrice: "3800"
    },
    options: [
      {
        id: "opt-6",
        name: "Linen Wash",
        key: "linen",
        values: ["Oatmeal Wash", "Slate Gray Linen", "Mist Blue Linen"]
      },
      {
        id: "opt-7",
        name: "Mattress Dimensions",
        key: "size",
        values: ["Queen", "King", "California King"]
      }
    ],
    variants: [
      { _id: "v-4-1", key: "linen:oatmeal,size:queen", title: "Serenade Bed Queen - Oatmeal", price: "3150", stock: 3, status: "active" },
      { _id: "v-4-2", key: "linen:oatmeal,size:king", title: "Serenade Bed King - Oatmeal", price: "3450", stock: 5, status: "active" },
      { _id: "v-4-3", key: "linen:slate,size:queen", title: "Serenade Bed Queen - Slate Gray", price: "3150", stock: 4, status: "active" },
      { _id: "v-4-4", key: "linen:slate,size:king", title: "Serenade Bed King - Slate Gray", price: "3450", stock: 2, status: "active" }
    ],
    gallery: [
      { id: "img-4-1", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800", alt: "Serenade Floating Platform Bed styled with minimalist linen cushions" },
      { id: "img-4-2", url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800", alt: "Ambient night shot of Serenade Bed with illuminated perimeter lighting" }
    ],
    primaryImageId: "img-4-1",
    primaryCategoryId: "bedroom"
  },
  {
    _id: "prod-5",
    name: "Caldera Smoked Glass Chandelier",
    sku: "NCL-LT-005",
    slug: "caldera-smoked-glass-chandelier",
    description: "A striking, sculptural canopy highlighting hand-blown fluid smoked glass spheres suspended from an asymmetrical dark aged iron frame. Provides deep, warm, diffuse ambient illumination.",
    status: "active",
    type: "physical",
    categoryIds: ["lighting", "bestsellers"],
    pricing: {
      price: "1980",
      compareAtPrice: "2500"
    },
    options: [
      {
        id: "opt-8",
        name: "Metal Accent",
        key: "metal",
        values: ["Aged Dark Iron", "Brushed Antique Brass"]
      },
      {
        id: "opt-9",
        name: "Glass Tint",
        key: "tint",
        values: ["Deep Smoked Gray", "Amber Cognac", "Frosted Pearl Opal"]
      }
    ],
    variants: [
      { _id: "v-5-1", key: "metal:iron,tint:smoked", title: "Caldera Chandelier Iron - Smoked Gray", price: "1980", stock: 6, status: "active" },
      { _id: "v-5-2", key: "metal:iron,tint:amber", title: "Caldera Chandelier Iron - Amber Cognac", price: "1980", stock: 4, status: "active" },
      { _id: "v-5-3", key: "metal:brass,tint:smoked", title: "Caldera Chandelier Brass - Smoked Gray", price: "2150", stock: 2, status: "active" },
      { _id: "v-5-4", key: "metal:brass,tint:frosted", title: "Caldera Chandelier Brass - Frosted Pearl", price: "2150", stock: 3, status: "active" }
    ],
    gallery: [
      { id: "img-5-1", url: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800", alt: "Caldera Smoked Glass Chandelier illuminating a tall architectural gallery room" }
    ],
    primaryImageId: "img-5-1",
    primaryCategoryId: "lighting"
  }
];

// In-Memory database mimicking crude aggregation and CRUD pipelines
class NestcraftDBPool {
  private products: ProductDocument[] = [...INITIAL_PRODUCTS];

  async getProductsCollection() {
    return {
      find: (filter: any = {}) => {
        return {
          toArray: async () => {
            let res = [...this.products];
            if (filter.status) {
              res = res.filter(p => p.status === filter.status);
            }
            if (filter.categoryIds && filter.categoryIds.$in) {
              const categories = filter.categoryIds.$in;
              res = res.filter(p => p.categoryIds.some(c => categories.includes(c)));
            }
            return res;
          }
        };
      },
      findOne: async (filter: any) => {
        if (filter._id) {
          return this.products.find(p => p._id === filter._id) || null;
        }
        if (filter.slug) {
          return this.products.find(p => p.slug === filter.slug) || null;
        }
        return null;
      },
      aggregate: (pipeline: any[]) => {
        return {
          toArray: async () => {
            // Primitive aggregation router
            let output = [...this.products];
            for (const stage of pipeline) {
              if (stage.$match) {
                const match = stage.$match;
                if (match.status) {
                  output = output.filter(p => p.status === match.status);
                }
                if (match._id) {
                  output = output.filter(p => p._id === match._id);
                }
                if (match.categoryIds) {
                  if (typeof match.categoryIds === "string") {
                    output = output.filter(p => p.categoryIds.includes(match.categoryIds));
                  } else if (match.categoryIds.$in) {
                    output = output.filter(p => p.categoryIds.some(c => match.categoryIds.$in.includes(c)));
                  }
                }
              }
              if (stage.$sort) {
                // simple sort logic
              }
              if (stage.$limit) {
                output = output.slice(0, stage.$limit);
              }
            }
            return output;
          }
        };
      }
    };
  }
}

export const dbPool = new NestcraftDBPool();

export async function getProducts(filter: any = {}) {
  const coll = await dbPool.getProductsCollection();
  return coll.find(filter).toArray();
}

export async function getProductById(id: string) {
  const coll = await dbPool.getProductsCollection();
  return coll.findOne({ _id: id });
}
