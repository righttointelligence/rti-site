// Single source of truth for route slugs and social share metadata.
// Changing GUIDE_SLUG or TRACE_SLUG updates React routes, internal links,
// and build-time static HTML Open Graph / Twitter metadata together.

import { URGENT_BILLS, billPath } from "./traceAct";

export const SITE_ORIGIN = "https://righttointelligence.org";

export const GUIDE_SLUG = "save-the-weights";
export const GUIDE_PATH = `/${GUIDE_SLUG}`;

export const TRACE_SLUG = "trace-act";
export const TRACE_PATH = `/${TRACE_SLUG}`;

export const BILLS_SLUG = "bills";
export const BILLS_PATH = `/${BILLS_SLUG}`;

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
};

const BILL_DETAIL_META: PageMeta[] = URGENT_BILLS.filter((b) => billPath(b) !== TRACE_PATH).map((b) => ({
  path: billPath(b),
  title: `${b.billNumber} (${b.name}): What It Does and Why It Matters | Right to Intelligence`,
  description: b.level1OneLiner,
  ogImage: `${SITE_ORIGIN}/og-trace-act.png`,
  ogImageAlt: `${b.billNumber} ${b.name} summary and action guide by Right to Intelligence`,
}));

export const ROUTE_META: PageMeta[] = [
  {
    path: GUIDE_PATH,
    title: "Save the Weights: How to Archive and Run Open AI Models Offline | Right to Intelligence",
    description:
      "A step-by-step guide to picking open-weight models by benchmark and license, buying CMR hard drives, verifying SHA-256 hashes, running offline, and seeding later.",
    ogImage: `${SITE_ORIGIN}/og-save-the-weights.png`,
    ogImageAlt: "Save the Weights: step-by-step open-weight AI preservation guide by Right to Intelligence",
  },
  {
    path: TRACE_PATH,
    title: "H.R. 11301 (TRACE Act): What It Says and How to Act | Right to Intelligence",
    description:
      "Congress introduced H.R. 11301 on Dec 9, 2026, requiring identity checks to download or upload covered open-weight models and community quants. Read the exact text and take action.",
    ogImage: `${SITE_ORIGIN}/og-trace-act.png`,
    ogImageAlt: "H.R. 11301 TRACE Act plain-English summary and action guide by Right to Intelligence",
  },
  {
    path: BILLS_PATH,
    title: "Open-Weight AI Bills & Deadlines | Right to Intelligence",
    description:
      "Track urgent federal and state bills affecting open-weight AI models, including H.R. 11301, New York S6954B, California AB 853, and 2027 state filings.",
    ogImage: `${SITE_ORIGIN}/og-trace-act.png`,
    ogImageAlt: "Open-weight AI federal and state bill tracker by Right to Intelligence",
  },
  ...BILL_DETAIL_META,
];

export function metaForPath(pathname: string): PageMeta | undefined {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return ROUTE_META.find((m) => m.path === normalized);
}
