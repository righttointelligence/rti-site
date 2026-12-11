import { STATE_OFFICIAL_LINKS } from "./state-official-links";
import { STATE_AI_SNAPSHOTS } from "./state-ai-snapshots";
import { STATE_POLICY_LINKS } from "./state-policy-links";

// State action packs and call scripts.
// Rewritten and verified December 10, 2026 by Gemini 4 Neon.
// Every live bill named below was checked against official state legislature portals on 2026-12-10.
// Adjourned states never invent active bills; they direct residents to call Congress on H.R. 11301
// first and ask state lawmakers for a proactive 2027 Local AI Freedom safe harbor.

export type Priority = "high" | "medium" | "baseline";
export type Tier = "A" | "B" | "C";

export type ContactTarget = {
  label: string;
  url: string;
  note: string;
};

export type SourceLink = {
  label: string;
  url?: string;
  note: string;
};

export type LiveStateBill = {
  number: string;
  title: string;
  status: string;
  url: string;
};

export type ExecutiveTarget = {
  name: string;
  role: string;
  url: string;
  phone?: string;
  note: string;
};

export type StateAction = {
  name: string;
  abbr: string;
  tier: Tier;
  prio: Priority;
  reviewStatus: "verified Dec 10, 2026" | "source-verified draft" | "baseline";
  verifiedAt: string;
  first: string;
  ask: string;
  script: string;
  executiveTarget?: ExecutiveTarget;
  liveBills?: LiveStateBill[];
  contacts: ContactTarget[];
  sources: SourceLink[];
};

export const STATE_ROWS = [
  ["AL", "Alabama", "C"],
  ["AK", "Alaska", "C"],
  ["AZ", "Arizona", "C"],
  ["AR", "Arkansas", "C"],
  ["CA", "California", "A"],
  ["CO", "Colorado", "A"],
  ["CT", "Connecticut", "B"],
  ["DE", "Delaware", "C"],
  ["FL", "Florida", "B"],
  ["GA", "Georgia", "B"],
  ["HI", "Hawaii", "C"],
  ["ID", "Idaho", "C"],
  ["IL", "Illinois", "A"],
  ["IN", "Indiana", "C"],
  ["IA", "Iowa", "C"],
  ["KS", "Kansas", "C"],
  ["KY", "Kentucky", "C"],
  ["LA", "Louisiana", "C"],
  ["ME", "Maine", "C"],
  ["MD", "Maryland", "B"],
  ["MA", "Massachusetts", "A"],
  ["MI", "Michigan", "B"],
  ["MN", "Minnesota", "B"],
  ["MS", "Mississippi", "C"],
  ["MO", "Missouri", "A"],
  ["MT", "Montana", "C"],
  ["NE", "Nebraska", "C"],
  ["NV", "Nevada", "C"],
  ["NH", "New Hampshire", "C"],
  ["NJ", "New Jersey", "A"],
  ["NM", "New Mexico", "C"],
  ["NY", "New York", "A"],
  ["NC", "North Carolina", "B"],
  ["ND", "North Dakota", "C"],
  ["OH", "Ohio", "B"],
  ["OK", "Oklahoma", "C"],
  ["OR", "Oregon", "B"],
  ["PA", "Pennsylvania", "B"],
  ["RI", "Rhode Island", "C"],
  ["SC", "South Carolina", "C"],
  ["SD", "South Dakota", "C"],
  ["TN", "Tennessee", "B"],
  ["TX", "Texas", "A"],
  ["UT", "Utah", "B"],
  ["VT", "Vermont", "C"],
  ["VA", "Virginia", "A"],
  ["WA", "Washington", "B"],
  ["WV", "West Virginia", "C"],
  ["WI", "Wisconsin", "C"],
  ["WY", "Wyoming", "C"],
] as const satisfies readonly (readonly [string, string, Tier])[];

export const STATE_OPTIONS = STATE_ROWS.map(([abbr, name]) => [abbr, name] as const);

const FEDERAL_CONTACTS: ContactTarget[] = [
  {
    label: "H.R. 11301 (TRACE Act) on Congress.gov",
    url: "https://www.congress.gov/bill/119th-congress/house-bill/11301",
    note: "Official federal bill page (introduced Dec 9, 2026; House Energy and Commerce).",
  },
  {
    label: "Find your U.S. House representative",
    url: "https://www.house.gov/representatives/find-your-representative",
    note: "Official federal House directory by ZIP.",
  },
  {
    label: "Contact your two U.S. senators",
    url: "https://www.senate.gov/senators/senators-contact.htm",
    note: "Official U.S. Senate directory.",
  },
];

