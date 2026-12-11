// Save the Weights: Public preservation guide copy.
// Written by Gemini 4 Neon. Reorganized around budget tiers ($50 up to 24 TB)
// with every model size (original + Q8_0 + Q4_K_M / UD-Q4_K_XL) summed directly
// from real Hugging Face repo file lists on December 10, 2026, and real retail
// drive prices checked December 10, 2026. Calm, lawful, pro-ownership. Not legal advice.

export type PriorityBasePick = {
  rank: string;
  model: string;
  repoId: string;
  released: string;
  license: string;
  originalSizeGb: string;
  precision: string;
  whyBase: string;
  versionNote?: string;
};

export type BudgetTier = {
  id: "tier-50" | "tier-1tb" | "tier-2tb" | "tier-8tb" | "tier-24tb";
  badge: string;
  title: string;
  drivePick: string;
  fitSummary: string;
  budgetRange: string;
  usableCapacity: string;
  whatItBuys: string;
  priceSource: { label: string; url: string; date: string };
  totalSavedGb: string;
  models: Array<{ repo: string; sizeGb: string; why: string }>;
  smartTip: string;
};

export type ModelClassRow = {
  tier: string;
  model: string;
  repoId: string;
  origin: string;
  license: string;
  licenseKind: "permissive" | "custom";
  licenseNote: string;
  format: string;
  originalGb: string;
  q8Gb: string;
  q4Gb: string;
  quantSource: string;
  benchmarkNote: string;
  archiveTip?: string;
};

export type DrivePick = {
  category: string;
  model: string;
  capacity: string;
  recording: string;
  priceDec2026: string;
  perTb: string;
  warranty: string;
  vendor: string;
  vendorUrl: string;
  verdict: string;
};

export type EnclosurePick = {
  model: string;
  bays: string;
  interface: string;
  priceDec2026: string;
  bestFor: string;
  url: string;
};

export type GuideStep = {
  number: string;
  title: string;
  summary: string;
  commands?: Array<{ label: string; code: string }>;
  notes: string[];
};

export type TorrentIndex = {
  name: string;
  url: string;
  whatItDoes: string;
  caveat: string;
};

export const GUIDE_HERO = {
  eyebrow: "→ field guide · verified dec 11, 2026",
  title: "Save the weights.",
  lede: "Keep a verified offline copy of open AI models you are licensed to use. Pick a drive size below to see what fits.",
  principleBox:
    "Keep each model's LICENSE file with your copy, share only what the license allows, and follow the law where you live.",
};

export const PRIORITY_BASE_PICKS: PriorityBasePick[] = [
  {
    rank: "01",
    model: "DeepSeek-V4.1-Flash-1017",
    repoId: "deepseek-ai/DeepSeek-V4.1-Flash-1017",
    released: "2026-10-17",
    license: "MIT",
    originalSizeGb: "510.31 GB",
    precision: "Native FP8/FP4 (763B total, 16B active decode)",
    whyBase:
      "The highest-leverage single archive for the community. Pure MIT license, Artificial Analysis v5.0.2 = 32, Epoch ECI = 159.2, LiveBench 81.1 (#1 open-weight), and only 16B active parameters. Fits on a single 1 TB drive alongside the newest Qwen models.",
    versionNote:
      "Save the '-1017' repo (Oct 17, 2026), not the older Sept 10 DeepSeek-V4.1-Flash repo: both are 510.31 GB MIT, and DeepSeek's README confirms -1017 delivers substantial reasoning, coding, and agent upgrades.",
  },
  {
    rank: "02",
    model: "Qwen4-35B-A3B (Newest Qwen)",
    repoId: "Qwen/Qwen4-35B-A3B",
    released: "2026-12-03",
    license: "Apache 2.0",
    originalSizeGb: "113.68 GB (FP8: 60.20 GB)",
    precision: "BF16 (56.82B total tensors incl. 20B n-gram embedding, ~3B active)",
    whyBase:
      "The brand-new Qwen4 open checkpoint released Dec 3, 2026. Pure Apache 2.0, multimodal (text/image/video), 1M context, and Artificial Analysis v5.0.2 = 25 with only ~3B active parameters. No separate Qwen4-Base repo exists yet, making this the priority Qwen4 weight set to preserve.",
    versionNote:
      "Real BF16 file total is 113.68 GB (not ~70 GB) because the safetensors include 20B n-gram embeddings plus 2B MTP tensors.",
  },
  {
    rank: "03",
    model: "GLM-5.3-Flash (Newest GLM Flash)",
    repoId: "zai-org/GLM-5.3-Flash",
    released: "2026-08-25",
    license: "MIT",
    originalSizeGb: "328.37 GB (BF16: 642.68 GB)",
    precision: "Official FP8 (321B total, 18B active)",
    whyBase:
      "The latest GLM Flash release from Z.ai (pure MIT license, 92.0% SWE-bench Verified, 18B active parameters). Completes the core three-family 1 TB archive alongside DeepSeek-V4.1-Flash-1017 and Qwen4-35B-A3B.",
    versionNote:
      "zai-org/GLM-5.3-Flash (328.37 GB FP8, MIT) is the latest official GLM Flash checkpoint and fits on a 1 TB drive. Full BF16 (zai-org/GLM-5.3-Flash-BF16, 642.68 GB, MIT) is in the 8 TB tier. Note: the non-Flash GLM-5.3 repo uses a custom license, while GLM-5.3-Flash is pure MIT.",
  },
  {
    rank: "04",
    model: "Gemma 4 (12B / 26B-A4B / 31B Base + Instruct)",
    repoId: "google/gemma-4-12B-it & google/gemma-4-31B",
    released: "2026-03 to 2026-05",
    license: "Apache 2.0",
    originalSizeGb: "23.95 GB (12B) / 51.64 GB (26B-A4B) / 62.58 GB (31B)",
    precision: "BF16",
    whyBase:
      "Google switched all Gemma 4 releases to ungated Apache 2.0 and published both Base and Instruct checkpoints at every size. Clean US-origin multimodal models that stay outside H.R. 11301's foreign-origin scope.",
  },
];

