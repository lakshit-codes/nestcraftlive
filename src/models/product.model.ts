/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductDocument {
  _id: string;
  name: string;
  sku: string;
  slug: string;
  description: string;
  status: "active" | "draft" | "archived";
  type: "physical";
  categoryIds: string[];
  pricing: {
    price: string;
    compareAtPrice: string;
  };
  options: Array<{
    id: string;
    name: string;
    key: string;
    values: string[];
  }>;
  variants: Array<{
    _id: string;
    key: string; // e.g. "finish:walnut,fabric:boucle"
    title: string;
    price: string;
    stock: number;
    status: string;
  }>;
  gallery: Array<{
    id: string;
    url: string;
    alt: string;
  }>;
  primaryImageId: string;
  primaryCategoryId: string;
}