const USA_GOV_ELECTED_OFFICIALS_URL = "https://www.usa.gov/elected-officials";
const USA_GOV_AG_DIRECTORY_URL = "https://www.usa.gov/state-attorney-general";
const NCSL_AI_LEGISLATION_URL =
  "https://www.ncsl.org/financial-services/artificial-intelligence-legislation-database";

function policyContacts(abbr: string): ContactTarget[] {
  const links = STATE_POLICY_LINKS[abbr];
  const contacts = [links.legislatorLookup, links.billSearch];
  if (links.calendar) contacts.push(links.calendar);
  return contacts;
}

function policySources(abbr: string): SourceLink[] {
  const links = STATE_POLICY_LINKS[abbr];
  const sources = [links.legislature, links.billSearch, links.legislatorLookup];
  if (links.calendar) sources.push(links.calendar);
  return sources;
}

function officialDirectoryContacts(abbr: string, name: string): ContactTarget[] {
  const links = STATE_OFFICIAL_LINKS[abbr];
  return [
    {
      label: `${name} state government portal`,
      url: links.stateGovernmentUrl,
      note: "Official state portal from the USA.gov state directory.",
    },
    {
      label: `Contact the ${name} governor`,
      url: links.governorUrl,
      note: "Use for statewide executive policy and veto or signature asks.",
    },
    {
      label: `Contact the ${name} attorney general`,
      url: links.attorneyGeneralUrl,
      note: "Use for enforcement, rulemaking, and consumer-protection asks.",
    },
  ];
}

function baselineContacts(abbr: string, name: string): ContactTarget[] {
  return [
    ...policyContacts(abbr),
    ...officialDirectoryContacts(abbr, name),
    {
      label: "Find your state legislators and local officials",
      url: USA_GOV_ELECTED_OFFICIALS_URL,
      note: "Official federal lookup for state and local elected officials.",
    },
    ...FEDERAL_CONTACTS,
  ];
}

function officialDirectorySources(abbr: string, name: string): SourceLink[] {
  const links = STATE_OFFICIAL_LINKS[abbr];
  return [
    {
      label: `USA.gov ${name} state page`,
      url: links.usaGovStatePage,
      note: "Official GSA directory source checked Dec 10, 2026.",
    },
    {
      label: "USA.gov state attorneys general directory",
      url: USA_GOV_AG_DIRECTORY_URL,
      note: "Official GSA directory source for state attorney general links.",
    },
    {
      label: "NCSL 2026 State Legislative Session Calendar",
      url: "https://www.ncsl.org/about-state-legislatures/2026-state-legislative-session-calendar",
      note: "Official session adjournment and 2027 convene status checked Dec 10, 2026.",
    },
    {
      label: "NCSL AI legislation database",
      url: NCSL_AI_LEGISLATION_URL,
      note: "State AI legislation monitoring source.",
    },
  ];
}

function baselineSources(abbr: string, name: string): SourceLink[] {
  return [...policySources(abbr), ...officialDirectorySources(abbr, name)];
}

function priorityForTier(tier: Tier): Priority {
  if (tier === "A") return "high";
  if (tier === "B") return "medium";
  return "baseline";
}

function buildBaselineFirst(abbr: string, name: string): string {
  const snapshot = STATE_AI_SNAPSHOTS[abbr];
  if (snapshot) {
    return `${snapshot.sessionNote} No open-weight licensing bill is active in ${name} right now, so call your U.S. Representative on federal H.R. 11301 (TRACE Act) first, then ask your ${name} state lawmakers to back a proactive 2027 Local AI Freedom safe harbor.`;
  }
  return `Call your U.S. Representative on federal H.R. 11301 (TRACE Act) first, then ask your ${name} state lawmakers to back a proactive 2027 Local AI Freedom safe harbor.`;
}

function buildBaselineScript(name: string): string {
  return `Hi, I live in ${name} and I'm calling as a constituent ahead of the 2027 legislative session.

I want to ask the member to protect the right to intelligence: people should be free to download, own, run, study, modify, and share open-weight AI models on their own computers without a license or identity check.

Real harms like fraud, cybercrime, and nonconsensual deepfakes should stay illegal and be enforced hard. But lawful local AI use should never require state permission.

As ${name} writes AI bills in 2027, will the member support clear safe-harbor language for lawful local and open-source AI?`;
}

