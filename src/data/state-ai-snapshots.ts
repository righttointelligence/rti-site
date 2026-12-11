// State AI legislative session status and NCSL historical counts.
// Session status verified December 10, 2026 against NCSL 2026 Session Calendar
// and official state legislature portals. Historical total/enacted/failed counts
// come from the NCSL AI Legislation Database snapshot checked 2026-06-30.

export type SessionStatus =
  | "veto-window"
  | "conference"
  | "live-2027"
  | "live-2026"
  | "pre-filed-2027"
  | "lame-duck"
  | "adjourned";

export type StateAiSnapshot = {
  checkedAt: string;
  ncslSnapshotAt: string;
  sourceLabel: string;
  sourceUrl: string;
  sessionStatus: SessionStatus;
  sessionNote: string;
  totalBills: number;
  activeBills: number;
  enactedBills: number;
  failedBills: number;
};

const SOURCE_BASE = {
  checkedAt: "2026-12-10",
  ncslSnapshotAt: "2026-06-30",
  sourceLabel: "NCSL AI Legislation Database & 2026 Session Calendar (verified Dec 10, 2026)",
  sourceUrl: "https://www.ncsl.org/financial-services/artificial-intelligence-legislation-database",
};

function snapshot(
  sessionStatus: SessionStatus,
  sessionNote: string,
  totalBills: number,
  activeBills: number,
  enactedBills: number,
  failedBills: number,
): StateAiSnapshot {
  return {
    ...SOURCE_BASE,
    sessionStatus,
    sessionNote,
    totalBills,
    activeBills,
    enactedBills,
    failedBills,
  };
}