export const BUDGET_TIERS: BudgetTier[] = [
  {
    id: "tier-50",
    badge: "~$35-$52",
    title: "500 GB Starter Drive",
    drivePick: "500 GB portable USB HDD or SSD · $34-$52",
    fitSummary: "Fits Qwen4, Qwen3.8, Qwen3.5 bases, Gemma 4, gpt-oss, and ready-to-run GGUFs (~465 GB usable).",
    budgetRange: "$34-$52 (Dec 10, 2026)",
    usableCapacity: "~465 GB usable",
    whatItBuys:
      "Honest December 2026 reality: drive prices are elevated, so $50 does NOT buy a 1 TB drive today. It buys a 500 GB portable USB HDD ($33.89-$37.59, e.g., UnionSine or Maxone) or a 500-512 GB portable USB-C SSD ($39.99-$51.90, e.g., PHIXERO 512GB or Netac ZSlim 500GB). That is still plenty for the newest Qwen4 + Qwen3.8 + Qwen3.5 bases + Gemma 4 + gpt-oss in full original weights!",
    priceSource: {
      label: "BitBenchData Amazon External HDD Tracker & Amazon Listings (Dec 10, 2026)",
      url: "https://bitbenchdata.com/external-hard-drives/prices/",
      date: "2026-12-10",
    },
    totalSavedGb: "433.60 GB (fits ~465 GB usable with ~31 GB free)",
    models: [
      { repo: "Qwen/Qwen4-35B-A3B (BF16, Apache 2.0)", sizeGb: "113.68 GB", why: "Newest Dec 3 Qwen4 flagship small MoE" },
      { repo: "Qwen/Qwen3.5-35B-A3B-Base (BF16, Apache 2.0)", sizeGb: "71.93 GB", why: "Clean pre-SFT base checkpoint for future training" },
      { repo: "openai/gpt-oss-120b (root MXFP4 only, Apache 2.0)", sizeGb: "65.25 GB", why: "US-origin 120B MoE (exclude original/ & metal/)" },
      { repo: "Qwen/Qwen3.8-27B (BF16, Apache 2.0)", sizeGb: "55.59 GB", why: "Top dense 27B coder (86.0% SWE-bench Verified)" },
      { repo: "Qwen/Qwen3.5-9B-Base + Qwen3.5-9B (BF16, Apache 2.0)", sizeGb: "38.66 GB", why: "Small dense Base + Instruct pair for laptop training" },
      { repo: "google/gemma-4-12B-it (BF16, Apache 2.0)", sizeGb: "23.95 GB", why: "US-origin multimodal 12B" },
      { repo: "Ready-to-run Q4 GGUFs (Qwen4 35.18 + Qwen3.8-27B 16.56 + Gemma-4-12B 7.12 + Qwen3.5-9B 5.68)", sizeGb: "64.54 GB", why: "Instant offline chat on any laptop" },
    ],
    smartTip:
      "Cannot fit DeepSeek-V4.1-Flash (510.31 GB) on a 500 GB drive. If you can stretch to $68-$130, a 1 TB or 2 TB drive unlocks DeepSeek-V4.1-Flash-1017 in full original weights.",
  },
  {
    id: "tier-1tb",
    badge: "1 TB · $68-$120",
    title: "1 TB Drive (Tight Fit)",
    drivePick: "1 TB portable USB drive · $68-$120",
    fitSummary: "Tight fit for DeepSeek-V4.1-Flash-1017, Qwen4 (FP8), and GLM-5.3-Flash (~931 GiB usable).",
    budgetRange: "$67.49-$119.99 (Dec 10, 2026)",
    usableCapacity: "~931 GiB (~1,000 GB decimal before formatting overhead)",
    whatItBuys:
      "Budget 1 TB portable USB HDDs run $67.49-$79.99 on Amazon; major-brand Seagate Portable 1 TB (STGX1000400) runs $119.80. Fitting all three critical families on 1 TB is tight: use official FP8 Qwen4 (60.20 GB) instead of BF16 Qwen4 (113.68 GB) so all three land at 898.88 GB (~101 GB / ~94 GiB spare before filesystem overhead).",
    priceSource: {
      label: "TrackPin & BitBenchData Amazon Tracker (Dec 10, 2026)",
      url: "https://trackpin.co/black-friday/external-hard-drives",
      date: "2026-12-10",
    },
    totalSavedGb: "898.88 GB (~837.14 GiB; ~101 GB / ~94 GiB spare before filesystem overhead)",
    models: [
      { repo: "deepseek-ai/DeepSeek-V4.1-Flash-1017 (Native FP8/FP4, MIT)", sizeGb: "510.31 GB", why: "Latest DeepSeek Flash base (Oct 17, 2026; LiveBench 81.1, 16B active)" },
      { repo: "Qwen/Qwen4-35B-A3B-FP8 (Official FP8, Apache 2.0)", sizeGb: "60.20 GB", why: "Latest Qwen4 release in official FP8 (Dec 3, 2026; saves 53.48 GB vs BF16)" },
      { repo: "zai-org/GLM-5.3-Flash (Official FP8, MIT)", sizeGb: "328.37 GB", why: "Latest GLM Flash coder (Aug 25, 2026; 92.0% SWE-bench Verified, 18B active)" },
    ],
    smartTip:
      "Full BF16 Qwen/Qwen4-35B-A3B (113.68 GB) brings the three-model total to 952.36 GB (~48 GB spare before filesystem overhead: very tight on 1 TB). With FP8 Qwen4 you also have room for a ready-to-run Qwen4 Q4 GGUF (35.18 GB). If buying a major brand, Seagate 2 TB ($129.99) costs only $10 more than Seagate 1 TB ($119.80) and fits all three comfortably in full BF16.",
  },
  {
    id: "tier-2tb",
    badge: "2 TB · $121-$133",
    title: "2 TB Drive (Comfortable)",
    drivePick: "Seagate Portable or WD My Passport 2 TB · $121-$133",
    fitSummary: "Fits all three in full weights plus Qwen3.8, Gemma 4, gpt-oss, and GGUFs (~1,862 GiB usable).",
    budgetRange: "$120.58-$132.90 (Dec 10, 2026)",
    usableCapacity: "~1,862 GiB (~2,000 GB decimal before formatting overhead)",
    whatItBuys:
      "Seagate Portable 2 TB (STGX2000400, $129.99), WD My Passport 2 TB ($129.90), WD Elements 2 TB ($131.50-$132.90), or UnionSine 2 TB ($120.58). Only $10 more than brand-name 1 TB drives, and holds DeepSeek-V4.1-Flash-1017, full BF16 Qwen4-35B-A3B, and GLM-5.3-Flash comfortably with room for Qwen3.8, Qwen3.5 bases, Gemma 4, gpt-oss, and ready-to-run GGUFs.",
    priceSource: {
      label: "Amazon Best Sellers & TrackPin (Dec 10, 2026)",
      url: "https://us.amazon.com/Best-Sellers-External-Hard-Drives/zgbs/pc/595048",
      date: "2026-12-10",
    },
    totalSavedGb: "1,792.39 GB (~1.63 TiB / 1,669.29 GiB; ~193 GiB spare before filesystem overhead)",
    models: [
      { repo: "deepseek-ai/DeepSeek-V4.1-Flash-1017 (Native FP8/FP4, MIT)", sizeGb: "510.31 GB", why: "Latest DeepSeek Flash base (Oct 17, 2026)" },
      { repo: "Qwen/Qwen4-35B-A3B (BF16, Apache 2.0)", sizeGb: "113.68 GB", why: "Latest Qwen4 MoE in full BF16 (Dec 3, 2026; 1M context, multimodal)" },
      { repo: "zai-org/GLM-5.3-Flash (Official FP8, MIT)", sizeGb: "328.37 GB", why: "Latest GLM Flash 321B/18B coder (92.0% SWE-bench Verified)" },
      { repo: "Qwen/Qwen3.5-122B-A10B (BF16, Apache 2.0)", sizeGb: "250.20 GB", why: "Full BF16 workstation MoE for clean SFT/LoRA" },
      { repo: "Qwen/Qwen3.5-35B-A3B-Base + Qwen3.5-9B Base & Instruct (BF16, Apache 2.0)", sizeGb: "110.59 GB", why: "Pre-SFT Qwen base checkpoints for future training (71.93 + 38.66 GB)" },
      { repo: "Qwen/Qwen3.8-27B (BF16, Apache 2.0)", sizeGb: "55.59 GB", why: "Top dense 27B coding model (86.0% SWE-bench Verified)" },
      { repo: "google/gemma-4-31B + gemma-4-31B-it + gemma-4-12B-it (BF16, Apache 2.0)", sizeGb: "149.11 GB", why: "US-origin multimodal Base + Instruct models (125.16 + 23.95 GB)" },
      { repo: "openai/gpt-oss-120b (root MXFP4 only, Apache 2.0)", sizeGb: "65.25 GB", why: "US-origin 120B MoE (exclude original/ & metal/)" },
      { repo: "mistralai/Mistral-Small-3.2-24B-Instruct-2506 (excl. consolidated*, Apache 2.0)", sizeGb: "48.02 GB", why: "EU-origin 24B workhorse" },
      { repo: "thinkingmachines/Inkling-2-Mini (NVFP4, Apache 2.0)", sizeGb: "20.19 GB", why: "US-origin 26B/3.4B active coder (79.2% SWE-bench)" },
      { repo: "Ready-to-run Q4 GGUF Pack (Qwen4 + Qwen3.8-27B + Gemma-4-12B + Qwen3.5-9B + Qwen3.5-122B)", sizeGb: "141.08 GB", why: "Run every major size offline immediately" },
    ],
    smartTip:
      "For a true backup, buy two 2 TB drives (~$260 total) and store the second verified copy in another physical location.",
  },
  {
    id: "tier-8tb",
    badge: "8 TB · $249-$330",
    title: "8 TB CMR Archive",
    drivePick: "8 TB external USB or CMR NAS drive · $249-$330",
    fitSummary: "Full 100% permissive training and frontier seeder archive (~7.28 TB usable).",
    budgetRange: "$249.00-$329.99 (Dec 10, 2026)",
    usableCapacity: "~7,275 GB usable (~7.28 TB)",
    whatItBuys:
      "Seagate Expansion 8 TB USB 3.0 ($249.00-$304.27 new; $236.55 used), recertified CMR WD Red Pro 8 TB SATA ($279.99, $35/TB), or brand-new CMR Seagate IronWolf 8 TB NAS ($329.99, $41.25/TB). Verify CMR at 8 TB because some cheap consumer 8 TB drives are SMR.",
    priceSource: {
      label: "StorageDiskPrices, DataCenterDisk & TerabyteWise (Dec 10, 2026)",
      url: "https://datacenterdisk.com/hdd/8tb",
      date: "2026-12-10",
    },
    totalSavedGb: "6,264.00 GB (~6.26 TB; ~1 TB free for 2027 releases)",
    models: [
      { repo: "Everything in the 2 TB Tier", sizeGb: "1,792.39 GB", why: "All core 9B-321B models + DeepSeek-V4.1-Flash-1017" },
      { repo: "deepseek-ai/DeepSeek-V4-Pro-0813 (Native FP8/FP4, MIT)", sizeGb: "892.76 GB", why: "#1 SWE-bench Verified (96.4%), 1.65T / 49B active" },
      { repo: "zai-org/GLM-5.2-FP8 (FP8, MIT)", sizeGb: "755.66 GB", why: "753B flagship under pure MIT" },
      { repo: "inclusionAI/Ling-3.2-flash (FP8, MIT)", sizeGb: "574.71 GB", why: "AA v5.0.2 = 33 (#1 pure-MIT on AA v5.0.2)" },
      { repo: "XiaomiMiMo/MiMo-V2.6-Pro-RL (MXFP4/FP8, MIT)", sizeGb: "573.49 GB", why: "1.02T / 42B active, LMArena 1481" },
      { repo: "Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8 (Apache 2.0)", sizeGb: "482.17 GB", why: "Pure Apache 2.0 480B coding teacher" },
      { repo: "thinkingmachines/Inkling-2-Small (NVFP4, Apache 2.0)", sizeGb: "393.51 GB", why: "US-origin 594B/17B frontier (AA 31, 82.2% SWE-V)" },
      { repo: "Upgrade GLM-5.3-Flash to full BF16 (+314.31 GB delta)", sizeGb: "+314.31 GB", why: "Full 642.68 GB BF16 weights for clean training" },
      { repo: "nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16 (OpenMDW-1.1)", sizeGb: "248.94 GB", why: "US-origin 1M-ctx vision MoE in BF16" },
      { repo: "google/gemma-4-26B-A4B Base+IT (103.28 GB) + Nanbeige4.3-33B Base+IT (132.50 GB)", sizeGb: "235.78 GB", why: "Additional clean Apache 2.0 Base + Instruct pairs" },
    ],
    smartTip:
      "Every single model in this 8 TB tier is 100% permissively licensed (Apache 2.0, MIT, or OpenMDW-1.1) with zero commercial MaaS traps.",
  },
  {
    id: "tier-24tb",
    badge: "20-24 TB · $500-$790",
    title: "20-24 TB Enterprise CMR",
    drivePick: "WD Ultrastar HC560 20 TB or HC580 24 TB recertified CMR · $500-$790",
    fitSummary: "Full frontier ladder including 1T-2.4T flagships (~18.2 to 21.8 TB usable).",
    budgetRange: "$499.95-$789.95 recertified CMR ($649.99 cold external; $830-$999 new OEM)",
    usableCapacity: "~18.19 TB (20 TB) / ~21.83 TB (24 TB)",
    whatItBuys:
      "Recertified enterprise 24/7 CMR drives give the lowest cost per TB today: WD Ultrastar DC HC560 20 TB ($499.95, $25.00/TB, 5-yr GoHardDrive warranty), WD HC580 24 TB ($769.00, $32.04/TB, ServerPartDeals), or Seagate Exos X24 24 TB ($789.95, $32.91/TB, GoHardDrive 5-yr). Pair with a TerraMaster D4-320 4-bay USB-C DAS ($170.99).",
    priceSource: {
      label: "WorthaByte, ServerPartDeals, GoHardDrive & B&H Photo (Dec 10, 2026)",
      url: "https://serverpartdeals.com/collections/20tb-to-30tb-hard-drives",
      date: "2026-12-10",
    },
    totalSavedGb: "~16.13 TB (or ~13.74 TB using Qwen3.8-2.4T FP8)",
    models: [
      { repo: "Everything in the 8 TB Tier (100% permissive stack)", sizeGb: "6,264.00 GB", why: "Full 3B-1.65T permissive training & serving archive" },
      { repo: "Qwen/Qwen3.8-2.4T-A95B (BF16: 4,892.39 GB / FP8: 2,496.15 GB, custom license)", sizeGb: "4,892.39 GB", why: "2.45T flagship (note $50M/yr MaaS license clause)" },
      { repo: "deepseek-ai/DeepSeek-V4-Pro-Base (FP8, MIT)", sizeGb: "1,606.07 GB", why: "Pure MIT 1.6T pre-trained base checkpoint" },
      { repo: "moonshotai/Kimi-K3.1-Pro (Native MXFP4/MXFP8, custom license)", sizeGb: "1,561.36 GB", why: "#1 open-weight model (AA 47, ECI 160.9); no BF16 exists" },
      { repo: "mistralai/Mistral-Large-4-1T-A52B (Native FP8, custom MaaS license)", sizeGb: "1,060.62 GB", why: "EU 1T frontier MoE (note commercial MaaS clause)" },
      { repo: "Upgrade zai-org/GLM-5.2 to full BF16 (+751.03 GB delta -> 1,506.69 GB)", sizeGb: "+751.03 GB", why: "Full 753B BF16 weights under pure MIT" },
    ],
    smartTip:
      "For 2-copy resilience, buy two 20 TB or 24 TB CMR drives so Copy 2 lives unplugged offsite. Never buy cheap $21/TB WD HC670/680/690 drives (Host-Managed UltraSMR will not work on normal OSes or USB enclosures).",
  },
];