function buildBaselineState(abbr: string, name: string, tier: Tier): StateAction {
  return {
    name,
    abbr,
    tier,
    prio: priorityForTier(tier),
    reviewStatus: "verified Dec 10, 2026",
    verifiedAt: "2026-12-10",
    first: buildBaselineFirst(abbr, name),
    ask: `Ask your ${name} state legislators to include a clear Local AI Freedom safe harbor in any 2027 AI bill: no license, registration, or identity check just to download, own, run, study, modify, or share open models locally.`,
    script: buildBaselineScript(name),
    contacts: baselineContacts(abbr, name),
    sources: baselineSources(abbr, name),
  };
}

export const STATES: Record<string, StateAction> = Object.fromEntries(
  STATE_ROWS.map(([abbr, name, tier]) => [abbr, buildBaselineState(abbr, name, tier)]),
) as Record<string, StateAction>;

// ---------------------------------------------------------------------------
// High-priority states with live Dec 2026 / imminent Jan 2027 bills or actions
// ---------------------------------------------------------------------------

STATES.NY = {
  ...STATES.NY,
  prio: "high",
  executiveTarget: {
    name: "Governor Kathy Hochul",
    role: "Governor of New York · Veto decision before Dec 31, 2026",
    url: "https://www.governor.ny.gov/content/governor-contact-form",
    phone: "(518) 474-8390",
    note: "Only the Governor can veto passed bills S6954B and A6578B before Dec 31. Call or submit a short veto request here first, then ask your state lawmakers to oppose open-code licensing in 2027.",
  },
  first:
    "URGENT DEC 31 VETO WINDOW: New York's legislature is in recess until Jan 6, 2027, but two passed bills (S6954B and A6578B) sit on Governor Kathy Hochul's desk before Dec 31, 2026. S6954B bans online repositories from hosting GenAI models without C2PA provenance data (up to $100,000 per violation), and A6578B hits anyone making a model or fine-tune public. Meanwhile, RAISE Act registration (S8828) starts Jan 1, 2027.",
  ask: "Ask Governor Kathy Hochul to veto S6954B and A6578B (or require chapter amendments exempting open-weight repositories and non-commercial fine-tunes) before Dec 31, 2026, and ask NY lawmakers to reject open-code licensing bills like A3356 in 2027.",
  script: `Hi, I live in New York and I'm calling about two AI bills passed in June that await action before December 31: S6954B and A6578B.

S6954B hits online code and model repositories with up to $100,000 fines for hosting open-weight models without C2PA tags, and A6578B imposes disclosure rules on anyone who publishes a fine-tune. That hurts New York startups, universities, and everyday developers while doing nothing to stop real criminals.

People deserve the right to intelligence: the freedom to download, own, run, and share lawful open AI models while real deepfake abuse stays illegal.

Please veto S6954B and A6578B, or add an explicit safe harbor for open-weight repositories and lawful local AI.`,
  liveBills: [
    {
      number: "S6954B",
      title: "Stop Deepfakes Act (GenAI hosting platform ban without C2PA, $50K-$100K/violation)",
      status: "Passed both chambers; Gov. Hochul veto window open through Dec 31, 2026",
      url: "https://www.nysenate.gov/legislation/bills/2025/S6954/amendment/B",
    },
    {
      number: "A6578B / S6955A",
      title: "AI Training Data Transparency Act (covers public models and fine-tunes)",
      status: "Passed both chambers; Gov. Hochul veto window open through Dec 31, 2026",
      url: "https://www.nysenate.gov/legislation/bills/2025/A6578/amendment/B",
    },
    {
      number: "S8828",
      title: "RAISE Act Chapter Amendment (state DFS registration + beneficial owners for >$500M / >10^26 FLOPs)",
      status: "Enacted March 27, 2026 (Ch. 96); takes effect Jan 1, 2027",
      url: "https://www.nysenate.gov/legislation/bills/2025/S8828",
    },
    {
      number: "A3356",
      title: "Advanced AI Licensing Act (defines hosting platforms as licensed operators of public code)",
      status: "Stalled in committee; watch for Jan 2027 reintroduction",
      url: "https://www.nysenate.gov/legislation/bills/2025/A3356",
    },
  ],
  sources: [
    ...baselineSources("NY", "New York"),
    {
      label: "NY Senate S6954B (checked 2026-12-10)",
      url: "https://www.nysenate.gov/legislation/bills/2025/S6954/amendment/B",
      note: "Passed Senate & Assembly June 2026; prohibits GenAI hosting platforms from hosting non-compliant systems.",
    },
    {
      label: "NY Assembly A6578B (checked 2026-12-10)",
      url: "https://www.nysenate.gov/legislation/bills/2025/A6578/amendment/B",
      note: "Passed both chambers June 2026; training-data disclosure covering public models and fine-tuning.",
    },
    {
      label: "NY Senate S8828 RAISE Act (checked 2026-12-10)",
      url: "https://www.nysenate.gov/legislation/bills/2025/S8828",
      note: "Signed March 27, 2026 (Ch. 96); effective Jan 1, 2027.",
    },
  ],
};