export const STATE_AI_SNAPSHOTS: Record<string, StateAiSnapshot> = {
  AL: snapshot("adjourned", "2026 session adjourned; 2027 session opens in early 2027.", 33, 0, 8, 25),
  AK: snapshot("adjourned", "2026 regular and special sessions adjourned; 2027 session opens Jan 2027.", 10, 0, 1, 5),
  AZ: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 36, 0, 4, 32),
  AR: snapshot("adjourned", "2026 fiscal session adjourned; 2027 session opens Jan 2027.", 16, 0, 6, 10),
  CA: snapshot(
    "live-2027",
    "2027-2028 session opened Dec 7, 2026 with urgent AI bills (SB 21, SB 6, SB 8, AB 1, AB 24, SB 27); AB 853/SB 1000 hosting ban starts Jan 1, 2027.",
    146,
    20,
    27,
    14,
  ),
  CO: snapshot(
    "adjourned",
    "2026 session ended; AG rulemaking closed Nov 19, 2026. SB26-189 enforcement is stayed; HB26-1263 takes effect Jan 1, 2027. 76th GA opens Jan 11, 2027.",
    28,
    0,
    10,
    18,
  ),
  CT: snapshot("adjourned", "2026 session adjourned (enacted SB 5 / PA 26-15); 2027 session opens Jan 2027.", 44, 0, 10, 34),
  DE: snapshot("adjourned", "2026 session adjourned June 30, 2026; 2027 session opens Jan 2027.", 13, 0, 4, 0),
  FL: snapshot("adjourned", "2026 regular and special sessions adjourned; 2027 session opens March 2027.", 80, 0, 10, 60),
  GA: snapshot("adjourned", "2026 regular and special sessions adjourned; 2027 session opens Jan 2027.", 65, 0, 19, 26),
  HI: snapshot("adjourned", "2026 session adjourned May 8, 2026; 2027 session opens Jan 2027.", 117, 0, 15, 71),
  ID: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 16, 0, 3, 13),
  IL: snapshot(
    "lame-duck",
    "SB 315 (PA 104-0538) was signed July 6, 2026 (registration starts Jan 1, 2027). 104th GA ends Jan 13, 2027.",
    136,
    4,
    11,
    1,
  ),
  IN: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 21, 0, 9, 12),
  IA: snapshot("adjourned", "2026 regular and Oct special sessions adjourned; 2027 session opens Jan 2027.", 52, 0, 4, 39),
  KS: snapshot("adjourned", "2025-2026 biennium ended; 2027 session opens Jan 2027.", 17, 0, 6, 11),
  KY: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 26, 0, 6, 20),
  LA: snapshot("adjourned", "2026 session adjourned; 2027 session opens April 2027.", 39, 0, 17, 22),
  ME: snapshot("live-2027", "133rd Legislature convened Dec 2, 2026 for 2027-2028 session.", 26, 0, 10, 11),
  MD: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 100, 0, 24, 76),
  MA: snapshot(
    "conference",
    "Informal session through Jan 5, 2027; frontier AI bill S.3228 (inside H.5576) is in live Conference Committee.",
    89,
    1,
    0,
    0,
  ),
  MI: snapshot(
    "lame-duck",
    "2025-2026 lame-duck session runs through Dec 31, 2026 (HB 4668 still in committee with no hearings scheduled).",
    27,
    1,
    3,
    0,
  ),
  MN: snapshot(
    "adjourned",
    "94th Legislature adjourned sine die May 18, 2026 (HF 1606 enacted Ch. 72). 95th Legislature convenes Jan 12, 2027.",
    104,
    0,
    7,
    63,
  ),
  MS: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 38, 0, 4, 34),
  MO: snapshot(
    "pre-filed-2027",
    "2027 pre-filed open-weight bills SB 226 and SB 54 (plus SB 543) are posted; 104th General Assembly convenes Jan 6, 2027.",
    75,
    3,
    1,
    68,
  ),
  MT: snapshot("adjourned", "No 2026 regular session; 2027 session opens Jan 2027.", 13, 0, 11, 2),
  NE: snapshot("adjourned", "2026 session adjourned April 17, 2026; 2027 session opens Jan 2027.", 14, 0, 5, 6),
  NV: snapshot("adjourned", "No 2026 regular session; 84th Legislature opens Feb 2027.", 19, 0, 6, 13),
  NH: snapshot("adjourned", "2026 session adjourned June 4, 2026; 2027-2028 General Court held org day Dec 2, 2026.", 12, 0, 2, 6),
  NJ: snapshot(
    "live-2026",
    "222nd Legislature (2026-2027) is in active session. Frontier AI bill A5864 (heard Dec 10, 2026) includes an explicit open-source release carve-out.",
    163,
    159,
    3,
    1,
  ),
  NM: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 25, 0, 5, 22),
  NY: snapshot(
    "veto-window",
    "Legislature is in recess until Jan 6, 2027, but S6954B and A6578B await Gov. Hochul's sign/veto before Dec 31, 2026. RAISE Act (S8828) starts Jan 1, 2027.",
    267,
    2,
    12,
    2,
  ),
  NC: snapshot("adjourned", "Restricted reconvened session only through Dec 18, 2026; 2027 session opens Jan 2027.", 49, 0, 2, 0),
  ND: snapshot("adjourned", "No 2026 regular session; 2027 session opens Jan 2027.", 14, 0, 12, 2),
  OH: snapshot(
    "lame-duck",
    "136th General Assembly lame-duck session ends ~Dec 17, 2026 (HB 628 is voluntary only; no open-weight mandate moving).",
    32,
    1,
    1,
    0,
  ),
  OK: snapshot("adjourned", "2026 session adjourned May 15, 2026; 2027 session opens Feb 2027.", 48, 0, 6, 23),
  OR: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 21, 0, 6, 15),
  PA: snapshot("adjourned", "2025-2026 session adjourned sine die Nov 30, 2026; 2027 session opens Jan 2027.", 53, 0, 2, 0),
  RI: snapshot("adjourned", "2026 regular session adjourned June 30, 2026; 2027 session opens Jan 2027.", 46, 0, 16, 0),
  SC: snapshot("adjourned", "2026 session adjourned sine die; 2027 session opens Jan 2027.", 36, 0, 6, 0),
  SD: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 9, 0, 3, 6),
  TN: snapshot("adjourned", "2026 sessions adjourned; 115th General Assembly convenes Jan 12, 2027.", 62, 0, 12, 31),
  TX: snapshot(
    "pre-filed-2027",
    "HB 149 (TRAIGA) took effect Jan 1, 2026. 90th Legislature convenes Jan 12, 2027 (13 AI bills pre-filed, incl. frontier reporting bill HB 1201).",
    86,
    1,
    17,
    69,
  ),
  UT: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 37, 0, 22, 15),
  VT: snapshot("adjourned", "2026 session adjourned May 29, 2026; 2027 session opens Jan 2027.", 35, 0, 8, 0),
  VA: snapshot(
    "pre-filed-2027",
    "Gov. Spanberger & Del. Kirk McPike announced an AI package Dec 10, 2026 with criminal penalties for stripping open-weight safeguards; GA convenes Jan 13, 2027.",
    79,
    1,
    17,
    50,
  ),
  WA: snapshot("adjourned", "2026 session adjourned March 12, 2026; 2027 session opens Jan 2027.", 54, 0, 8, 23),
  WV: snapshot("adjourned", "2026 session adjourned; 2027 session opens Jan 2027.", 29, 0, 6, 23),
  WI: snapshot("adjourned", "2025-2026 floor work finished; 2027 session opens Jan 4, 2027.", 41, 0, 1, 27),
  WY: snapshot("adjourned", "2026 budget session adjourned; 2027 session opens Jan 2027.", 7, 0, 1, 6),
};
