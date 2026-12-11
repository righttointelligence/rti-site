// Verified primary-source facts, quoted clauses, timeline, and call scripts
// for H.R. 11301 (TRACE Act) and related late-2026 federal proposals.
// Authored by Gemini 4 Neon. Facts verified December 10, 2026. Not legal advice.

export type QuotedClause = {
  section: string;
  heading: string;
  quote: string;
  plainMeaning: string;
};

export type TimelineStep = {
  date: string;
  title: string;
  detail: string;
  status: "done" | "now" | "upcoming";
};

export type KeyFederalTarget = {
  name: string;
  partyStateDistrict: string;
  role: string;
  whyItMatters: string;
  phone: string;
  office: string;
  contactUrl: string;
  priority: "committee-lead" | "subcommittee" | "related";
};

export type PrimarySource = {
  label: string;
  url: string;
  date: string;
  note: string;
};

export type UrgentBillItem = {
  id: string;
  jurisdiction: string;
  stateSlug?: string;
  billNumber: string;
  name: string;
  urgencyBadge: string;
  status: string;
  deadlineDate: string;
  level1OneLiner: string;
  whyItHurtsOpenModels: string;
  level2PlainMeaning: string[];
  level2WhatYouCanDo: string;
  ctaLabel: string;
  ctaHref: string;
  level3Clauses: Array<{ section: string; quote: string }>;
  level3Sources: Array<{ label: string; url: string; date: string }>;
};

export function billPath(bill: Pick<UrgentBillItem, "id">): string {
  return bill.id === "hr-11301-trace" ? "/trace-act" : `/bills/${bill.id}`;
}