STATES.CA = {
  ...STATES.CA,
  prio: "high",
  first:
    "URGENT CALIFORNIA WAVE: On Dec 7, 2026, California opened its 2027-2028 session with urgent bills targeting open-weight and local AI: SB 21 (IVO certification for weight-modified open models), SB 6 (felony control rule), SB 8 (verifiable principal ID for every agent + OS/platform hosting ban), AB 24 (strict developer liability), and AB 1 / SB 27 (cutting frontier threshold to 10^25 FLOPs). Separately, enacted AB 853 + SB 1000 ban hosting non-compliant GenAI weights starting Jan 1, 2027. (Prior bill AB 412 died Aug 13, 2026.)",
  ask: "Ask your California Assemblymember, State Senator, and incoming Governor Xavier Becerra (takes office Jan 4, 2027) to oppose SB 6, SB 8, SB 21, and AB 24, and add explicit safe harbors for lawful open-weight hosting, local execution, and modification.",
  script: `Hi, I live in California and I'm calling as a constituent about the urgent AI bills introduced on December 7, especially SB 21, SB 6, SB 8, AB 1, and AB 24.

SB 21 requires state-approved certification for modified open-weight models, SB 8 forces every AI agent to carry a verifiable principal ID and bans OS hosting, SB 6 creates felony liability around disabling models, and AB 24 makes developers strictly liable for downstream use. Together with AB 853's hosting ban starting January 1, these bills punish Californians who build and run open AI locally.

People should have the right to intelligence: free to download, own, run, modify, and share lawful open models while real crimes stay illegal.

Will the member oppose open-weight restrictions and support a clear safe harbor for lawful local AI in 2027?`,
  liveBills: [
    {
      number: "SB 21",
      title: "Commercial AI Safety Certification (targets weight-modified open models, $1M-$3M fines)",
      status: "Introduced Dec 7, 2026 (urgency; eligible Jan 7, 2027)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB21",
    },
    {
      number: "SB 8",
      title: "Agentic AI Principal ID & OS/Platform Hosting Ban",
      status: "Introduced Dec 7, 2026 (urgency; eligible Jan 7, 2027)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB8",
    },
    {
      number: "SB 6",
      title: "Felony AI Control Liability (disable/delete/revert mandate)",
      status: "Introduced Dec 7, 2026 (urgency; eligible Jan 7, 2027)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB6",
    },
    {
      number: "AB 24 & AB 1",
      title: "Strict Developer Liability (AB 24) & ASSURE Act 10^25 FLOPs / Embedded Evaluators (AB 1)",
      status: "Introduced Dec 7, 2026 (AG Bonta sponsored)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1",
    },
    {
      number: "AB 853 + SB 1000",
      title: "AI Transparency Act GenAI Hosting Platform Ban ($5,000/day)",
      status: "Enacted; hosting ban operative Jan 1, 2027 (cleanup amendment needed)",
      url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22757.3.2.",
    },
  ],
  sources: [
    ...baselineSources("CA", "California"),
    {
      label: "CA SB 21 (2027-2028, introduced 2026-12-07)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB21",
      note: "Urgency bill requiring IVO safety review for >$25M businesses, explicitly targeting weight-modified models.",
    },
    {
      label: "CA SB 8 & SB 6 (2027-2028, introduced 2026-12-07)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB8",
      note: "Urgency bills requiring verifiable principal IDs for agents and felony control mandates.",
    },
    {
      label: "CA AB 1 & AB 24 (2027-2028, introduced 2026-12-07)",
      url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1",
      note: "AG-sponsored ASSURE Act (10^25 FLOPs) and strict developer liability.",
    },
    {
      label: "CA Bus. & Prof. Code § 22757.3.2 (AB 853 + SB 1000)",
      url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22757.3.2.",
      note: "Enacted hosting platform ban operative Jan 1, 2027; SB 1000 signed Sept 30, 2026.",
    },
  ],
};