export const WHY_ORIGINALS = {
  heading: "Why save original weights (BF16 or as-published safetensors) instead of only quants",
  points: [
    {
      title: "Quants are one-way compression",
      body: "Tools like llama.cpp build Q4 or Q8 GGUF files from full-precision weights. You can always quantize down later as better quantization methods appear, and you need full-precision or native originals for future fine-tuning and training.",
    },
    {
      title: "Archive what the lab actually published",
      body: "For many models, original means BF16 safetensors. Several 2026 frontier models ship natively in FP8 or MXFP4 (DeepSeek-V4.1-Flash-1017 at 510.31 GB, gpt-oss-120b at 65.25 GB, Mistral Large 4 at 1.06 TB, Kimi K3.1 Pro at 1.56 TB). Save the official release as your master rather than upcasting it.",
    },
    {
      title: "Keep the LICENSE and config files intact",
      body: "Original repositories carry LICENSE, config.json, tokenizer files, and README.md that licenses require you to preserve whenever you copy or share weights.",
    },
    {
      title: "Skip duplicate weight folders to save hundreds of GB",
      body: "Mistral Small repos ship both sharded root safetensors and a duplicate consolidated.safetensors (96.07 GB full vs 48.02 GB single copy). OpenAI gpt-oss-120b ships three copies (root, original/, metal/ = 195.76 GB full vs 65.25 GB root). Always use --exclude flags.",
    },
  ],
};