export const URGENT_BILLS: UrgentBillItem[] = [
  {
    id: "hr-11301-trace",
    jurisdiction: "Federal (US House)",
    billNumber: "H.R. 11301",
    name: "TRACE Act",
    urgencyBadge: "FEDERAL · INTRODUCED DEC 9",
    status: "Introduced in US House; referred to Energy and Commerce Committee",
    deadlineDate: "Expires Jan 3, 2027 (likely reintroduced in 120th Congress)",
    level1OneLiner:
      "Requires sites like Hugging Face and GitHub to collect identity registration to download covered foreign-origin AI models and every community quant or fine-tune, plus government IDs to upload.",
    whyItHurtsOpenModels:
      "Stopping cybercriminals makes sense, but this bill punishes ordinary people who run AI locally while leaving cloud APIs untouched. Because it covers every community quantization and fine-tune and hits hosts with $50,000 fines per violation, sites have a strong incentive to simply delete open-weight repos instead of building an ID and two-year IP-logging system.",
    level2PlainMeaning: [
      "Covers models from China, Russia, Iran, and North Korea (Qwen, DeepSeek, GLM, Kimi, MiniMax) AND every fine-tune, merge, distillation, or GGUF quant made from them.",
      "Downloaders must give name, country, affiliation, verified email, and phone (not a gov ID). Uploaders must give a government ID (or org beneficial owners).",
      "Platforms face $50,000 fines per violation and get a 10-business-day safe harbor to delete flagged repos, making mass delisting of community quants the biggest risk. Cloud APIs are untouched.",
    ],
    level2WhatYouCanDo:
      "Call your US House Representative right now (especially if they sit on House Energy & Commerce) and call incoming Chair Rep. Frank Pallone (202-225-4671) and Ranking Member Rep. Brett Guthrie (202-225-3501).",
    ctaLabel: "Take action on H.R. 11301",
    ctaHref: "/trace-act",
    level3Clauses: [
      {
        section: "Sec. 2(a)(1) Downloader KYC",
        quote:
          "With regard to a downloader of a covered model, the name, country, affiliation, and verified email and phone number, and payment information (if applicable).",
      },
      {
        section: "Sec. 2(a)(2) Uploader ID",
        quote:
          "With regard to an uploader of a covered model: (A) for an individual, a government ID; and (B) for an organization ... formation ... EIN ... and verification of the identify [sic] of each beneficial owner.",
      },
      {
        section: "Sec. 2(f)(8) Derived From",
        quote:
          "The term 'derived from', with regard to a foundation model, means anything created by fine-tuning, distilling, merging, quantizing, or otherwise modifying the weights of a foundation model.",
      },
      {
        section: "Sec. 2(f)(13) & 2(d)(3)(C) Logs & Delisting",
        quote:
          "any record of the upload or download ... including the date, time, internet protocol address, and identity of the covered model ... within 10 business days ... requires registration for access to the model or removes the model from the platform.",
      },
    ],
    level3Sources: [
      {
        label: "Congress.gov H.R. 11301",
        url: "https://www.congress.gov/bill/119th-congress/house-bill/11301",
        date: "2026-12-09",
      },
      {
        label: "Sponsor Draft PDF (TRACE_Act_xml.pdf)",
        url: "https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf",
        date: "2026-12-07",
      },
    ],
  },
  {
    id: "ny-s6954b",
    jurisdiction: "New York",
    stateSlug: "new-york",
    billNumber: "S6954B & A6578B",
    name: "Stop Deepfakes Act & Training Data Transparency",
    urgencyBadge: "URGENT VETO WINDOW · DEC 31",
    status: "Passed both chambers; awaiting Gov. Kathy Hochul signature or veto",
    deadlineDate: "Gov. Kathy Hochul sign/veto deadline: Dec 31, 2026",
    level1OneLiner:
      "Passed both chambers: S6954B bans online repositories from hosting GenAI models without C2PA provenance data (up to $100,000/violation); A6578B mandates training-data disclosures on any public fine-tune.",
    whyItHurtsOpenModels:
      "What the bill says: S6954B passed both chambers and awaits a decision by December 31. It defines any online repository or website that makes a GenAI system available in New York as a hosting platform, with $50,000 to $100,000 penalties per violation if hosted models lack C2PA provenance disclosures. Companion bill A6578B requires training-data disclosures on any public model or fine-tune. The effect we expect: stopping nonconsensual deepfakes is a good goal, but open-weight files run on your own computer after download, so a hosting site cannot force watermarks onto them. Facing $100,000 fines, sites like Hugging Face or GitHub would likely block New York users or pull open models offline, while A6578B leaves no safe harbor for students, researchers, or hobbyists.",
    level2PlainMeaning: [
      "S6954B defines a GenAI hosting platform as any online repository or website making a GenAI system available to a New York resident, free or paid.",
      "S6954B sets $50,000 to $100,000 penalties per violation for hosting GenAI models without required C2PA provenance disclosures.",
      "A6578B applies to any developer who publishes a GenAI model or fine-tune publicly, with no small-developer or hobbyist safe harbor.",
    ],
    level2WhatYouCanDo:
      "New York residents, startups, and developers: contact Governor Kathy Hochul before December 31 and ask her to veto S6954B and A6578B or require chapter amendments exempting open-weight repositories.",
    ctaLabel: "Take action in New York",
    ctaHref: "/action/new-york?tab=state",
    level3Clauses: [
      {
        section: "S6954B Hosting Platform Definition",
        quote:
          "AN ONLINE REPOSITORY OR OTHER WEBSITE THAT MAKES A GENERATIVE ARTIFICIAL INTELLIGENCE SYSTEM AVAILABLE FOR USE BY A NEW YORK RESIDENT, REGARDLESS OF WHETHER THE TERMS OF SUCH USE INCLUDE COMPENSATION",
      },
      {
        section: "A6578 Substantial Modification Definition",
        quote:
          "'SUBSTANTIALLY MODIFIES' OR 'SUBSTANTIAL MODIFICATION' MEANS A NEW VERSION, NEW RELEASE, OR OTHER UPDATE TO A GENERATIVE ARTIFICIAL INTELLIGENCE MODEL OR SERVICE THAT MATERIALLY CHANGES ITS FUNCTIONALITY OR PERFORMANCE, INCLUDING THE RESULTS OF RETRAINING OR FINE TUNING.",
      },
    ],
    level3Sources: [
      {
        label: "NY Senate S6954B",
        url: "https://www.nysenate.gov/legislation/bills/2025/S6954/amendment/B",
        date: "2026-12-10",
      },
      {
        label: "NY Assembly A6578B",
        url: "https://www.nysenate.gov/legislation/bills/2025/A6578/amendment/B",
        date: "2026-12-10",
      },
    ],
  },
  {
    id: "ca-ab853-sb1000",
    jurisdiction: "California (Enacted)",
    stateSlug: "california",
    billNumber: "AB 853 + SB 1000",
    name: "California AI Transparency Act Hosting Ban",
    urgencyBadge: "TAKES EFFECT JAN 1, 2027",
    status: "Signed into law; hosting ban becomes operative Jan 1, 2027",
    deadlineDate: "Operative January 1, 2027 (22 days)",
    level1OneLiner:
      "Already signed into law: removes the 1M-user floor and bans GenAI hosting platforms from making non-compliant image, video, or audio model weights downloadable in California ($5,000/day).",
    whyItHurtsOpenModels:
      "Transparency labels on big cloud services are one thing, but California removed the 1-million-user threshold and extended the hosting ban directly to websites that distribute open source code or model weights for download. Because static open-weight image, audio, and video models cannot guarantee downstream watermarks once downloaded, open repositories face $5,000-a-day fines unless they geoblock California or drop open creative models. It also requires labs to report licensees to the Attorney General within 96 hours if disclosures are modified.",
    level2PlainMeaning: [
      "SB 1000 (signed Sept 30, 2026) deleted the 1,000,000 monthly user threshold, sweeping in small creators and open projects.",
      "AB 853 adds Cal. Bus. & Prof. Code § 22757.3.2, operative Jan 1, 2027, barring any website that makes model weights or source code available for download from hosting systems without required provenance disclosures.",
      "SB 1000 also requires providers who learn a licensee modified their model to remove disclosures to report that licensee to the California Attorney General within 96 hours.",
    ],
    level2WhatYouCanDo:
      "Ask California lawmakers and incoming Governor Xavier Becerra (takes office Jan 4, 2027) for an immediate 2027 cleanup safe harbor for open-weight repositories and non-commercial local tools.",
    ctaLabel: "Take action in California",
    ctaHref: "/action/california?tab=state",
    level3Clauses: [
      {
        section: "Cal. Bus. & Prof. Code § 22757.1(h)",
        quote:
          "'GenAI hosting platform' means an internet website or application that makes available for download the source code or model weights [of] a generative artificial intelligence system by a resident of the state, regardless of whether the terms of that use include compensation.",
      },
      {
        section: "Cal. Bus. & Prof. Code § 22757.3.2(a)-(b)",
        quote:
          "A GenAI system hosting platform shall not knowingly make available a GenAI system that does not place disclosures pursuant to Section 22757.3. This section shall become operative on January 1, 2027.",
      },
    ],
    level3Sources: [
      {
        label: "CA Code § 22757.3.2 (AB 853)",
        url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=22757.3.2.",
        date: "2026-12-10",
      },
      {
        label: "CA SB 1000 (Chapter 861, Sept 30, 2026)",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1000",
        date: "2026-09-30",
      },
    ],
  },
  {
    id: "ca-dec7-wave",
    jurisdiction: "California (2027-2028)",
    stateSlug: "california",
    billNumber: "SB 21, SB 6, SB 8, AB 1, AB 24",
    name: "California Dec 7 Urgent AI Bill Wave",
    urgencyBadge: "NEW DEC 7 · URGENCY BILLS",
    status: "Introduced Dec 7, 2026 for 2027-2028 session; urgency bills eligible Jan 7",
    deadlineDate: "Eligible for committee hearings Jan 7, 2027",
    level1OneLiner:
      "Five major new California bills introduced Dec 7 target weight-modified open models (SB 21), agent principal IDs & OS bans (SB 8), felony control mandates (SB 6), strict developer liability (AB 24), and 10^25 FLOPs embedded evaluators (AB 1).",
    whyItHurtsOpenModels:
      "Taken together, these five bills make building, modifying, or running open AI tools legally dangerous. SB 21 blocks mid-size and large companies from using any model whose weights were modified without expensive state-backed certification. SB 8 bans operating systems and platforms from hosting local AI agents without a verifiable principal ID attached. SB 6 creates a vague felony for developing a model potentially incapable of remote disable or revert, which conflicts directly with downloaded open weights. AB 24 makes open-source developers strictly liable for what third parties do with their models.",
    level2PlainMeaning: [
      "SB 21 bars >$25M businesses from commercially using any AI model without state-IVO safety certification that explicitly checks whether refusal behavior was changed via model weights ($1M-$3M fines).",
      "SB 8 forces every agentic AI to carry a unique verifiable identifier linked to its principal and bans OS providers and large platforms from hosting non-compliant agents.",
      "SB 6 makes it a felony to develop an AI model potentially incapable of human disable/delete/revert; AB 24 makes developers strictly liable for user/third-party model actions; AB 1 cuts frontier compute rules 10x to 10^25 FLOPs.",
    ],
    level2WhatYouCanDo:
      "Most are 2/3-vote urgency bills eligible Jan 7. California constituents calling their Assemblymember and State Senator right now can stop bad clauses before spring committee votes.",
    ctaLabel: "Take action in California",
    ctaHref: "/action/california?tab=state",
    level3Clauses: [
      {
        section: "SB 21 § 22759(e)(1)",
        quote:
          "Whether the model's refusal behavior has been removed, disabled, or weakened, including through changes to the model's weights.",
      },
      {
        section: "SB 8 § 22759.1(a)(6) & (c)",
        quote:
          "Presents a unique verifiable identifier linked to the agent's principal ... An operating system provider ... or a large online platform shall not host, provide access to, or sell or disseminate an agentic AI that does not comply.",
      },
      {
        section: "SB 6 Penal Code § 653.80",
        quote:
          "A person shall not develop an artificial intelligence model or system that the person knows or reasonably should know is potentially able to be or is potentially able to become incapable of human control. A violation of this section is a felony.",
      },
    ],
    level3Sources: [
      {
        label: "CA SB 21 Text",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB21",
        date: "2026-12-07",
      },
      {
        label: "CA SB 8 Text",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB8",
        date: "2026-12-07",
      },
      {
        label: "CA SB 6 Text",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280SB6",
        date: "2026-12-07",
      },
      {
        label: "CA AB 1 & AB 24 (AG Bonta Sponsored)",
        url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202720280AB1",
        date: "2026-12-07",
      },
    ],
  },
  {
    id: "federal-safe-ai",
    jurisdiction: "Federal (Draft)",
    billNumber: "SAFE AI Act",
    name: "Bipartisan Frontier AI Discussion Draft",
    urgencyBadge: "OPEN FOR FEEDBACK · 2027",
    status: "Unintroduced bipartisan discussion draft; open for public feedback",
    deadlineDate: "Unintroduced draft; feedback open before early 2027 filing",
    level1OneLiner:
      "108-page bipartisan draft (Reps. Jacobs, Maloy, Beyer) lets CAISI freeze irreversible open-weight releases and holds upstream labs strictly liable for third-party fine-tunes.",
    whyItHurtsOpenModels:
      "Even though this draft aims at the largest frontier labs, two clauses would chill open-weight releases across the board. Sec. 703 lets a federal office block any model release that cannot be recalled after publication, which describes every open-weight download. Sec. 801 and 802 leave the original lab strictly liable when an outside developer fine-tunes or modifies its weights, giving labs a massive legal reason to keep future models locked behind closed APIs.",
    level2PlainMeaning: [
      "Covers models at >= 10^26 FLOPs and developers spending >= $100M/year ($10M for modified/distilled derivatives). Presumes every fine-tune, quant, or merge of a frontier model is also a frontier model.",
      "Imposes a 30-to-60-day pre-release notice period and lets CAISI freeze an irreversible open-weight release after a findings letter (Sec. 703).",
      "Under Sec. 801-802, if a small community developer fine-tunes a frontier open model, the original upstream lab remains strictly and jointly liable, creating massive legal pressure against releasing weights.",
    ],
    level2WhatYouCanDo:
      "Because this is still an open discussion draft, polite builder feedback to Reps. Beyer (202-225-4376), Jacobs (202-225-2040), and Maloy (202-225-9730) can fix Sec. 4, 703, and 802 before introduction.",
    ctaLabel: "Take action on federal bills",
    ctaHref: "/trace-act",
    level3Clauses: [
      {
        section: "Sec. 703 Release of Model Weights Pending Remediation",
        quote:
          "Where CAISI has transmitted a findings letter under section 702 concerning a frontier model, the covered developer may not release the model weights of that model such that it could not thereafter prevent their further use until the Director has accepted a remediation plan.",
      },
      {
        section: "Sec. 801(b)(2) & Sec. 802(a)",
        quote:
          "Otherwise, the developer of the model that was modified is the developer of the resulting model ... shall be liable, regardless of the degree of care exercised, for all reasonably foreseeable injuries to a third party.",
      },
    ],
    level3Sources: [
      {
        label: "SAFE AI Act Discussion Draft PDF (108 pages)",
        url: "https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf",
        date: "2026-12-02",
      },
    ],
  },
  {
    id: "va-ma-mo-states",
    jurisdiction: "VA · MA · MO",
    billNumber: "VA Package · MA S.3228 · MO SB 226 & 54",
    name: "Three More High-Impact State Fronts",
    urgencyBadge: "DEC 10 - JAN 13 WINDOWS",
    status: "Active state deadlines across Massachusetts (Jan 5), Missouri (Jan 6), and Virginia (Jan 13)",
    deadlineDate: "MA Jan 5 · MO Jan 6 · VA Jan 13, 2027",
    level1OneLiner:
      "Virginia announced Dec 10 criminal penalties for stripping open-weight safeguards; Massachusetts has a Jan 5 conference deadline on S.3228; Missouri pre-filed direct open-weight release and product-liability bills (SB 226, SB 54).",
    whyItHurtsOpenModels:
      "Each of these three state proposals targets open weights directly. Missouri SB 54 treats free downloadable model weights as a strict-liability product, which would make releasing open models legally toxic for researchers and small teams. Missouri SB 226 restricts releasing frontier weights unless they stay locked even after someone fine-tunes them, which is mathematically impossible for open weights. Virginia's announced package proposes new criminal penalties tied to modifying open-weight safeguards, and Massachusetts S.3228 could impose 120-day third-party audit gates before release.",
    level2PlainMeaning: [
      "Virginia (Gov. Spanberger / Del. Kirk McPike, announced Dec 10): proposes criminal penalties for stripping open-weight safeguards plus emergency compute cutoffs ($1M/day fine). No text filed yet; convenes Jan 13.",
      "Massachusetts (S.3228 inside H.5576): 120-day third-party frontier evals in live 6-member Conference Committee with a hard Jan 5, 2027 deadline.",
      "Missouri (SB 226 & SB 54, pre-filed for Jan 6): SB 226 restricts releasing >10^26 FLOPs weights unless proven safe even after safeguards are fine-tuned out; SB 54 makes free downloadable weights a strict-liability product.",
    ],
    level2WhatYouCanDo:
      "Pick Virginia, Massachusetts, or Missouri on our action page to get the exact state bill script and call your lawmakers before January deadlines hit.",
    ctaLabel: "Take action in Virginia",
    ctaHref: "/action/virginia?tab=state",
    level3Clauses: [
      {
        section: "Virginia Gov. Release (Dec 10, 2026)",
        quote:
          "The Governor is also putting forward new criminal penalties for bad actors who strip open-weight AI models, which anyone can download, run, or modify, of safeguards to commit crimes.",
      },
      {
        section: "Missouri SB 54 § 1.2045.8",
        quote:
          "An AI system, in any form, including software, model weights, or other files distributed for download, shall be considered a product for purposes of a product liability claim ... regardless of whether such system is ... offered free of charge.",
      },
    ],
    level3Sources: [
      {
        label: "Virginia Governor Dec 10 Press Release",
        url: "https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131019-en.html",
        date: "2026-12-10",
      },
      {
        label: "Massachusetts S.3228",
        url: "https://malegislature.gov/Bills/194/S3228",
        date: "2026-12-10",
      },
      {
        label: "Missouri SB 226 & SB 54",
        url: "https://www.senate.mo.gov/27info/pdf-bill/intro/SB226.pdf",
        date: "2026-12-10",
      },
    ],
  },
];

