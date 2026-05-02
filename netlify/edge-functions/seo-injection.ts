import type { Context } from "https://edge.netlify.com";

const DOMAIN = "https://fatherandsonservicellc.com";
const BRAND = "Father & Son Service LLC";
const OG_IMAGE = "/father_son-removebg-preview.png";
const PHONE = "(904) 728-7056";

interface SEOData {
  title: string;
  description: string;
}

function getSEOData(path: string): SEOData {
  const p = path.replace(/\/$/, "") || "/";

  const staticRoutes: Record<string, SEOData> = {
    "/": {
      title: `Jacksonville Remodel Experts | ${BRAND}`,
      description: `Drywall, paint, bath, floors & pressure washing in Jacksonville, FL. ${PHONE}. Free estimates, 24-hour scheduling, referral-friendly crews.`,
    },
    "/about": {
      title: `About Our Crew | ${BRAND}`,
      description: `Jacksonville remodeling with Father & Son Service LLC: drywall, paint, baths, floors, washing. Honest scopes, tidy crews. Call ${PHONE} anytime.`,
    },
    "/services": {
      title: `Drywall Paint & Bath | ${BRAND}`,
      description: `Explore drywall finishing, interior & exterior painting, bathroom remodels, flooring, and pressure washing. ${PHONE} for estimates in Jacksonville.`,
    },
    "/locations": {
      title: `Service Areas We Cover | ${BRAND}`,
      description: `Jacksonville, beaches, Clay & St. Johns within ~30 miles. Local pages, live map pins, drywall to washing. ${BRAND} ${PHONE}.`,
    },
    "/gallery": {
      title: `Project Gallery Photos | ${BRAND}`,
      description: `See real ${BRAND} jobs across Jacksonville—drywall, paint, baths, and exteriors. Call ${PHONE} to book your walkthrough today.`,
    },
    "/blog": {
      title: `Remodeling Tips & Guides | ${BRAND}`,
      description: `Florida-smart remodeling tips on drywall moisture, exterior prep, bath sequencing. Call ${PHONE}. ${BRAND}, Jacksonville. Free reads.`,
    },
  };

  if (staticRoutes[p]) return staticRoutes[p];

  const serviceMap: Record<string, SEOData> = {
    drywall: {
      title: `Drywall Install & Repair | ${BRAND}`,
      description: `Hang, tape, and finish drywall across Jacksonville with ${BRAND}: repairs, textures, paint-ready surfaces. Estimates ${PHONE}.`,
    },
    "drywall-finish": {
      title: `Drywall Finishing Experts | ${BRAND}`,
      description: `Skim coats and level-five finishes for flawless paint. Jacksonville pros who sand for real-world light. ${PHONE}.`,
    },
    "interior-exterior-painting": {
      title: `Interior Exterior Painters | ${BRAND}`,
      description: `Interior & exterior painting with proper prep for humidity. Jacksonville homes, rentals, and listings. ${PHONE}.`,
    },
    "bathroom-remodeling": {
      title: `Bathroom Remodeling Jax | ${BRAND}`,
      description: `Bathroom remodels with moisture-smart boards, drywall, and finishes. Jacksonville-area scheduling. ${PHONE}.`,
    },
    flooring: {
      title: `Flooring Installation Team | ${BRAND}`,
      description: `Flooring installs with flat substrates and clean transitions in Jacksonville. ${PHONE} for measurements and estimates.`,
    },
    "pressure-washing": {
      title: `Pressure Washing Specials | ${BRAND}`,
      description: `House & concrete washing before paint or events—ask about 15% savings. Jacksonville service. ${PHONE}.`,
    },
  };

  const serviceMatch = p.match(/^\/services\/(.+)$/);
  if (serviceMatch && serviceMap[serviceMatch[1]]) return serviceMap[serviceMatch[1]];

  const locationMap: Record<string, SEOData> = {
    jacksonville: {
      title: `Jacksonville Drywall & Paint | ${BRAND}`,
      description: `Jacksonville remodeling hub for drywall, paint, baths, floors, and washing. ${PHONE} answers 24 hours for estimates.`,
    },
    "jacksonville-beach": {
      title: `Jacksonville Beach Remodel | ${BRAND}`,
      description: `Coastal-smart drywall, paint, and washing for Jacksonville Beach homes. ${PHONE} for HOA-friendly scheduling.`,
    },
    "neptune-beach": {
      title: `Neptune Beach Remodel Help | ${BRAND}`,
      description: `Neptune Beach drywall, paint, bath, and pressure washing from ${BRAND}. Tidy crews, HOA-aware scheduling. Call ${PHONE} now.`,
    },
    "atlantic-beach": {
      title: `Atlantic Beach Home Pros | ${BRAND}`,
      description: `Atlantic Beach remodel support: baths, paint, and exterior washes. ${PHONE} for Father & Son Service LLC.`,
    },
    "orange-park": {
      title: `Orange Park Remodel Crew | ${BRAND}`,
      description: `Orange Park & Clay County drywall, paint, flooring, and baths. Family-friendly phasing. ${PHONE}.`,
    },
    lakeside: {
      title: `Lakeside Remodel Support | ${BRAND}`,
      description: `Lakeside-area painting, drywall, and washing with careful landscaping protection. ${PHONE}.`,
    },
    "fleming-island": {
      title: `Fleming Island Remodel | ${BRAND}`,
      description: `Fleming Island bathroom and exterior updates with polished finishes. ${PHONE} for estimates.`,
    },
    middleburg: {
      title: `Middleburg Painting & Bath | ${BRAND}`,
      description: `Middleburg remodeling routes for drywall, paint, floors, and pressure washing. ${PHONE}.`,
    },
    "ponte-vedra-beach": {
      title: `Ponte Vedra Remodel Pros | ${BRAND}`,
      description: `High-finish drywall and paint for Ponte Vedra Beach estates. ${PHONE} for discreet crews.`,
    },
    "st-johns": {
      title: `St Johns Remodel Support | ${BRAND}`,
      description: `St Johns County paint, drywall, and bath updates for new and existing homes. ${PHONE}.`,
    },
    "green-cove-springs": {
      title: `Green Cove Springs Remodel | ${BRAND}`,
      description: `Historic-friendly prep and coatings in Green Cove Springs. ${PHONE} for Father & Son Service LLC.`,
    },
    baldwin: {
      title: `Baldwin Remodeling & Wash | ${BRAND}`,
      description: `Baldwin-area exteriors, shops, and home interiors. Drywall through pressure washing. ${PHONE}.`,
    },
  };

  const locationMatch = p.match(/^\/locations\/(.+)$/);
  if (locationMatch && locationMap[locationMatch[1]]) return locationMap[locationMatch[1]];

  const blogMap: Record<string, SEOData> = {
    "drywall-moisture-jacksonville": {
      title: `Fix Drywall Moisture Jax | ${BRAND}`,
      description: `Stop hidden drywall moisture in Jacksonville before repainting. Ventilation, primers, and repair tips from Father & Son Service LLC. ${PHONE}.`,
    },
    "exterior-paint-prep-florida": {
      title: `Exterior Paint Prep Florida | ${BRAND}`,
      description: `Wash, caulk, and prime correctly before Florida exterior paint. Father & Son Service LLC shares the pro sequence. ${PHONE}.`,
    },
    "bathroom-remodel-sequence": {
      title: `Bathroom Remodel Sequence | ${BRAND}`,
      description: `Order drywall, paint, and fixtures the right way to protect finishes. Jacksonville guidance from Father & Son Service LLC. ${PHONE}.`,
    },
  };

  const blogMatch = p.match(/^\/blog\/(.+)$/);
  if (blogMatch && blogMap[blogMatch[1]]) return blogMap[blogMatch[1]];

  return {
    title: `Jacksonville Remodeling | ${BRAND}`,
    description: `Drywall, paint, baths, floors, and pressure washing across Jacksonville, FL by ${BRAND}. Estimates anytime. Call 24/7: ${PHONE}.`,
  };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default async function handler(req: Request, context: Context) {
  const url = new URL(req.url);
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("text/html")) return response;

  const seo = getSEOData(url.pathname);
  const origin = url.origin;
  const ogImage = `${origin}${OG_IMAGE}`;
  const canonicalPath = url.pathname.replace(/\/$/, "") || "/";
  const canonicalUrl = `${DOMAIN}${canonicalPath === "/" ? "/" : canonicalPath}`;

  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);

  const metaTags = `
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />
  `;

  let html = await response.text();
  html = html.replace(/<title>.*?<\/title>/g, "");
  html = html.replace(/<meta\s+name="description"[^>]*>/g, "");
  html = html.replace(/<meta\s+property="og:[^"]*"[^>]*>/g, "");
  html = html.replace(/<meta\s+name="twitter:[^"]*"[^>]*>/g, "");
  html = html.replace(/<link\s+rel="canonical"[^>]*>/g, "");
  html = html.replace("</head>", `${metaTags}\n</head>`);

  return new Response(html, { status: response.status, headers: response.headers });
}

export const config = { path: "/*" };