// Every GB number below is summed directly from live Hugging Face repo file lists
// (?blobs=true) on December 10, 2026 — NOT estimated from parameter math.
export const MODEL_LADDER: ModelClassRow[] = [
  {
    tier: "3B",
    model: "Granite 4.2 3B",
    repoId: "ibm-granite/granite-4.2-3b",
    origin: "US",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Clean permissive license; keep notice.",
    format: "BF16",
    originalGb: "7.33 GB",
    q8Gb: "3.89 GB",
    q4Gb: "2.24 GB (Q4_K_M)",
    quantSource: "ibm-granite/granite-4.2-3b-GGUF",
    benchmarkNote: "Fast 3.66B local utility, classifier, and laptop router.",
  },
  {
    tier: "9B",
    model: "Qwen3.5-9B (+ Base)",
    repoId: "Qwen/Qwen3.5-9B",
    origin: "CN",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Apache 2.0 verified in LICENSE (Base repo also 19.33 GB Apache 2.0).",
    format: "BF16",
    originalGb: "19.33 GB",
    q8Gb: "9.53 GB",
    q4Gb: "5.68 GB (Q4_K_M)",
    quantSource: "unsloth/Qwen3.5-9B-GGUF",
    benchmarkNote: "Strong everyday laptop model; runs fast on any 16 GB machine.",
  },
  {
    tier: "12B",
    model: "Gemma 4 12B (+ Base)",
    repoId: "google/gemma-4-12B-it",
    origin: "US",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Google switched Gemma 4 to ungated Apache 2.0 (save Apache 2.0 text with repo).",
    format: "BF16",
    originalGb: "23.95 GB",
    q8Gb: "12.67 GB",
    q4Gb: "7.12 GB (Q4_K_M)",
    quantSource: "unsloth/gemma-4-12b-it-GGUF",
    benchmarkNote: "Clean US-origin multimodal 12B with matching Base checkpoint.",
  },
  {
    tier: "24B",
    model: "Mistral Small 3.2 24B",
    repoId: "mistralai/Mistral-Small-3.2-24B-Instruct-2506",
    origin: "EU",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Apache 2.0 verified in repo card.",
    format: "BF16",
    originalGb: "48.02 GB",
    q8Gb: "25.05 GB",
    q4Gb: "14.33 GB (Q4_K_M)",
    quantSource: "unsloth/Mistral-Small-3.2-24B-Instruct-2506-GGUF",
    benchmarkNote: "Strong European 24B for 24 GB GPUs or 32 GB Macs.",
    archiveTip: "Pass --exclude \"consolidated*\" (full repo is 96.07 GB with duplicate file).",
  },
  {
    tier: "27B",
    model: "Qwen3.8-27B",
    repoId: "Qwen/Qwen3.8-27B",
    origin: "CN",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Pure Apache 2.0 verified in LICENSE.",
    format: "BF16 (FP8: 30.89 GB)",
    originalGb: "55.59 GB",
    q8Gb: "29.05 GB",
    q4Gb: "16.56 GB (UD-Q4_K_M)",
    quantSource: "unsloth/Qwen3.8-27B-GGUF",
    benchmarkNote: "86.0% SWE-bench Verified, 75.3 LiveBench. Top dense Apache 2.0 coder.",
  },
  {
    tier: "26B-31B (US)",
    model: "Gemma 4 26B-A4B / 31B",
    repoId: "google/gemma-4-26B-A4B-it",
    origin: "US",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Both Base and Instruct checkpoints are Apache 2.0.",
    format: "BF16",
    originalGb: "51.64 GB / 62.58 GB",
    q8Gb: "26.86 GB / 32.64 GB",
    q4Gb: "16.95 GB / 18.32 GB",
    quantSource: "unsloth/gemma-4-{26b-a4b,31b}-it-GGUF",
    benchmarkNote: "US-origin multimodal Base+IT pairs (LMArena 1438 / 1452).",
  },
  {
    tier: "35B (Newest)",
    model: "Qwen4-35B-A3B",
    repoId: "Qwen/Qwen4-35B-A3B",
    origin: "CN",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Pure Apache 2.0 verified in LICENSE.",
    format: "BF16 (FP8: 60.20 GB)",
    originalGb: "113.68 GB",
    q8Gb: "59.99 GB",
    q4Gb: "35.18 GB (UD-Q4_K_M)",
    quantSource: "unsloth/Qwen4-35B-A3B-GGUF",
    benchmarkNote: "Released Dec 3, 2026; AA v5.0.2 = 25, 1M context, ~3B active params.",
    archiveTip: "56.82B total tensors incl. 20B n-gram embeddings; pair with Qwen3.5-35B-A3B-Base (71.93 GB).",
  },
  {
    tier: "125B",
    model: "Qwen3.5-122B-A10B",
    repoId: "Qwen/Qwen3.5-122B-A10B",
    origin: "CN",
    license: "Apache 2.0",
    licenseKind: "permissive",
    licenseNote: "Pure Apache 2.0 (avoid Qwen3.8-Flash-Next for commercial AI Work Assistants: custom license).",
    format: "BF16 (FP8: 127.20 GB)",
    originalGb: "250.20 GB",
    q8Gb: "129.87 GB",
    q4Gb: "76.54 GB (Q4_K_M)",
    quantSource: "unsloth/Qwen3.5-122B-A10B-GGUF",
    benchmarkNote: "Strong 10B-active MoE. US alternative: openai/gpt-oss-120b (65.25 GB root MXFP4, Apache 2.0).",
    archiveTip: "For gpt-oss-120b, exclude original/ and metal/ folders (saves 130.5 GB).",
  },
  {
    tier: "320B",
    model: "GLM-5.3-Flash",
    repoId: "zai-org/GLM-5.3-Flash",
    origin: "CN",
    license: "MIT",
    licenseKind: "permissive",
    licenseNote: "Pure MIT License verified in LICENSE (FP8 & BF16 repos).",
    format: "FP8 / BF16",
    originalGb: "328.37 GB (BF16: 642.68 GB)",
    q8Gb: "340.98 GB",
    q4Gb: "199.71 GB (UD-Q4_K_XL)",
    quantSource: "unsloth/GLM-5.3-Flash-GGUF",
    benchmarkNote: "321B / 18B active; 92.0% SWE-bench Verified, 1476 LMArena.",
  },
  {
    tier: "753B (Priority)",
    model: "DeepSeek-V4.1-Flash-1017",
    repoId: "deepseek-ai/DeepSeek-V4.1-Flash-1017",
    origin: "CN",
    license: "MIT",
    licenseKind: "permissive",
    licenseNote: "Pure MIT License verified in LICENSE.",
    format: "Native FP8/FP4",
    originalGb: "510.31 GB",
    q8Gb: "n/a (native FP4/FP8)",
    q4Gb: "500.71 GB (UD-Q4_K_XL)",
    quantSource: "unsloth/DeepSeek-V4.1-Flash-1017-GGUF",
    benchmarkNote: "763B / 16B active; AA 32, ECI 159.2, LiveBench 81.1 (#1 OW). Original is almost same size as Q4!",
    archiveTip: "Save the 510.31 GB original repo rather than the 500.71 GB Q4 GGUF.",
  },
  {
    tier: "753B (BF16)",
    model: "GLM-5.2",
    repoId: "zai-org/GLM-5.2",
    origin: "CN",
    license: "MIT",
    licenseKind: "permissive",
    licenseNote: "Pure MIT License (last flagship GLM before GLM-5.3 custom terms).",
    format: "BF16 (FP8: 755.66 GB)",
    originalGb: "1,506.69 GB",
    q8Gb: "801.36 GB",
    q4Gb: "465.83 GB (UD-Q4_K_M)",
    quantSource: "unsloth/GLM-5.2-GGUF",
    benchmarkNote: "753B / 40B active pure-MIT flagship in full BF16.",
  },
  {
    tier: "1T",
    model: "Mistral Large 4 / MiMo-V2.6-Pro",
    repoId: "XiaomiMiMo/MiMo-V2.6-Pro-RL",
    origin: "CN / EU",
    license: "MIT (MiMo) / Custom (Mistral)",
    licenseKind: "custom",
    licenseNote: "MiMo-V2.6-Pro-RL (573.49 GB) is pure MIT. Mistral-Large-4-1T-A52B (1,060.62 GB) requires a separate commercial license for any MaaS.",
    format: "Native MXFP4 / FP8",
    originalGb: "573.49 GB / 1,060.62 GB",
    q8Gb: "1,115.15 GB (Mistral)",
    q4Gb: "604.79 GB (Mistral UD-Q4_K_XL)",
    quantSource: "unsloth/Mistral-Large-4-1T-A52B-GGUF",
    benchmarkNote: "1T-class frontier MoEs. Also see DeepSeek-V4-Pro-0813 (1.65T, 892.76 GB MIT, 96.4% SWE-bench Verified).",
  },
  {
    tier: "2.4T",
    model: "Qwen3.8-2.4T-A95B (Max)",
    repoId: "Qwen/Qwen3.8-2.4T-A95B",
    origin: "CN",
    license: "Qwen3.8-Max License",
    licenseKind: "custom",
    licenseNote: "Redistribution allowed with notice; MaaS / AI Work Assistant >$50M/yr needs separate license.",
    format: "BF16 (FP8: 2,496.15 GB)",
    originalGb: "4,892.39 GB",
    q8Gb: "Not confirmed on HF",
    q4Gb: "Not confirmed on HF",
    quantSource: "Original repo only",
    benchmarkNote: "2.45T / 95B active flagship; 1485 LMArena Elo, 78.5 LiveBench.",
  },
  {
    tier: "2.8T",
    model: "Kimi K3.1 Pro / Kimi K3",
    repoId: "moonshotai/Kimi-K3.1-Pro",
    origin: "CN",
    license: "Kimi K3.1-Pro License",
    licenseKind: "custom",
    licenseNote: "Modified MIT; commercial MaaS >$20M/yr needs separate agreement; UI branding >100M MAU.",
    format: "Native QAT MXFP4/MXFP8 (no BF16 exists)",
    originalGb: "1,561.36 GB",
    q8Gb: "n/a (no BF16/Q8)",
    q4Gb: "1,508.67 GB (K3 UD-Q4_K_XL)",
    quantSource: "unsloth/Kimi-K3-GGUF",
    benchmarkNote: "#1 overall open-weight model on AA v5.0.2 (47) and Epoch ECI (160.9). Original 1.56 TB is the smallest faithful copy.",
  },
];