export const URGENCY_BANNER = {
  items: [
    "NEW BILL: H.R. 11301 (TRACE Act) puts ID and registration checks on covered open AI models",
    "Read H.R. 11301 and take action →",
  ],
  ariaLabel:
    "New bill: H.R. 11301 (TRACE Act) puts ID and registration checks on covered open AI models. Read the bill and take action.",
};

export const TRACE_SUMMARY = {
  billNumber: "H.R. 11301",
  shortTitle: "TRACE Act",
  congress: "119th Congress (2025-2026)",
  introducedDate: "December 9, 2026",
  committee: "House Committee on Energy and Commerce",
  sponsors: "Rep. Josh Gottheimer (D-NJ-5) and Rep. John Moolenaar (R-MI-2)",
  statusLabel: "Introduced (no hearings scheduled; expires Jan 3, 2027 unless passed, likely reintroduced in 120th Congress)",
  provenanceNote:
    "Bill status and referral come from Congress.gov (Dec 10, 2026). As of Dec 10, 2026, the Government Publishing Office had not posted the printed text on Congress.gov yet. All clause quotes below come from the 11-page Legislative Counsel XML draft (dated Dec 7, 2026) posted on Rep. Gottheimer's official house.gov press release.",
  bluf: [
    "H.R. 11301 is a federal bill, not a law yet. It does not ban owning or running local models already on your drive.",
    "It forces any online service hosting covered models for US users to collect identity data before anyone uploads or downloads weights or files.",
    "It targets models from China, Russia, Iran, and North Korea (like Qwen, DeepSeek, GLM, Kimi, and MiniMax) plus every fine-tune, merge, distillation, or GGUF quantization made from them.",
    "U.S.-made models (like Gemma 4, gpt-oss, or Llama) are outside the bill's text. Hosted cloud APIs are also untouched because no weights are downloaded, creating a direct tilt against local AI.",
    "Platforms get a 10-business-day safe harbor to either gate a flagged model behind registration or remove it completely. Broad delisting of community quants is the real near-term risk.",
  ],
};

