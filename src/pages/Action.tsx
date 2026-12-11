import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { STATES } from "../data/states";
import { GUIDE_PATH, TRACE_PATH } from "../data/pageMeta";
import { derivePrimaryAction } from "../lib/recommendation";
import { abbrForSlug } from "../lib/stateSlug";
import {
  logAction,
  lookupLawmakers,
  type ActionKind,
  type ActionLogResult,
  type Lawmaker,
} from "../lib/actions";
import {
  fetchCivicDataFreshness,
  formatCivicDataFreshness,
  type CivicDataFreshness,
} from "../lib/civicDataFreshness";
import ActionSignup from "../components/ActionSignup";
import {
  FederalCards,
  HOUSE_LOOKUP_URL,
  ScriptBox,
  ZipForm,
  federalScriptFor,
  scriptRep,
  telHref,
  useFederalLookup,
} from "../components/CallKit";
import { saveZip, savedZip } from "../lib/signup";

type LookupStatus = "idle" | "locating" | "loading" | "ready" | "failed";
type Tab = "federal" | "state";

// Zip → coordinates via our own committed US Census gazetteer table
// (civic-data/census/gazetteer2024, public domain, provenance in SOURCE.md).
// Fetched from our origin on demand — the zip never leaves our domain, and
// the browser talks to no third party. Replaces the former zippopotam.us call.
async function geocodeZip(zip: string): Promise<{ lat: number; lng: number }> {
  const res = await fetch("/civic-data/census/gazetteer2024/zip-centroids.json");
  if (!res.ok) throw new Error("zip_not_found");
  const table = (await res.json()) as Record<string, [number, number]>;
  const hit = table[zip];
  if (!hit || !Number.isFinite(hit[0]) || !Number.isFinite(hit[1])) {
    throw new Error("zip_not_found");
  }
  return { lat: hit[0], lng: hit[1] };
}

