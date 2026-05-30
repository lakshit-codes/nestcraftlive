/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HERO_COSMIC_CONFIG, TRUST_CERTIFICATIONS } from "../../../components/home/HeroConfig";

export async function GET(request: Request) {
  try {
    // Pipeline delivery of CMS page section coordinates
    const cmsPayload = {
      hero: HERO_COSMIC_CONFIG,
      certificates: TRUST_CERTIFICATIONS,
      brandName: "Nestcraft Living",
      contact: {
        address: "Via Fondazza 42, Bologna, Italy",
        atelierPhone: "+39 051 229192",
        supportEmail: "atelier@nestcraft-living.corp"
      }
    };

    return new Response(JSON.stringify({ success: true, blocks: cmsPayload }), {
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