export const TRACE_CLAUSES: QuotedClause[] = [
  {
    section: "Sec. 2(a)(1)",
    heading: "Downloader identity registration (not a government ID)",
    quote:
      "With regard to a downloader of a covered model, the name, country, affiliation, and verified email and phone number, and payment information (if applicable).",
    plainMeaning:
      "Before you can download a covered model from Hugging Face, GitHub, Ollama, or a mirror, the site must verify your email and phone and collect your name, country, and organization.",
  },
  {
    section: "Sec. 2(a)(2)",
    heading: "Uploader government ID and beneficial owners",
    quote:
      "With regard to an uploader of a covered model: (A) for an individual, a government ID; and (B) for an organization ... documentation of the legal formation ... employer identification number ... and the name and verification of the identify [sic] of each beneficial owner.",
    plainMeaning:
      "Any individual developer who uploads a quantized GGUF or fine-tune of a covered model must hand over a government ID. Small teams and companies must disclose legal formation papers and every beneficial owner.",
  },
  {
    section: "Sec. 2(f)(5) & 2(f)(8)",
    heading: "Foreign-origin models plus every quant, merge, and fine-tune",
    quote:
      "The term 'derived from', with regard to a foundation model, means anything created by fine-tuning, distilling, merging, quantizing, or otherwise modifying the weights of a foundation model.",
    plainMeaning:
      "Coverage joins foreign-entity-of-concern origin (China, Russia, Iran, North Korea under 42 U.S.C. 18741(a)) AND a Commerce parameter line, designation, or covered-use notice. Community GGUFs and fine-tunes of Qwen, DeepSeek, GLM, Kimi, or MiniMax are swept in.",
  },
  {
    section: "Sec. 2(f)(6) & 2(f)(9)",
    heading: "Any online service serving US users, but not cloud APIs",
    quote:
      "The term 'covered platform' means any online service that hosts or distributes a covered model for download by the public or account holders and is based in the United States or serves users located in the United States.",
    plainMeaning:
      "There is no small-site exemption. Public mirrors, registries, and indie hosts face the same mandate as large hubs. Meanwhile, 'download' covers weight transfers, so calling the exact same model on a cloud API avoids registration.",
  },
  {
    section: "Sec. 2(f)(13) & 2(b)(7)",
    heading: "Two-year download logs accessible by subpoena",
    quote:
      "any record of the upload or download of a covered model by a user, including the date, time, internet protocol address, and identity of the covered model ... pursuant to a warrant, court order, or subpoena.",
    plainMeaning:
      "Platforms must log every covered download with your IP address and keep it until two years after you last accessed your account. Commerce or law enforcement can obtain those logs with a subpoena, without needing a warrant.",
  },
  {
    section: "Sec. 2(d)(1)-(3)",
    heading: "Fines and the delisting incentive",
    quote:
      "shall be fined up to $50,000 per violation ... Any user that knowingly gives false information under this section shall be fined up to $10,000 per violation ... within 10 business days ... requires registration for access to the model or removes the model from the platform.",
    plainMeaning:
      "Because platforms face $50,000 per violation and get a safe harbor by deleting flagged repos within 10 business days, many hosts would simply delete community quants and mirrors rather than build ID infrastructure.",
  },
];

