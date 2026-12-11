import { mkdir } from "node:fs/promises";
import { STATE_ROWS } from "./lib/states.ts";
import type { FederalMember } from "../../src/lib/federalLawmakers.ts";

const feeds = [
  ["Office of the Clerk, U.S. House of Representatives", "https://clerk.house.gov/xml/lists/MemberData.xml"],
  ["U.S. Senate", "https://www.senate.gov/general/contact_information/senators_cfm.xml"],
  ["U.S. Census Bureau, 119th Congress to 2020 ZCTA relationships", "https://www2.census.gov/geo/docs/maps-data/data/rel2020/cd-sld/tab20_cd11920_zcta520_natl.txt"],
];
const data = await Promise.all(feeds.map(async ([name, url]) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return { source: { name, url, lastModified: res.headers.get("last-modified") }, text: await res.text() };
}));

const parser = Bun.spawn(["python3", `${import.meta.dir}/lib/congress-rosters.py`], {
  stdin: new Blob([JSON.stringify([data[0].text, data[1].text])]), stdout: "pipe", stderr: "inherit",
});
const [membersText, code] = await Promise.all([new Response(parser.stdout).text(), parser.exited]);
if (code !== 0) throw new Error("Could not parse congressional rosters");
const members: { house: FederalMember[]; senate: FederalMember[] } = JSON.parse(membersText);

const stateByFips = new Map<string, string>(STATE_ROWS.map(([abbr, , fips]) => [fips, abbr]));
for (const [fips, state] of Object.entries({ "11": "DC", "60": "AS", "66": "GU", "69": "MP", "72": "PR", "78": "VI" })) stateByFips.set(fips, state);
const [header, ...rows] = data[2].text.trim().split(/\r?\n/);
const columns = header.split("|");
const cdCol = columns.indexOf("GEOID_CD119_20"), zipCol = columns.indexOf("GEOID_ZCTA5_20");
if (cdCol < 0 || zipCol < 0) throw new Error("Missing Census relationship columns");
const byZip = new Map<string, Set<string>>();
for (const row of rows) {
  const cols = row.split("|"), zip = cols[zipCol], cd = cols[cdCol];
  if (!zip || !cd || cd.endsWith("ZZ")) continue; // Unassigned areas are not districts.
  const state = stateByFips.get(cd.slice(0, 2));
  if (!state || !/^\d{4}$/.test(cd) || !/^\d{5}$/.test(zip)) throw new Error(`Invalid Census relationship: ${cd}/${zip}`);
  const district = cd.endsWith("98") ? "00" : cd.slice(2); // Census 98 = nonvoting delegate at large.
  if (!byZip.has(zip)) byZip.set(zip, new Set());
  byZip.get(zip)!.add(`${state}-${district}`);
}
if (!byZip.size) throw new Error("Empty Census relationship file");
const zipToCd = Object.fromEntries(Array.from(byZip, ([zip, cds]) => [zip, [...cds].sort()]));
const counts = { house: members.house.length, senate: members.senate.length,
  energyAndCommerce: members.house.filter(m => m.energyAndCommerce).length, zips: byZip.size };
const manifest = { generatedAt: new Date().toISOString(), congress: 119, sources: data.map(d => d.source), counts };
const dir = "civic-data/congress";
await mkdir(dir, { recursive: true });
for (const [name, value] of [["members", members], ["zip-to-cd", zipToCd], ["manifest", manifest]]) {
  await Bun.write(`${dir}/${name}.json`, JSON.stringify(value) + "\n");
}
console.log(counts);