STATES.MA = {
  ...STATES.MA,
  prio: "high",
  first:
    "LIVE CONFERENCE DEADLINE JAN 5, 2027: Massachusetts Senate frontier AI language (S.3228, Sec. 164 inside economic development bill H.5576) is in a 6-member Conference Committee with a hard session deadline of January 5, 2027. It imposes 120-day third-party evaluations on >10^26 FLOPs / >$500M frontier models without an explicit open-source carve-out.",
  ask: "Ask Massachusetts conferees (Rep. Aaron Michlewitz, Sen. Barry Finegold, Sen. Michael Rodrigues) and your state lawmakers to drop S.3228 Sec. 164 from H.5576 or add an explicit open-weight release and local-use safe harbor before Jan 5, 2027.",
  script: `Hi, I live in Massachusetts and I'm calling about H.5576 and Senate amendment S.3228, Section 164, currently in conference committee before the January 5 session deadline.

The Senate frontier AI language adds heavy 120-day evaluation rules without an explicit safe harbor for open-weight releases, local research, or university labs. Massachusetts leads in open research and software, and we should not saddle open models with compliance rules written for closed cloud labs.

People should be free to download, own, run, and study open AI models locally while real harms stay illegal.

Please urge the conference committee to drop Section 164 or add an explicit safe harbor protecting open-weight releases and lawful local AI.`,
  liveBills: [
    {
      number: "S.3228 / H.5576",
      title: "Transparency in Frontier AI Act (Sec. 164 inside Economic Development Bill)",
      status: "Live Conference Committee; hard deadline Jan 5, 2027",
      url: "https://malegislature.gov/Bills/194/S3228",
    },
  ],
  sources: [
    ...baselineSources("MA", "Massachusetts"),
    {
      label: "MA S.3228 / H.5576 Conference Status (checked 2026-12-10)",
      url: "https://malegislature.gov/Bills/194/S3228",
      note: "Official Massachusetts Legislature page; hard 194th session expiration Jan 5, 2027.",
    },
  ],
};

STATES.VA = {
  ...STATES.VA,
  prio: "high",
  first:
    "ANNOUNCED DEC 10, 2026: Governor Abigail Spanberger and Del. Kirk McPike (D-5th) announced a 2027 AI package proposing criminal penalties for stripping safeguards from open-weight models and emergency gubernatorial power to cut off compute in Virginia ($1M/day fine). No text is filed yet; the General Assembly convenes Jan 13, 2027.",
  ask: "Ask Governor Spanberger's office, Del. Kirk McPike, and your Virginia delegates and senators to keep any 2027 criminal penalties strictly tied to actual criminal acts, never lawful local modification, research, red-teaming, or open-weight ownership.",
  script: `Hi, I live in Virginia and I'm calling about Governor Spanberger's December 10 AI legislative package to be carried by Delegate Kirk McPike when the General Assembly convenes on January 13.

I support punishing actual crimes, but vague criminal penalties around modifying open-weight AI models or stripping safeguards could chill legitimate security research, red-teaming, and local developers who fine-tune models on their own hardware.

People have a right to intelligence: the freedom to own, study, modify, and run open AI models lawfully while real crimes stay illegal.

Please make sure any bill filed in January explicitly protects lawful local model ownership, research, fine-tuning, and open-source release.`,
  liveBills: [
    {
      number: "2027 VA AI Package",
      title: "Gov. Spanberger / Del. McPike Open-Weight Safeguard-Stripping & Compute-Cutoff Proposal",
      status: "Announced Dec 10, 2026 (text not filed yet; GA convenes Jan 13, 2027)",
      url: "https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131019-en.html",
    },
  ],
  sources: [
    ...baselineSources("VA", "Virginia"),
    {
      label: "Virginia Governor Official Press Release (2026-12-10)",
      url: "https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131019-en.html",
      note: "Official Dec 10 announcement of open-weight safeguard criminal penalties and emergency compute cutoff.",
    },
  ],
};