export const TRACE_TIMELINE: TimelineStep[] = [
  {
    date: "Dec 9, 2026",
    title: "H.R. 11301 introduced in the House",
    detail:
      "Reps. Josh Gottheimer (D-NJ-5) and John Moolenaar (R-MI-2) introduced H.R. 11301 and referred it to the House Energy and Commerce Committee.",
    status: "done",
  },
  {
    date: "Now - Jan 3, 2027",
    title: "119th Congress ends (24-day window)",
    detail:
      "Under the 20th Amendment, the 119th Congress expires at noon EST on January 3, 2027. H.R. 11301 has no hearings and no Senate companion, so unpassed bills die automatically on January 3.",
    status: "now",
  },
  {
    date: "Jan - Mar 2027",
    title: "120th Congress convenes and expected reintroduction",
    detail:
      "Democrats hold the House (260-173) and Senate (56-44). Both sponsors won reelection and can reintroduce TRACE. Incoming E&C Chair Rep. Frank Pallone (D-NJ-6) and Ranking Member Rep. Brett Guthrie (R-KY-2) control whether it moves.",
    status: "upcoming",
  },
  {
    date: "2027 - 2028",
    title: "Committee markup, floor votes, and Commerce rulemaking",
    detail:
      "Even if reintroduced and enacted, Sec. 2(a) gives the Commerce Department up to one year to write rules and set parameter thresholds. Early constituent calls right now decide whether it stalls in committee.",
    status: "upcoming",
  },
];