export const DRIVE_GUIDE_INTRO =
  "Use your computer's fast SSD for the model you actively run, and use hard drives for archiving and seeding. In December 2026, a 4 TB NVMe SSD costs around $699 (~$175/TB), whereas high-capacity CMR hard drives run $25-$42/TB and retain unpowered data much longer (JEDEC JESD218 only rates worn consumer SSDs for 1 year unpowered at 30 C, while HDDs routinely last 5-10+ years when spun up and checked yearly).";

export const SMR_WARNING = {
  title: "Critical hardware rule: NEVER buy SMR drives (especially Host-Managed UltraSMR)",
  body: "In December 2026, WD Ultrastar DC HC670 (26 TB), HC680 (28 TB), and HC690 (32 TB) appear online for ~$21/TB. Do NOT buy them for a normal PC, Mac, USB enclosure, or home NAS. They are Host-Managed SMR drives that reject standard OS reads/writes without specialized zoned-storage software. Also avoid Device-Managed SMR consumer drives (like Seagate BarraCuda 4-8 TB) for BitTorrent seeding or RAID arrays. Buy confirmed CMR drives only.",
};

export const DRIVE_PICKS: DrivePick[] = [
  {
    category: "~$50 Starter (500 GB)",
    model: "UnionSine 500GB Portable HDD / Netac ZSlim 500GB USB-C SSD",
    capacity: "500 GB (~465 GB usable)",
    recording: "Portable USB HDD / Portable SSD",
    priceDec2026: "$33.89 (HDD) / $51.90 (SSD)",
    perTb: "$68-$104/TB",
    warranty: "1-3 year",
    vendor: "Amazon via BitBenchData (Dec 10, 2026)",
    vendorUrl: "https://bitbenchdata.com/external-hard-drives/prices/",
    verdict: "Honest ~$50 starting point. Fits Qwen4-35B-A3B + Qwen3.8-27B + Qwen3.5 bases + Gemma 4 12B + gpt-oss-120b.",
  },
  {
    category: "Best Value 2 TB (Skip 1 TB if buying major brand!)",
    model: "Seagate Portable 2TB (STGX2000400) / WD 2TB My Passport",
    capacity: "2 TB (~1.86 TB usable)",
    recording: "Portable USB 3.0 HDD",
    priceDec2026: "$129.90-$129.99 (1 TB is $119.80)",
    perTb: "$65.00/TB",
    warranty: "1-year retail",
    vendor: "Amazon Best Sellers & TrackPin (Dec 10, 2026)",
    vendorUrl: "https://trackpin.co/black-friday/external-hard-drives",
    verdict: "Only $10 more than Seagate 1 TB right now. Fits DeepSeek-V4.1-Flash-1017 + newest Qwen + GLM-5.3-Flash + Gemma 4 31B.",
  },
  {
    category: "8 TB Serious Archive (CMR)",
    model: "WD Red Pro 8TB CMR (Recertified) / Seagate IronWolf 8TB CMR (New)",
    capacity: "8 TB (~7.28 TB usable)",
    recording: "SATA CMR (24/7 NAS rated)",
    priceDec2026: "$279.99 (recert.) / $329.99 (new)",
    perTb: "$35.00-$41.25/TB",
    warranty: "Seller / 3-year OEM",
    vendor: "DataCenterDisk & TerabyteWise (Dec 10, 2026)",
    vendorUrl: "https://datacenterdisk.com/hdd/8tb",
    verdict: "Holds the entire 6.26 TB 100%-permissive frontier training stack on one CMR drive.",
  },
  {
    category: "20-24 TB Bulk Enterprise CMR (Recertified)",
    model: "WD Ultrastar DC HC560 20TB / WD HC580 24TB / Seagate Exos X24 24TB",
    capacity: "20-24 TB",
    recording: "SATA CMR (550 TB/yr, 24/7)",
    priceDec2026: "$499.95 (20TB) / $769-$790 (24TB)",
    perTb: "$25.00-$32.91/TB",
    warranty: "3-5 year seller (ServerPartDeals / GoHardDrive)",
    vendor: "ServerPartDeals & GoHardDrive (Dec 10, 2026)",
    vendorUrl: "https://serverpartdeals.com/collections/20tb-to-30tb-hard-drives",
    verdict: "Best bulk cost per TB for 24/7 NAS or seeding. Check SATA pin-3 Power Disable on older PSUs for WD Ultrastar.",
  },
  {
    category: "24 TB Cold Backup Only / Brand-New OEM",
    model: "Seagate Expansion 24TB USB (Cold) / WD HC590 24TB SATA (New OEM)",
    capacity: "24 TB",
    recording: "CMR (Expansion: 2,400 hrs/yr BarraCuda inside; HC590: 24/7)",
    priceDec2026: "$649.99 (Expansion) / $999.00 (HC590)",
    perTb: "$27.08 / $41.63/TB",
    warranty: "1-year / 5-year OEM",
    vendor: "Amazon (PricePerGig) & B&H Photo (Dec 10, 2026)",
    vendorUrl: "https://www.bhphotovideo.com/c/buy/western-digital-data-center-drives/ci/64130",
    verdict: "Expansion 24 TB is great for an unplugged cold copy; pick HC590 if you want a brand-new 5-year OEM 24/7 drive.",
  },
];