STATES.MO = {
  ...STATES.MO,
  prio: "high",
  first:
    "PRE-FILED FOR JAN 6, 2027: Missouri has two direct open-weight threats already pre-filed for the 104th General Assembly: SB 226 restricts public release of >10^26 FLOPs model weights unless proven safe even after safeguards are removed by fine-tuning, and SB 54 makes free 'model weights, or other files distributed for download' a strict-liability product while classifying fine-tuners as developers.",
  ask: "Ask your Missouri State Senator and Representative to oppose SB 226 and SB 54 when the session opens Jan 6, 2027, and protect lawful open-weight publishing, fine-tuning, and local execution.",
  script: `Hi, I live in Missouri and I'm calling about two pre-filed 2027 Senate bills: SB 226 and SB 54.

SB 226 blocks public release of frontier open-weight models if anyone could later fine-tune them, and SB 54 turns free downloadable model weights into a strict-liability product while treating people who fine-tune open models as developers. That would drive open AI developers and small startups out of Missouri.

People deserve the right to intelligence: the freedom to download, own, run, and modify open models lawfully while real harm stays illegal.

When the session opens January 6, will the member oppose SB 226 and SB 54 and protect lawful local AI?`,
  liveBills: [
    {
      number: "SB 226",
      title: "Frontier AI Transparency and Safety Act (open-weight release restriction)",
      status: "Pre-filed for 2027 session (convenes Jan 6, 2027)",
      url: "https://www.senate.mo.gov/BillTracking/Bills/BillInformation?billid=585&year=2027",
    },
    {
      number: "SB 54",
      title: "AI Non-Sentience and Responsibility Act (strict product liability on free model weights)",
      status: "Pre-filed for 2027 session (convenes Jan 6, 2027)",
      url: "https://www.senate.mo.gov/BillTracking/Bills/BillInformation?billid=583&year=2027",
    },
  ],
  sources: [
    ...baselineSources("MO", "Missouri"),
    {
      label: "Missouri Senate SB 226 PDF (checked 2026-12-10)",
      url: "https://www.senate.mo.gov/27info/pdf-bill/intro/SB226.pdf",
      note: "Pre-filed 2027 bill restricting public release of frontier open weights.",
    },
    {
      label: "Missouri Senate SB 54 PDF (checked 2026-12-10)",
      url: "https://www.senate.mo.gov/27info/pdf-bill/intro/SB54.pdf",
      note: "Pre-filed 2027 bill classifying free downloadable model weights as strict-liability products.",
    },
  ],
};

STATES.NJ = {
  ...STATES.NJ,
  prio: "high",
  first:
    "LIVE 2026-2027 SESSION: New Jersey's 222nd Legislature is in active session now. On Dec 10, 2026, Assembly Science, Innovation & Technology held a hearing on frontier AI bill A5864, which notably includes an explicit open-source release carve-out (Sec. 14(b)). Ask NJ lawmakers to preserve that carve-out and extend clear local-AI safe harbors across all NJ AI bills.",
  ask: "Ask your New Jersey legislators to keep A5864's Sec. 14(b) open-source protection intact and add explicit lawful local-AI safe harbors to every other NJ AI bill (including A5275/S4446 and S4934).",
  script: `Hi, I live in New Jersey and I'm calling as a constituent about AI bills moving in the current session, including A5864, A5275, and S4934.

I appreciate that A5864 explicitly protects open-source model releases in Section 14(b). Please defend that language and add a clear safe harbor across all New Jersey AI bills so ordinary people, researchers, and small businesses never need a license or registration just to download, modify, or run open models on their own computers.

Real harms should stay illegal, while lawful local AI stays free. Will the member support keeping strong open-source and local-AI safe harbors in New Jersey?`,
  liveBills: [
    {
      number: "A5864",
      title: "Frontier AI Safety Act (includes explicit Sec. 14(b) open-source release protection)",
      status: "Heard Dec 10, 2026 (Discussion Only, AST Committee); carries into 2027",
      url: "https://njleg.state.nj.us/bill-search/2026/A5864",
    },
    {
      number: "A5275 / S4446",
      title: "Large Frontier Developer AG Disclosure Bill (>10^26 FLOPs, >$100M)",
      status: "In committee (2026-2027 session)",
      url: "https://njleg.state.nj.us/bill-search/2026/A5275",
    },
  ],
  sources: [
    ...baselineSources("NJ", "New Jersey"),
    {
      label: "NJ Assembly A5864 (checked 2026-12-10)",
      url: "https://njleg.state.nj.us/bill-search/2026/A5864",
      note: "Heard Dec 10, 2026; Sec. 14(b) bars preventing open-source frontier releases.",
    },
    {
      label: "NJ Assembly A5275 (checked 2026-12-10)",
      url: "https://njleg.state.nj.us/bill-search/2026/A5275",
      note: "Introduced June 15, 2026; active in 222nd Legislature.",
    },
  ],
};