export const RTI_ASKS_TRACE = [
  "Oppose mandatory identity verification and download logs for general-purpose open-weight AI models and software repositories.",
  "Remove the 'derived from' dragnet (Sec. 2(f)(8)) that sweeps community quantizations, fine-tunes, and research checkpoints into government ID and registration walls.",
  "Keep enforcement focused on actual crimes (cyberattacks, fraud, sanctions violations) rather than treating ordinary developers, students, and local businesses as suspects for downloading open tools.",
  "Do not tilt federal law against local hardware while leaving cloud APIs untouched. People should be free to download, own, run, study, modify, and share open models lawfully.",
];

export const KEY_EC_TARGETS: KeyFederalTarget[] = [
  {
    name: "Rep. Frank Pallone, Jr.",
    partyStateDistrict: "D-NJ-6",
    role: "Incoming 120th House Energy & Commerce Chairman (elected Dec 9, 2026)",
    whyItMatters:
      "Controls the committee gavel starting Jan 3, 2027. Decides whether a reintroduced TRACE Act gets a hearing or dies in committee.",
    phone: "(202) 225-4671",
    office: "2107 Rayburn HOB, Washington, DC 20515",
    contactUrl: "https://pallone.house.gov/",
    priority: "committee-lead",
  },
  {
    name: "Rep. Brett Guthrie",
    partyStateDistrict: "R-KY-2",
    role: "119th E&C Chair / Incoming 120th E&C Ranking Member",
    whyItMatters:
      "Leads Republicans on House Energy and Commerce. His opposition breaks bipartisan cover for download KYC.",
    phone: "(202) 225-3501",
    office: "2161 Rayburn HOB, Washington, DC 20515",
    contactUrl: "https://guthrie.house.gov/contact/offices.htm",
    priority: "committee-lead",
  },
  {
    name: "Rep. Doris Matsui",
    partyStateDistrict: "D-CA-7",
    role: "E&C Communications & Technology Senior Democrat (re-elected Nov 2026)",
    whyItMatters:
      "Top returning Democrat on the tech subcommittee with jurisdiction over internet platforms and open repositories.",
    phone: "(202) 225-7163",
    office: "2206 Rayburn HOB, Washington, DC 20515",
    contactUrl: "https://matsui.house.gov/contact",
    priority: "subcommittee",
  },
  {
    name: "Rep. Gus Bilirakis",
    partyStateDistrict: "R-FL-12",
    role: "E&C Commerce, Manufacturing & Trade GOP Lead (re-elected Nov 2026)",
    whyItMatters:
      "Returning senior Republican on the commerce subcommittee overseeing Commerce Department rules and consumer platforms.",
    phone: "(202) 225-5755",
    office: "2306 Rayburn HOB, Washington, DC 20515",
    contactUrl: "https://bilirakis.house.gov/contact",
    priority: "subcommittee",
  },
  {
    name: "Rep. Ro Khanna",
    partyStateDistrict: "D-CA-17",
    role: "House Select Committee on the CCP Ranking Member (re-elected Nov 2026)",
    whyItMatters:
      "Represents Silicon Valley and leads Democrats opposite cosponsor Rep. Moolenaar on China tech policy.",
    phone: "(202) 225-2631",
    office: "306 Cannon HOB, Washington, DC 20515",
    contactUrl: "https://khanna.house.gov/contact",
    priority: "related",
  },
];

