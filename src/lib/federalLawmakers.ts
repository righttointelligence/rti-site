import { VALID_STATES } from "../../tools/civic-data/lib/states";

export type FederalMember = {
  id: string;
  name: string;
  state: string;
  district?: string;
  party: string;
  phone: string;
  office: string;
  url: string;
  energyAndCommerce?: boolean;
  ecRole?: string;
};

type Query = { stateKey?: string; zip?: string };
export type FederalLookupResult = {
  ok: true;
  source: "official-house-senate-census-119";
  stateKey: string | null;
  zip: string | null;
  districts: string[];
  house: FederalMember[];
  houseCount: number;
  senators: FederalMember[];
  multiDistrictZip: boolean;
};

export class FederalLookupError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

export async function resolveFederalLawmakers(input: unknown, read: <T>(path: string) => Promise<T>): Promise<FederalLookupResult> {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new FederalLookupError("invalid_query", 400);
  const { stateKey, zip } = input as Query;
  if (stateKey === undefined && zip === undefined) throw new FederalLookupError("state_or_zip_required", 400);
  if (stateKey !== undefined && stateKey !== "DC" && !VALID_STATES.has(stateKey)) throw new FederalLookupError("invalid_state", 400);
  if (zip !== undefined && (typeof zip !== "string" || !/^\d{5}$/.test(zip))) throw new FederalLookupError("invalid_zip", 400);

  const dir = "/civic-data/congress";
  const [members, map] = await Promise.all([
    read<{ house: FederalMember[]; senate: FederalMember[] }>(`${dir}/members.json`),
    zip ? read<Record<string, string[]>>(`${dir}/zip-to-cd.json`) : undefined,
  ]);
  const all = zip ? map![zip] : [];
  if (!all) throw new FederalLookupError("zip_not_found", 422);
  const districts = stateKey ? all.filter(cd => cd.startsWith(`${stateKey}-`)) : all;
  if (zip && !districts.length) throw new FederalLookupError("zip_state_mismatch", 422);
  const states = new Set(stateKey ? [stateKey] : districts.map(cd => cd.slice(0, 2)));
  const house = members.house.filter(m => zip ? districts.includes(`${m.state}-${m.district}`) : m.state === stateKey && m.energyAndCommerce);
  return { ok: true, source: "official-house-senate-census-119", stateKey: states.size === 1 ? [...states][0] : null,
    zip: zip ?? null, districts, house, houseCount: house.length, senators: members.senate.filter(m => states.has(m.state)), multiDistrictZip: all.length > 1 };
}

export async function lookupFederalLawmakers(query: Query): Promise<FederalLookupResult> {
  const res = await fetch("/api/federal-lawmakers", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(query) });
  const body = res.headers.get("content-type")?.includes("application/json") ? await res.json() : null;
  if (res.ok && body?.ok === true && body.source === "official-house-senate-census-119") return body;
  if (res.status !== 404 && body?.error !== "worker_not_running") throw new FederalLookupError(body?.error ?? "federal_lookup_failed", res.status);
  return resolveFederalLawmakers(query, async path => {
    const asset = await fetch(path);
    if (!asset.ok || !asset.headers.get("content-type")?.includes("application/json")) throw new Error("federal_assets_unavailable");
    return asset.json();
  });
}
