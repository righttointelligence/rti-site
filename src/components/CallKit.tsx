import { useCallback, useRef, useState } from "react";
import { STATE_OPTIONS } from "../data/states";
import { federalEcMemberScript, federalHouseRepScript } from "../data/traceAct";
import {
  FederalLookupError,
  lookupFederalLawmakers,
  type FederalLookupResult,
  type FederalMember,
} from "../lib/federalLawmakers";

// Shared call pieces for /trace-act and /action/:state: the copyable script
// box, the federal ZIP lookup, and the House + Senate call cards.

export const HOUSE_LOOKUP_URL = "https://www.house.gov/representatives/find-your-representative";

const NAME_OF: Record<string, string> = { ...Object.fromEntries(STATE_OPTIONS), DC: "Washington, DC" };

export function stateNameFor(abbr: string | null | undefined): string {
  return (abbr && NAME_OF[abbr]) || "my state";
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={`copy${copied ? " done" : ""}`}
      type="button"
      onClick={async () => {
        try {
          if (!navigator.clipboard) return;
          await navigator.clipboard.writeText(text);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "copied ✓" : "copy"}
    </button>
  );
}

export function ScriptBox({ script }: { script: string }) {
  return (
    <div className="script">
      <CopyButton text={script} />
      <span>{script}</span>
    </div>
  );
}

export type FederalLookupState =
  | { status: "idle" }
  | { status: "loading"; zip: string }
  | { status: "ready"; zip: string; result: FederalLookupResult }
  | { status: "failed"; zip: string; error: string };

// One federal lookup at a time; a newer request always wins over a slower one.
export function useFederalLookup() {
  const [state, setState] = useState<FederalLookupState>({ status: "idle" });
  const seq = useRef(0);
  const run = useCallback((zip: string, stateKey?: string) => {
    const id = ++seq.current;
    setState({ status: "loading", zip });
    lookupFederalLawmakers({ zip, ...(stateKey ? { stateKey } : {}) })
      .then((result) => {
        if (id === seq.current) setState({ status: "ready", zip, result });
      })
      .catch((err: unknown) => {
        if (id !== seq.current) return;
        const code = err instanceof FederalLookupError ? err.message : "federal_lookup_failed";
        setState({ status: "failed", zip, error: federalErrorMessage(code, stateKey) });
      });
  }, []);
  return [state, run] as const;
}

function federalErrorMessage(code: string, stateKey?: string): string {
  if (code === "zip_not_found" || code === "invalid_zip") {
    return "We could not find that ZIP. Check the 5 digits and try again.";
  }
  if (code === "zip_state_mismatch") {
    return `That ZIP is not in ${stateNameFor(stateKey)}. Check the ZIP or switch state.`;
  }
  return "The lookup is not answering right now. Use the official House lookup instead.";
}

// The rep a script is written for: the picked one, else the first E&C member,
// else the first rep the ZIP returned.
export function scriptRep(result: FederalLookupResult, pickedId: string | null): FederalMember | undefined {
  return (
    result.house.find((m) => m.id === pickedId) ??
    result.house.find((m) => m.energyAndCommerce) ??
    result.house[0]
  );
}

export function federalScriptFor(rep: FederalMember | undefined, stateName: string): string {
  if (!rep) return federalHouseRepScript("my Representative", stateName);
  const name = `Rep. ${rep.name}`;
  return rep.energyAndCommerce
    ? federalEcMemberScript(name, stateName)
    : federalHouseRepScript(name, stateName);
}

export function FederalCards({
  result,
  pickedId,
  onPick,
}: {
  result: FederalLookupResult;
  pickedId?: string | null;
  onPick?: (id: string) => void;
}) {
  const many = result.house.length > 1;
  return (
    <div className="fedresults">
      {result.multiDistrictZip && (
        <p className="fedwarn">
          Your ZIP crosses {result.districts.length > 1 ? `${result.districts.length} House districts` : "a district line"}.
          Call the Representative for your street address. Not sure which?{" "}
          <a className="actlink" href={HOUSE_LOOKUP_URL} rel="noreferrer" target="_blank">
            Check on house.gov →
          </a>
        </p>
      )}
      {result.house.length === 0 ? (
        <p className="fedwarn">
          House seat vacant or unmapped for this ZIP. Call your US Senators below, or find your
          Representative on the{" "}
          <a className="actlink" href={HOUSE_LOOKUP_URL} rel="noreferrer" target="_blank">
            official House lookup →
          </a>
        </p>
      ) : (
        <>
          <p className="fedlabel">your US House {many ? "Representatives" : "Representative"}</p>
          <div className="fedcards">
            {result.house.map((m) => (
              <div className={`fedcard${m.energyAndCommerce ? " ec" : ""}`} key={m.id}>
                {m.energyAndCommerce && <span className="ecbadge">House Energy &amp; Commerce</span>}
                <b className="fedname">Rep. {m.name}</b>
                <span className="lawmeta">
                  {m.state}-{m.district} · {m.party}
                  {m.ecRole ? ` · ${m.ecRole}` : ""}
                </span>
                {m.energyAndCommerce && (
                  <span className="fedwhy">
                    Sits on the committee H.R. 11301 was referred to. Call this office first.
                  </span>
                )}
                <div className="fedbtns">
                  <a className="callbtn" href={telHref(m.phone)}>
                    Call {m.phone}
                  </a>
                  <a className="actlink" href={m.url} rel="noreferrer" target="_blank">
                    Official page →
                  </a>
                </div>
                {many && onPick && (
                  <button
                    className={`fedpick${pickedId === m.id ? " on" : ""}`}
                    type="button"
                    aria-pressed={pickedId === m.id}
                    onClick={() => onPick(m.id)}
                  >
                    {pickedId === m.id ? "script below is for this rep ✓" : "use this rep in the script"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      {result.senators.length > 0 && (
        <>
          <p className="fedlabel">your US Senators</p>
          <div className="senrows">
            {result.senators.map((s) => (
              <a className="senrow" href={telHref(s.phone)} key={s.id}>
                <span>
                  <b>Sen. {s.name}</b> · {s.state} · {s.party}
                </span>
                <span className="lawcall">Call {s.phone} →</span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function ZipForm({
  initialZip,
  busy,
  button = "Find my reps →",
  onZip,
  children,
}: {
  initialZip?: string | null;
  busy?: boolean;
  button?: string;
  onZip: (zip: string) => void;
  children?: React.ReactNode;
}) {
  const [zip, setZip] = useState(initialZip ?? "");
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="zipform"
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^\d{5}$/.test(zip)) {
          setError("Enter your 5-digit ZIP.");
          return;
        }
        setError(null);
        onZip(zip);
      }}
    >
      <div className="ziprow">
        <input
          className="signupinput zipinput"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder="ZIP"
          aria-label="5-digit ZIP code"
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
        />
        {children}
        <button className="cta zipbtn" type="submit" disabled={busy}>
          {busy ? "Finding…" : button}
        </button>
      </div>
      {error && <p className="signuperror">{error}</p>}
    </form>
  );
}