export const TRACE_SOURCES: PrimarySource[] = [
  {
    label: "Congress.gov: H.R. 11301 Bill Record & Actions",
    url: "https://www.congress.gov/bill/119th-congress/house-bill/11301",
    date: "2026-12-09",
    note: "Official bill number, sponsors, and referral to House Energy and Commerce.",
  },
  {
    label: "Sponsor-Posted Bill Text PDF (TRACE_Act_xml.pdf, 11 pages)",
    url: "https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf",
    date: "2026-12-07",
    note: "Legislative Counsel XML draft linked from Rep. Gottheimer's Dec 9 press release.",
  },
  {
    label: "Rep. Josh Gottheimer Official Press Release",
    url: "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools",
    date: "2026-12-09",
    note: "Sponsor announcement naming Hugging Face and GitHub.",
  },
  {
    label: "House Democrats Elect Rep. Pallone as 120th E&C Chairman",
    url: "https://democrats-energycommerce.house.gov/media/press-releases/house-democrats-elect-pallone-chairman-energy-and-commerce-committee",
    date: "2026-12-09",
    note: "Official Energy and Commerce press release confirming 120th Chair.",
  },
  {
    label: "House Republicans Select Rep. Guthrie as 120th E&C Leader",
    url: "https://energycommerce.house.gov/news/documentsingle.aspx?DocumentID=21284",
    date: "2026-12-07",
    note: "Official Energy and Commerce press release confirming 120th Ranking Member.",
  },
];