export const ENCLOSURE_PICKS: EnclosurePick[] = [
  {
    model: "TerraMaster D4-320 (4-bay USB-C 10Gbps DAS)",
    bays: "4 SATA bays (up to 128 TB)",
    interface: "USB 3.2 Gen 2 Type-C",
    priceDec2026: "$170.99-$189.99",
    bestFor: "Best budget desktop archive enclosure. Independent drives (JBOD) work cleanly with exFAT, ext4, APFS, or ZFS.",
    url: "https://www.terra-master.com/products/d4-320",
  },
  {
    model: "TerraMaster D6-320 (6-bay USB-C 10Gbps DAS)",
    bays: "6 SATA bays (up to 192 TB)",
    interface: "USB 3.2 Gen 2 Type-C",
    priceDec2026: "$299.99",
    bestFor: "Growing multi-drive model libraries on a single workstation.",
    url: "https://www.terra-master.com/products/d6-320",
  },
  {
    model: "UGREEN NASync DXP4800 Plus (4-bay 10GbE NAS)",
    bays: "4 SATA + 2 M.2 NVMe",
    interface: "10GbE + 2.5GbE Ethernet",
    priceDec2026: "~$650-$670",
    bestFor: "Always-on home or office server for 24/7 LAN model sharing and future BitTorrent seeding.",
    url: "https://computingforgeeks.com/black-friday-nas-drive-deals/",
  },
];

