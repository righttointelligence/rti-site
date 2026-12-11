import type { StateAction } from "../data/states";
import { STATE_POLICY_LINKS } from "../data/state-policy-links";
import { STATE_OFFICIAL_LINKS } from "../data/state-official-links";

// One complete, brainless action packet derived from existing state data.
// The visitor never has to research, search, or choose a bill — the helper
// sends them to the official state lookup for the strongest simple action:
// a constituent phone call.
export type PrimaryAction = {
  headline: string;
  context: string;
  ask: string;
  script: string;
  targetLabel: string;
  targetUrl: string;
  targetNote: string;
};

type TargetKind = "legislator" | "portal";

type Target = {
  label: string;
  url: string;
  note: string;
  kind: TargetKind;
};

// Target selection: official legislator lookup first, then the state government
// portal, then governor contact. Never a bill search.
function selectTarget(state: StateAction): Target {
  const lookup = STATE_POLICY_LINKS[state.abbr]?.legislatorLookup;
  if (lookup?.url) {
    return {
      label: `${state.name} legislator lookup`,
      url: lookup.url,
      kind: "legislator",
      note: "Use the official lookup to find your state lawmakers. Enter any address details there, not on RTI.",
    };
  }

  const official = STATE_OFFICIAL_LINKS[state.abbr];
  if (official?.stateGovernmentUrl) {
    return {
      label: `${state.name} state government portal`,
      url: official.stateGovernmentUrl,
      kind: "portal",
      note: "Official state portal from the USA.gov state directory.",
    };
  }

  return {
    label: `${state.name} governor contact`,
    url: official?.governorUrl ?? "https://www.usa.gov/elected-officials",
    kind: "portal",
    note: "Official statewide executive contact route.",
  };
}

function buildHeadline(state: StateAction): string {
  return `Two short calls: your US Representative on H.R. 11301 first, then your ${state.name} state lawmakers. Ask both to protect lawful local AI.`;
}

// The state pack already carries the verified context ("first") and the
// tailored call script; this only adds the headline and the call target.
export function derivePrimaryAction(state: StateAction): PrimaryAction {
  const target = selectTarget(state);
  return {
    headline: buildHeadline(state),
    context: state.first,
    ask: state.ask.trim(),
    script: state.script,
    targetLabel: target.label,
    targetUrl: target.url,
    targetNote: target.note,
  };
}