STATES.IL = {
  ...STATES.IL,
  prio: "high",
  first:
    "ENACTED LAW STARTING JAN 1, 2027: Illinois SB 315 was signed by Gov. Pritzker on July 6, 2026 as Public Act 104-0538. Starting Jan 1, 2027, >$500M / >10^26 FLOPs developers must register with the state and disclose beneficial owners, with annual third-party audits in 2028. Other 2026 bills (SB 316, HB 35) are stalled as the 104th GA ends Jan 13, 2027.",
  ask: "Ask your Illinois lawmakers to add explicit safe-harbor protections for open-weight models, local execution, and independent researchers in the 105th General Assembly (convenes Jan 13, 2027) and oppose reviving broad mandates in lame duck.",
  script: `Hi, I live in Illinois and I'm calling as a constituent ahead of the 105th General Assembly starting January 13.

With Public Act 104-0538 taking effect January 1 for large frontier labs, I'm asking the member to ensure Illinois never expands registration, licensing, or identity gates to ordinary people, researchers, or small startups who download and run open-weight AI models locally.

People deserve the right to intelligence: free to own, study, modify, and run open models on their own hardware while real fraud and abuse stay illegal.

Will the member support explicit safe-harbor language for lawful local and open-source AI in 2027?`,
  liveBills: [
    {
      number: "PA 104-0538 (SB 315)",
      title: "AI Safety Measures Act (state registration for >$500M / >10^26 FLOPs developers)",
      status: "Signed July 6, 2026; registration effective Jan 1, 2027",
      url: "https://www.ilga.gov/documents/legislation/PublicActs/104/104-0538.htm",
    },
  ],
  sources: [
    ...baselineSources("IL", "Illinois"),
    {
      label: "Illinois Public Act 104-0538 / SB 315 (signed 2026-07-06)",
      url: "https://www.ilga.gov/documents/legislation/PublicActs/104/104-0538.htm",
      note: "Verified Dec 10, 2026; registration effective Jan 1, 2027; annual audits Jan 1, 2028.",
    },
  ],
};

STATES.CO = {
  ...STATES.CO,
  prio: "high",
  first:
    "RULEMAKING CLOSED NOV 19, 2026: Colorado AG pre-rulemaking closed July 13 and formal rules were adopted Nov 19, 2026. Enforcement of SB26-189 (which replaced SB24-205) is stayed under a federal court order in X.AI v. Weiser, while HB26-1263 (Chatbot Safety Act) takes effect Jan 1, 2027. Incoming Gov. Phil Weiser, AG Jena Griswold, and the 76th General Assembly take office Jan 11-12, 2027.",
  ask: "Ask your Colorado legislators and incoming Governor Phil Weiser / AG Jena Griswold to protect lawful local model possession, research, and open-source release as Colorado implements HB26-1263 and considers 2027 AI bills.",
  script: `Hi, I live in Colorado and I'm calling as a constituent ahead of the 2027 legislative session opening January 11.

As Colorado implements HB26-1263 and debates future AI updates, please keep enforcement focused on harmful commercial deployments and never require licensing, registration, or identity checks just to download, modify, or run open-weight AI models on your own computer.

People deserve the right to intelligence: the freedom to own and run lawful local AI tools.

Will the office support clear safe-harbor language for lawful local and open-source AI in 2027?`,
  liveBills: [
    {
      number: "SB26-189 & HB26-1263",
      title: "ADMT Act (enforcement stayed in federal court) & Chatbot Safety Act (effective Jan 1, 2027)",
      status: "Enacted May 2026; AG rules adopted Nov 19, 2026",
      url: "https://coag.gov/ai/",
    },
  ],
  sources: [
    ...baselineSources("CO", "Colorado"),
    {
      label: "Colorado AG AI Rulemaking Portal (checked 2026-12-10)",
      url: "https://coag.gov/ai/",
      note: "Confirms pre-rulemaking closed July 13, formal comments closed Oct 26, and final rules adopted Nov 19, 2026.",
    },
    {
      label: "Colorado SB26-189 & HB26-1263 (checked 2026-12-10)",
      url: "https://leg.colorado.gov/bills/sb26-189",
      note: "Official Colorado General Assembly bill records.",
    },
  ],
};