export const FILESYSTEM_AND_SPLITTING = {
  filesystems: [
    "Never use FAT32: it rejects any single file over 4 GB, and standard safetensors shards are 4.3-5.2 GB each.",
    "Use exFAT if you move the drive between Windows, macOS, and Linux (supports massive files cleanly; eject safely before unplugging).",
    "Use NTFS (Windows), APFS (Mac), or ext4 (Linux) if the drive stays on one operating system.",
    "Use ZFS or Btrfs on a multi-drive NAS or Linux server for automatic bit-rot checksumming and scheduled scrubs.",
  ],
  splitting: [
    "Never chop a single file in half. Large models already ship as numbered shard files (Kimi K3 ships as 96 shards; DeepSeek-V4.1-Flash-1017 ships as 48 shards).",
    "Keep whole model folders intact per drive whenever possible. If one model exceeds a smaller drive, move whole shards and keep a per-drive SHA256SUMS file plus a master index listing which drive holds which shards.",
    "Avoid RAID 0 or linear disk spanning for archives: if one drive dies, you lose everything on the span. Keep whole files on independent drives or use redundant RAID/ZFS mirrors.",
    "Label every drive physically and record its serial number in your off-drive manifest.",
  ],
};

export const FOLDER_LAYOUT = `/models/
  deepseek-ai/DeepSeek-V4.1-Flash-1017/   # exact publisher/repo folder, untouched
    LICENSE
    README.md
    config.json
    model-00001-of-00048.safetensors
    ...
    SHA256SUMS                            # per-file SHA-256 hashes
    SOURCE.txt                            # exact HF URL, commit SHA, download date
  Qwen/Qwen4-35B-A3B/
/torrents/
  DeepSeek-V4.1-Flash-1017.torrent
/manifest/
  ALL-SHA256SUMS.txt                      # whole-drive manifest (keep a copy off-drive)`;

