/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { getProducts } from "../../../../lib/db";

// Direct MongoDB Aggregator API route response
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const category = url.searchParams.get("category") || "all";
    
    // Aggregation pipeline options
    const filter: any = { status: "active" };
    if (category !== "all") {
      filter.categoryIds = { $in: [category] };
    }

    const items = await getProducts(filter);

    return new Response(JSON.stringify({ success: true, count: items.length, data: items }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