// Speakable under-60-second federal call scripts written by Gemini 4 Neon.

export function federalEcMemberScript(repName: string, stateName: string): string {
  return `Hi, I'm a constituent from ${stateName}, and I'm calling ${repName}'s office because you sit on the House Energy and Commerce Committee.

I'm asking the member to oppose H.R. 11301, the TRACE Act, and any reintroduction in the 120th Congress that puts identity checks on downloading or uploading open-weight AI models.

This bill sweeps in everyday community quantizations and fine-tunes, forces individual uploaders to hand over government IDs, and pushes platforms like Hugging Face and GitHub to delist open tools instead of risking $50,000 fines. Worse, it leaves cloud APIs untouched and punishes Americans who run models privately on their own hardware.

People have a right to intelligence: the freedom to download, own, run, study, and share open AI models lawfully while real cybercrime stays illegal. Will ${repName} oppose download KYC and protect lawful open-weight AI in committee?`;
}

export function federalHouseRepScript(repName: string, stateName: string): string {
  return `Hi, I live in ${stateName} and I'm calling ${repName} as a constituent about H.R. 11301, the TRACE Act, introduced on December 9.

This bill would force sites like Hugging Face and GitHub to collect personal registration details and two-year download logs just to download covered open-weight AI models, and require government IDs to upload community fine-tunes or quantized files. It hurts local developers, students, and small businesses while leaving cloud APIs completely untouched.

We should enforce real cybercrime laws without turning open software downloads into a surveillance registry. People should be free to own and run lawful AI tools on their own computers.

Can you pass along that I oppose H.R. 11301 and ask ${repName} not to cosponsor it or support download KYC in the next Congress?`;
}

export function federalLeadershipScript(targetName: string, stateName?: string): string {
  const intro = stateName
    ? `Hi, I'm calling from ${stateName} to leave a brief message for ${targetName}'s office about H.R. 11301, the TRACE Act, referred to House Energy and Commerce.`
    : `Hi, I'm calling to leave a brief message for ${targetName}'s office about H.R. 11301, the TRACE Act, referred to House Energy and Commerce.`;
  return `${intro}

Please oppose mandatory identity verification and download logs for open-weight AI models and community quantizations, and do not advance this language in the 120th Congress.

Enforcing real cybercrime laws is important, but gating open repositories pushes platforms to delist tools that American researchers, startups, and everyday people run locally on their own machines. Please protect the right to download, own, and run lawful open AI models without identity gates or licensing.`;
}