export const STEP_BY_STEP: GuideStep[] = [
  {
    number: "01",
    title: "Install the Hugging Face CLI and download into a plain folder",
    summary:
      "Always use --local-dir so your weights land in normal, readable folders ready to hash, copy, and seed later (not buried in a hidden symlink cache).",
    commands: [
      {
        label: "macOS / Linux install",
        code: "curl -LsSf https://hf.co/cli/install.sh | bash",
      },
      {
        label: "Windows PowerShell install",
        code: "irm https://hf.co/cli/install.ps1 | iex",
      },
      {
        label: "Download Qwen4-35B-A3B (113.68 GB, Apache 2.0)",
        code: "hf download Qwen/Qwen4-35B-A3B --local-dir /Volumes/Models/models/Qwen/Qwen4-35B-A3B",
      },
      {
        label: "Download DeepSeek-V4.1-Flash-1017 (510.31 GB, MIT)",
        code: "hf download deepseek-ai/DeepSeek-V4.1-Flash-1017 --local-dir /Volumes/Models/models/deepseek-ai/DeepSeek-V4.1-Flash-1017",
      },
      {
        label: "Exclude duplicate files (Mistral / gpt-oss examples)",
        code: "hf download openai/gpt-oss-120b --exclude \"original/*\" --exclude \"metal/*\" --local-dir /Volumes/Models/models/openai/gpt-oss-120b",
      },
    ],
    notes: [
      "For Mistral Small repos, pass --exclude \"consolidated*\" to cut download size in half.",
      "Always verify LICENSE is inside the folder (for Gemma 4, also save a copy of the Apache 2.0 text).",
      "Drop a 3-line SOURCE.txt with the exact repo URL, commit SHA, and today's date.",
    ],
  },
  {
    number: "02",
    title: "Verify every file with SHA-256 hashes",
    summary:
      "A single flipped bit or interrupted download breaks a multi-gigabyte shard. Build a SHA256SUMS file immediately and compare key weight files against the publisher's repo hashes.",
    commands: [
      {
        label: "Linux (create & verify)",
        code: "cd /mnt/models/Qwen/Qwen4-35B-A3B && sha256sum * > SHA256SUMS && sha256sum -c SHA256SUMS",
      },
      {
        label: "macOS (create & verify)",
        code: "cd /Volumes/Models/models/Qwen/Qwen4-35B-A3B && shasum -a 256 * > SHA256SUMS && shasum -a 256 -c SHA256SUMS",
      },
      {
        label: "Windows PowerShell",
        code: "Get-FileHash -Algorithm SHA256 .\\model-00001-of-00033.safetensors",
      },
    ],
    notes: [
      "Keep a copy of your master ALL-SHA256SUMS.txt off the drive (on your laptop or cloud notes).",
      "Re-run verification (or Force Recheck in qBittorrent) once or twice a year to catch silent bit rot.",
    ],
  },
  {
    number: "03",
    title: "Run one model completely offline to prove it works",
    summary:
      "Turn off Wi-Fi and unplug Ethernet once. If your local runner loads the model and answers a question with zero internet, your archive is real.",
    commands: [
      {
        label: "Ollama (import a local GGUF or safetensors folder)",
        code: "printf 'FROM /path/to/Qwen4-35B-A3B-UD-Q4_K_M.gguf\\n' > Modelfile && ollama create qwen4-local -f Modelfile && ollama run qwen4-local",
      },
      {
        label: "LM Studio CLI (import a local GGUF)",
        code: "lms import /path/to/Qwen4-35B-A3B-UD-Q4_K_M.gguf",
      },
    ],
    notes: [
      "Keep the active working GGUF on your computer's fast internal SSD, and keep the full BF16/original master on your archive HDD.",
      "For an easy first test on any laptop, grab Qwen3.5-9B Q4_K_M (5.68 GB) or Gemma 4 12B Q4_K_M (7.12 GB).",
    ],
  },
  {
    number: "04",
    title: "Keep a second copy (the 3-2-1 backup rule)",
    summary:
      "Hard drives fail without warning. One drive is a single point of failure, not a lasting archive.",
    notes: [
      "Copy the untouched model folders to a second physical drive and re-run SHA-256 verification on Copy 2.",
      "Store Copy 2 powered off in a second physical location.",
      "Power on cold drives at least once a year and re-verify hashes.",
    ],
  },
  {
    number: "05",
    title: "Seeding to each other later (same folders + shared .torrent = same swarm)",
    summary:
      "When everyone keeps byte-identical original folders and loads the same shared .torrent file (matching filenames and piece size), everyone joins the exact same BitTorrent swarm later so downloads stay fast and cryptographically verified even if a central hub disappears.",
    commands: [
      {
        label: "CLI torrent creation (Linux/macOS example)",
        code: "transmission-create -o Qwen4-35B-A3B.torrent -s 32768 /mnt/models/Qwen/Qwen4-35B-A3B",
      },
    ],
    notes: [
      "Same folder, same .torrent = same info hash: changing one filename, piece size, or byte splits you into a separate swarm. Share the published .torrent or magnet link.",
      "Use Hybrid (v1 + v2) format in qBittorrent (Tools > Torrent Creator), leave Private OFF so DHT and Peer Exchange keep working without trackers, and set piece size to Auto (roughly 4 MiB for 5 GB, 16 MiB for 25 GB, 32-64 MiB for 100 GB+).",
      "BitTorrent v2 carries per-file SHA-256 merkle roots, and BEP-19 web seeds let a torrent pull pieces from official HTTPS hosts while peers join.",
      "Never edit or strip LICENSE files inside a seeded folder. Seed only models whose license explicitly permits redistribution.",
    ],
  },
];

export const TORRENT_INDEXES: TorrentIndex[] = [
  {
    name: "Academic Torrents (LLM Weights)",
    url: "https://academictorrents.com/collection/llm-weights",
    whatItDoes: "Long-running academic P2P archive (DeepSeek-R1 688.6 GB, Grok-1, Mixtral, Mistral, GPT-2) with RSS and CSV feeds.",
    caveat: "Trusted research provenance, though newer 2026 releases lag behind.",
  },
  {
    name: "Internet Archive",
    url: "https://archive.org/",
    whatItDoes: "Auto-generates an _archive.torrent per item with archive.org acting as a built-in web seed.",
    caveat: "Check uploader identity and compare SHA-256 hashes against the official publisher.",
  },
  {
    name: "Pirate Face",
    url: "https://pirateface.co/",
    whatItDoes: "Magnet index for Hugging Face models using HF URLs as web seeds and checking files against HF fingerprints.",
    caveat: "Third-party community index; always verify hashes and license terms yourself.",
  },
  {
    name: "ModelSwarm",
    url: "https://modelswarm.org/",
    whatItDoes: "Torrent swarms paired with cryptographically signed publisher releases and self-hostable catalogues.",
    caveat: "Verify signing keys and stick to official upstream weights over unknown forks.",
  },
  {
    name: "The Hugging Bay",
    url: "https://github.com/syndicalt/thehuggingbay",
    whatItDoes: "MIT-licensed tool (bay-cli) that builds a torrent plus per-file SHA-256 manifest from an HF repo while refusing gated repos.",
    caveat: "Small open-source project; inspect scripts before running.",
  },
];