// The dedicated, single-purpose action page. One ZIP finds both offices; two
// tabs keep one script and one set of call buttons on screen at a time:
// federal (H.R. 11301, call first) and this state's lawmakers.
export default function Action() {
  const { slug = "" } = useParams();
  const abbr = abbrForSlug(slug);
  const state = abbr ? STATES[abbr] : undefined;

  const tabParam = useSearchParams()[0].get("tab");
  const [tab, setTab] = useState<Tab>(tabParam === "state" ? "state" : "federal");
  const [zipQuery, setZipQuery] = useState<{ zip: string } | null>(() => {
    const zip = savedZip();
    return zip ? { zip } : null;
  });
  const [fed, runFed] = useFederalLookup();
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [logging, setLogging] = useState<ActionKind | null>(null);
  const [loggedByTab, setLoggedByTab] = useState<Partial<Record<Tab, ActionLogResult>>>({});
  const [error, setError] = useState<string | null>(null);
  const [lawmakers, setLawmakers] = useState<Lawmaker[]>([]);
  const [lookupStatus, setLookupStatus] = useState<LookupStatus>("idle");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [freshness, setFreshness] = useState<CivicDataFreshness | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    setTab(tabParam === "state" ? "state" : "federal");
  }, [tabParam]);

  // One ZIP resolves both the federal Rep and the exact state lawmakers. A
  // ZIP saved at signup runs this the moment the page loads.
  useEffect(() => {
    if (!abbr || !zipQuery) return;
    const { zip } = zipQuery;
    let cancelled = false;
    runFed(zip, abbr);
    setLookupStatus("loading");
    setLookupError(null);
    geocodeZip(zip)
      .then(({ lat, lng }) => lookupLawmakers(abbr, lat, lng))
      .then((result) => {
        if (cancelled) return;
        setLawmakers(result);
        setLookupStatus(result.length > 0 ? "ready" : "failed");
        if (result.length === 0) {
          setLookupError("No exact state lawmakers came back. Try location or the official lookup.");
        }
      })
      .catch((lookupFailure: unknown) => {
        if (cancelled) return;
        setLawmakers([]);
        setLookupStatus("failed");
        setLookupError(
          lookupFailure instanceof Error && lookupFailure.message === "zip_not_found"
            ? "Couldn't place that zip. Try location or the official lookup instead."
            : lookupErrorMessage(lookupFailure),
        );
      });
    return () => {
      cancelled = true;
    };
  }, [abbr, zipQuery, runFed]);

  useEffect(() => {
    let cancelled = false;
    fetchCivicDataFreshness()
      .then((nextFreshness) => {
        if (!cancelled) setFreshness(nextFreshness);
      })
      .catch(() => {
        if (!cancelled) setFreshness(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const action = useMemo(() => (state ? derivePrimaryAction(state) : null), [state]);

  if (!state || !action || !abbr) {
    return (
      <div className="actpage">
        <ActHeader />
        <main className="actmain">
          <p className="acteyebrow">→ not found</p>
          <h1 className="acttitle">Pick your state.</h1>
          <p className="actlede">
            We could not find that state. Head back and choose your state to get your action.
          </p>
          <Link className="targetbtn" to="/#top">
            Choose your state →
          </Link>
        </main>
      </div>
    );
  }

  const fedResult = fed.status === "ready" ? fed.result : null;
  const rep = fedResult ? scriptRep(fedResult, pickedId) : undefined;
  const busy = fed.status === "loading" || lookupStatus === "loading";
  const logged = loggedByTab[tab];
  const exec = state.executiveTarget;

  const findExactLawmakers = () => {
    if (lookupStatus === "locating" || lookupStatus === "loading") return;
    setLookupError(null);

    if (!navigator.geolocation) {
      setLookupStatus("failed");
      setLookupError("This browser cannot share location. Use the official lookup instead.");
      return;
    }

    setLookupStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLookupStatus("loading");
        lookupLawmakers(abbr, position.coords.latitude, position.coords.longitude)
          .then((result) => {
            setLawmakers(result);
            setLookupStatus("ready");
            if (result.length === 0) {
              setLookupError("No exact state lawmakers came back. Use the official lookup instead.");
            }
          })
          .catch((lookupFailure: unknown) => {
            setLookupStatus("failed");
            setLookupError(lookupErrorMessage(lookupFailure));
          });
      },
      (geoError) => {
        setLookupStatus("failed");
        setLookupError(geoErrorMessage(geoError));
      },
      { enableHighAccuracy: false, maximumAge: 300_000, timeout: 10_000 },
    );
  };

  const log = async (kind: ActionKind) => {
    if (logged || logging) return;
    const loggedTab = tab;
    setError(null);
    setLogging(kind);
    try {
      const result = await logAction(abbr, kind);
      setLoggedByTab((prev) => ({ ...prev, [loggedTab]: result }));
    } catch {
      setError("Could not log this yet. Please try again.");
    } finally {
      setLogging(null);
    }
  };

  return (
    <div className="actpage">
      <ActHeader />

      <main className="actmain">
        <p className="acteyebrow">→ your action</p>
        <div className="actstateline">
          <h1 className="acttitle">{state.name}</h1>
          <span className="tag review">{state.reviewStatus}</span>
        </div>
        <p className="actlede">{action.headline}</p>

        <div className="acttrack">
          <div className="actstep actnode">
            <span className="actdot">1</span>
            <p className="actk">find your exact offices</p>
            <ZipForm
              initialZip={zipQuery?.zip}
              busy={busy}
              onZip={(zip) => {
                setPickedId(null);
                saveZip(zip);
                setZipQuery({ zip });
              }}
            />
            {zipQuery && (
              <p className="actnote">
                {fed.status === "loading" && "Finding your US Rep… "}
                {fed.status === "ready" &&
                  (fedResult?.house.length === 0
                    ? "House seat vacant or unmapped. Use the official lookup or call your US Senators below. "
                    : `US Rep found${fedResult && fedResult.house.length > 1 ? "s" : ""} ✓ `)}
                {lookupStatus === "loading" && "Finding your state lawmakers…"}
                {lookupStatus === "ready" && `${state.name} lawmakers found ✓`}
              </p>
            )}
            {fed.status === "failed" && <p className="actnote errorline">{fed.error}</p>}
            <p className="actnote">
              One ZIP finds your US Representative and your {state.name} lawmakers. RTI does not
              store it; your browser remembers it for next time.
            </p>
          </div>

          <div className="actstep actnode">
            <span className="actdot">2</span>
            <p className="actk">make the call</p>
            <div className="calltabs" role="tablist" aria-label="Which call">
              <button
                className={`calltab${tab === "federal" ? " on" : ""}`}
                type="button"
                role="tab"
                aria-selected={tab === "federal"}
                onClick={() => setTab("federal")}
              >
                <small>federal · call first</small>
                H.R. 11301
              </button>
              <button
                className={`calltab${tab === "state" ? " on" : ""}`}
                type="button"
                role="tab"
                aria-selected={tab === "state"}
                onClick={() => setTab("state")}
              >
                <small>state</small>
                {state.name}
              </button>
            </div>

            {tab === "federal" ? (
              <div className="tabpanel" role="tabpanel">
                {fedResult ? (
                  <FederalCards result={fedResult} pickedId={rep?.id ?? null} onPick={setPickedId} />
                ) : (
                  <p className="actnote">
                    Enter your ZIP above to see your exact US Rep with a one-tap call button.{" "}
                    <a className="actlink" href={HOUSE_LOOKUP_URL} rel="noreferrer" target="_blank">
                      Or use the official House lookup →
                    </a>
                  </p>
                )}
                <p className="fedlabel">say this on the call</p>
                <ScriptBox script={federalScriptFor(rep, state.name)} />
                <p className="actnote">
                  <Link className="actlink" to={TRACE_PATH}>
                    What H.R. 11301 says, in plain English →
                  </Link>
                </p>
              </div>
            ) : (
              <div className="tabpanel" role="tabpanel">
                {exec && (
                  <div className="fedcards">
                    <div className="fedcard ec">
                      <span className="ecbadge">call first · holds the veto</span>
                      <b className="fedname">{exec.name}</b>
                      <span className="lawmeta">{exec.role}</span>
                      <span className="fedwhy">{exec.note}</span>
                      <div className="fedbtns">
                        {exec.phone && (
                          <a className="callbtn" href={telHref(exec.phone)}>
                            Call {exec.phone}
                          </a>
                        )}
                        <a className="actlink" href={exec.url} rel="noreferrer" target="_blank">
                          Official contact form →
                        </a>
                      </div>
                    </div>
                  </div>
                )}
                <p className="statefirst">{action.context}</p>
                {state.liveBills && state.liveBills.length > 0 && (
                  <>
                    <p className="fedlabel">live {state.name} bills</p>
                    <div className="livebills">
                      {state.liveBills.map((b) => (
                        <a className="livebill" href={b.url} key={b.number} rel="noreferrer" target="_blank">
                          <span className="billnum">{b.number}</span>
                          <span className="livebilltitle">{b.title}</span>
                          <span className="livebillstatus">{b.status}</span>
                        </a>
                      ))}
                    </div>
                  </>
                )}

                <p className="fedlabel">your {state.name} lawmakers</p>
                {lawmakers.length > 0 ? (
                  <div className="lawmakers">
                    {lawmakers.map((lawmaker) => (
                      <a
                        className="lawcard"
                        href={lawmaker.phone ? telHref(lawmaker.phone) : (lawmaker.url ?? action.targetUrl)}
                        key={`${lawmaker.id}-${lawmaker.chamber}`}
                        rel={lawmaker.phone ? undefined : "noreferrer"}
                        target={lawmaker.phone ? undefined : "_blank"}
                      >
                        <b className="lawname">{lawmaker.name}</b>
                        <span className="lawmeta">
                          {lawmaker.chamberName}
                          {lawmaker.district ? ` · district ${lawmaker.district}` : ""}
                        </span>
                        <span className="lawcall">
                          {lawmaker.phone ? `Call ${lawmaker.phone} →` : "Official page →"}
                        </span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <button
                    className="targetbtn"
                    disabled={lookupStatus === "locating" || lookupStatus === "loading"}
                    onClick={findExactLawmakers}
                    type="button"
                  >
                    {lookupButtonLabel(lookupStatus)}
                  </button>
                )}
                {lawmakers.length > 0 && (
                  <button
                    className="fedpick"
                    disabled={lookupStatus === "locating" || lookupStatus === "loading"}
                    onClick={findExactLawmakers}
                    type="button"
                  >
                    {lookupStatus === "locating" || lookupStatus === "loading"
                      ? lookupButtonLabel(lookupStatus)
                      : "Wrong district? Use exact browser location →"}
                  </button>
                )}
                {lookupError && <p className="actnote errorline">{lookupError}</p>}
                <p className="actfallback">
                  <a className="actlink" href={action.targetUrl} rel="noreferrer" target="_blank">
                    Prefer not to share location? Use the official {state.name} lookup →
                  </a>
                </p>
                <p className="actnote">
                  Your browser asks first. RTI uses your location once to find public state
                  lawmakers and does not save it.
                </p>
                <p className="fedlabel">say this on the call</p>
                <ScriptBox script={action.script} />
              </div>
            )}
            <p className="actnote">
              Use this as a call script, not a copy-paste blast. If the office is closed, leave it
              as a voicemail.
            </p>
          </div>

          <div className="actstep actnode">
            <span className="actdot">3</span>
            <p className="actk">mark it done</p>
            <div className="confirm">
              <button
                className="confirmbtn"
                disabled={Boolean(logged || logging)}
                onClick={() => void log("call")}
              >
                {logging === "call" ? "logging…" : "✓ I called"}
              </button>
              <button
                className="confirmbtn"
                disabled={Boolean(logged || logging)}
                onClick={() => void log("voicemail")}
              >
                {logging === "voicemail" ? "logging…" : "✓ I left a voicemail"}
              </button>
              <button
                className="confirmbtn"
                disabled={Boolean(logged || logging)}
                onClick={() => void log("email_fallback")}
              >
                {logging === "email_fallback" ? "logging…" : "✓ I used email"}
              </button>
            </div>
            {error && <p className="confirmed errorline">{error}</p>}
            {logged && (
              <p className="confirmed">
                logged{logged.source === "local" ? " on this browser" : ""} · your action{" "}
                <b>#{logged.rank.toLocaleString()}</b>. Thank you for adding your voice. Tell a
                friend and the count climbs.
              </p>
            )}
          </div>
        </div>

        <ActionSignup stateKey={abbr} stateName={state.name} />

        <Link className="guidecard wide actguide" to={GUIDE_PATH}>
          <span className="guidecardk">→ second action</span>
          <b className="guidecardhead">Save the weights.</b>
          <span className="guidecardbody">
            Keep a verified offline copy of open models you are licensed to use.
          </span>
          <span className="actlink">Open the guide →</span>
        </Link>

        <details className="secondary">
          <summary>why this recommendation + sources</summary>
          <div className="secondarybody">
            <p className="actk" style={{ marginTop: 16 }}>the ask</p>
            <p className="rv">{action.ask}</p>
            <p className="actk" style={{ marginTop: 16 }}>official contacts</p>
            <div className="linkgrid">
              {state.contacts.map((c) => (
                <a className="sourcelink" href={c.url} key={c.label} rel="noreferrer" target="_blank">
                  <b>{c.label}</b>
                  <span>{c.note}</span>
                </a>
              ))}
            </div>
            <p className="actk" style={{ marginTop: 16 }}>
              sources · checked {state.verifiedAt}
            </p>
            <div className="linkgrid">
              {state.sources.map((s) =>
                s.url ? (
                  <a className="sourcelink" href={s.url} key={s.label} rel="noreferrer" target="_blank">
                    <b>{s.label}</b>
                    <span>{s.note}</span>
                  </a>
                ) : (
                  <div className="sourcelink" key={s.label}>
                    <b>{s.label}</b>
                    <span>{s.note}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </details>

        <Link className="actback" to="/#top">
          ← change state
        </Link>
        {freshness && <p className="actnote datafreshness">{formatCivicDataFreshness(freshness)}</p>}
      </main>
    </div>
  );
}

function ActHeader() {
  return (
    <header className="actbar pad">
      <Link to="/" className="brandmini">
        <img className="glyph" src="/rti-logo.png" alt="" />
        <span>Right to Intelligence</span>
      </Link>
      <Link to="/#top" className="actbarlink">
        Change state
      </Link>
    </header>
  );
}

function lookupButtonLabel(status: LookupStatus) {
  if (status === "locating") return "asking browser...";
  if (status === "loading") return "finding lawmakers...";
  if (status === "ready") return "Exact offices found";
  return "Use my location →";
}

function geoErrorMessage(error: GeolocationPositionError) {
  if (error.code === error.PERMISSION_DENIED) {
    return "Location was not shared. Use the official lookup instead.";
  }
  if (error.code === error.TIMEOUT) {
    return "Location took too long. Try again or use the official lookup instead.";
  }
  return "Could not get location. Use the official lookup instead.";
}

function lookupErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "";
  if (message === "worker_not_running") {
    return "Exact lookup runs through the Cloudflare Worker, so this Vite preview cannot call it. Use the official lookup for now.";
  }
  if (message === "no_state_lawmakers_found") {
    return "No exact state lawmakers came back. Use the official lookup instead.";
  }
  return "Could not find exact offices yet. Use the official lookup instead.";
}