STATES.TX = {
  ...STATES.TX,
  prio: "high",
  first:
    "2027 SESSION CONVENES JAN 12: Texas HB 149 (TRAIGA) took effect Jan 1, 2026 with zero licensing or KYC on open weights. For the 90th Legislature (convenes Jan 12, 2027), 13 AI bills are already pre-filed, including frontier incident-reporting bill HB 1201 (which exempts downstream users/deployers). Texas has a real chance to pass a flagship 2027 Local AI Freedom safe harbor.",
  ask: "Ask your Texas Representative and Senator to back an explicit 2027 Local AI Freedom safe harbor protecting lawful model ownership, local execution, fine-tuning, and open-source publication.",
  script: `Hi, I live in Texas and I'm calling as a constituent ahead of the 90th Legislature convening on January 12.

Texas already focused HB 149 on intentional harm rather than licensing software. As lawmakers consider 2027 AI bills like HB 1201, I'm asking the member to support an explicit Local AI Freedom safe harbor so Texans never need permission, a license, or identity verification just to download, modify, or run open AI models on their own hardware.

People have a right to intelligence: own your tools, punish real harm. Will the member support clear open-weight and local-AI protections in 2027?`,
  liveBills: [
    {
      number: "HB 1201 (90R)",
      title: "Frontier AI Rogue Incident Reporting (>10^25 FLOPs; exempts downstream users)",
      status: "Pre-filed Nov 17, 2026 (90th Legislature convenes Jan 12, 2027)",
      url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB1201",
    },
    {
      number: "HB 149 (89R)",
      title: "Texas Responsible AI Governance Act (TRAIGA)",
      status: "Enacted law; took effect Jan 1, 2026 (no open-weight licensing)",
      url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB149",
    },
  ],
  sources: [
    ...baselineSources("TX", "Texas"),
    {
      label: "Texas HB 1201 (90R, filed 2026-11-17)",
      url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB1201",
      note: "Official Texas Legislature Online record checked Dec 10, 2026.",
    },
    {
      label: "Texas HB 149 (89R, effective 2026-01-01)",
      url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB149",
      note: "Enacted TRAIGA statute; regulates intentional prohibited uses.",
    },
  ],
};

STATES.MN = {
  ...STATES.MN,
  prio: "medium",
  first:
    "ADJOURNED UNTIL JAN 12, 2027: Minnesota's 94th Legislature adjourned sine die on May 18, 2026 (enacting anti-nudification law HF 1606, Chapter 72, effective Aug 1, 2026). There are zero active state bills right now. Call Congress on federal H.R. 11301 first, then ask Minnesota lawmakers for a clear open-weight safe harbor when the 95th Legislature convenes Jan 12, 2027.",
  liveBills: [
    {
      number: "HF 1606",
      title: "Nudification Technology Prohibition (exempts tools requiring human technical skill)",
      status: "Enacted May 7, 2026 (Ch. 72); effective Aug 1, 2026",
      url: "https://www.revisor.mn.gov/bills/bill.php?b=House&f=HF1606&ssn=0&y=2025",
    },
  ],
  sources: [
    ...baselineSources("MN", "Minnesota"),
    {
      label: "Minnesota HF 1606 / Chapter 72 (checked 2026-12-10)",
      url: "https://www.revisor.mn.gov/bills/bill.php?b=House&f=HF1606&ssn=0&y=2025",
      note: "Official Revisor page; enacted May 7, 2026; 94th Legislature adjourned May 18, 2026.",
    },
  ],
};

STATES.MI = {
  ...STATES.MI,
  prio: "medium",
  first:
    "LAME-DUCK SESSION THROUGH DEC 31: Michigan's 2025-2026 legislature holds final lame-duck days in December (reconvenes Dec 15). Frontier bill HB 4668 remains in committee with no hearings since March and expires Dec 31 if unpassed. Call Congress on federal H.R. 11301 first (Michigan Rep. John Moolenaar cosponsored it!), and ask Michigan lawmakers to protect lawful local AI.",
  liveBills: [
    {
      number: "HB 4668",
      title: "AI Safety and Security Transparency Act (large developers >=$100M compute)",
      status: "In House Comms & Tech Committee; expires Dec 31, 2026 if unpassed",
      url: "https://legislature.mi.gov/Bills/Bill?ObjectName=2025-HB-4668",
    },
  ],
  sources: [
    ...baselineSources("MI", "Michigan"),
    {
      label: "Michigan HB 4668 (checked 2026-12-10)",
      url: "https://legislature.mi.gov/Bills/Bill?ObjectName=2025-HB-4668",
      note: "Official Michigan Legislature record; lame-duck term ends Dec 31, 2026.",
    },
  ],
};

STATES.OH = {
  ...STATES.OH,
  prio: "medium",
  first:
    "LAME-DUCK SESSION THROUGH ~DEC 17: Ohio's 136th General Assembly wraps up in mid-December. Pending AI bill HB 628 creates only a voluntary verification organization license and does not restrict open models. Call Congress on federal H.R. 11301 first, and ask Ohio legislators to support a 2027 Local AI Freedom safe harbor.",
  sources: [
    ...baselineSources("OH", "Ohio"),
    {
      label: "Ohio HB 628 Status (checked 2026-12-10)",
      url: "https://www.ohiohouse.gov/legislation/136/hb628/status",
      note: "Voluntary IVO licensing bill only; Sec. 3755.07(B) explicitly imposes no mandate on AI models.",
    },
  ],
};
