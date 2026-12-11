import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import BillCard from "../components/BillCard";
import { ChevIcon } from "../components/icons";
import { InlineEmailCta } from "../components/SignupForm";
import {
  FederalCards,
  HOUSE_LOOKUP_URL,
  ScriptBox,
  ZipForm,
  federalScriptFor,
  scriptRep,
  stateNameFor,
  telHref,
  useFederalLookup,
} from "../components/CallKit";
import { GUIDE_PATH } from "../data/pageMeta";
import { STATE_OPTIONS } from "../data/states";
import {
  KEY_EC_TARGETS,
  RTI_ASKS_TRACE,
  TRACE_CLAUSES,
  TRACE_SOURCES,
  TRACE_SUMMARY,
  TRACE_TIMELINE,
  URGENT_BILLS,
  federalLeadershipScript,
  type UrgentBillItem,
} from "../data/traceAct";
import { saveZip, savedZip } from "../lib/signup";

type Filter = "all" | "federal" | "ny" | "ca" | "other";

const FILTERS: Array<[Filter, string]> = [
  ["all", "All"],
  ["federal", "Federal"],
  ["ny", "NY"],
  ["ca", "CA"],
  ["other", "Other states"],
];

function groupOf(bill: UrgentBillItem): Filter {
  if (bill.jurisdiction.startsWith("Federal")) return "federal";
  if (bill.jurisdiction.startsWith("New York")) return "ny";
  if (bill.jurisdiction.startsWith("California")) return "ca";
  return "other";
}

const STATE_PICKS = [...STATE_OPTIONS, ["DC", "Washington, DC"] as const].sort((a, b) =>
  a[1].localeCompare(b[1]),
);

export default function TraceAct() {
  const [moreBluf, setMoreBluf] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const bills = useMemo(
    () => URGENT_BILLS.filter((b) => filter === "all" || groupOf(b) === filter),
    [filter],
  );
  const shownBluf = moreBluf ? TRACE_SUMMARY.bluf : TRACE_SUMMARY.bluf.slice(0, 2);

  return (
    <>
      <Nav />
      <main className="doc">
        <header className="dochero pad">
          <div className="docinner">
            <p className="idx">→ federal alert · verified dec 10, 2026</p>
            <h1 className="doctitle">H.R. 11301: what it says and who to call.</h1>
            <dl className="factrow">
              <div>
                <dt>introduced</dt>
                <dd>{TRACE_SUMMARY.introducedDate}</dd>
              </div>
              <div>
                <dt>committee</dt>
                <dd>{TRACE_SUMMARY.committee}</dd>
              </div>
              <div>
                <dt>sponsors</dt>
                <dd>{TRACE_SUMMARY.sponsors}</dd>
              </div>
            </dl>
            <ul className="bluf">
              {shownBluf.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <button
              className="billtoggle"
              type="button"
              aria-expanded={moreBluf}
              onClick={() => setMoreBluf((v) => !v)}
            >
              {moreBluf ? "Show less" : `${TRACE_SUMMARY.bluf.length - 2} more key points`}
            </button>
            <div className="docacts">
              <a className="cta" href="#call-congress">
                Call your Rep →
              </a>
              <a className="docjump" href="#bills">
                See all {URGENT_BILLS.length} bills ↓
              </a>
            </div>
          </div>
        </header>

        <CallCongress />

        <section className="docsec pad" id="bills">
          <div className="docinner">
            <p className="idx">→ every bill we are tracking</p>
            <h2 className="dochead">Federal and state bills, one line each.</h2>
            <p className="docbody">
              Tap a bill for what it means and what to do. Tap again inside for the exact text.
            </p>
            <div className="pills" role="tablist" aria-label="Filter bills">
              {FILTERS.map(([key, label]) => {
                const count =
                  key === "all" ? URGENT_BILLS.length : URGENT_BILLS.filter((b) => groupOf(b) === key).length;
                return (
                  <button
                    className={`pill${filter === key ? " on" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={filter === key}
                    key={key}
                    onClick={() => setFilter(key)}
                  >
                    {label} <span className="pillcount">{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="billlist">
              {bills.map((bill) => (
                <BillCard bill={bill} key={bill.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="docsec pad">
          <div className="docinner">
            <p className="idx">→ action 2</p>
            <h2 className="dochead">Called? Now keep a copy.</h2>
            <Link className="guidecard wide" to={GUIDE_PATH}>
              <b className="guidecardhead">Save the weights.</b>
              <span className="guidecardbody">
                The bill does not ban models already on your drive. Keep a verified offline copy of
                open models you are licensed to use, starting with a drive from about $35.
              </span>
              <span className="actlink">Open the guide →</span>
            </Link>
            <InlineEmailCta
              title="Get a heads-up when the next vote is close."
              lede="Drop your email. Then pick your state and ZIP, and we show your exact reps."
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function CallCongress() {
  const [stateKey, setStateKey] = useState("");
  const [lookup, run] = useFederalLookup();
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [initialZip] = useState(() => savedZip());

  useEffect(() => {
    if (initialZip) run(initialZip);
  }, [initialZip, run]);

  const result = lookup.status === "ready" ? lookup.result : null;
  const rep = result ? scriptRep(result, pickedId) : undefined;
  const stateName = stateNameFor(rep?.state ?? result?.stateKey ?? (stateKey || result?.house[0]?.state));

  return (
    <section className="docsec callsec pad" id="call-congress">
      <div className="docinner">
        <p className="idx">→ call congress · about 2 minutes</p>
        <h2 className="dochead">Call your US Representative.</h2>
        <p className="docbody">
          Enter your ZIP. We show your exact Rep, flag them if they sit on House Energy &amp; Commerce,
          and give you a script that takes under a minute to read.
        </p>

        <ZipForm
          initialZip={initialZip}
          busy={lookup.status === "loading"}
          onZip={(zip) => {
            setPickedId(null);
            saveZip(zip);
            run(zip, stateKey || undefined);
          }}
        >
          <div className="picker zipstate">
            <select
              aria-label="Your state (optional)"
              value={stateKey}
              onChange={(e) => setStateKey(e.target.value)}
            >
              <option value="">State (optional)</option>
              {STATE_PICKS.map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
            <span className="chev">
              <ChevIcon />
            </span>
          </div>
        </ZipForm>

        {lookup.status === "loading" && <p className="actnote">Finding your offices for {lookup.zip}…</p>}
        {lookup.status === "failed" && (
          <p className="actnote errorline">
            {lookup.error}{" "}
            <a className="actlink" href={HOUSE_LOOKUP_URL} rel="noreferrer" target="_blank">
              Official House lookup →
            </a>
          </p>
        )}

        {result ? (
          <>
            <FederalCards result={result} pickedId={rep?.id ?? null} onPick={setPickedId} />
            <p className="fedlabel">say this on the call</p>
            <ScriptBox script={federalScriptFor(rep, stateName)} />
            <p className="actnote">
              {rep?.energyAndCommerce
                ? "Your Rep sits on Energy & Commerce, so this script asks them to oppose it in committee."
                : "Read it as written or in your own words. Closed office? Leave it as a voicemail."}
            </p>
          </>
        ) : (
          <p className="actnote">
            Your script shows up here once we find your Rep. RTI does not store your ZIP; your
            browser remembers it so you only type it once.{" "}
            <a className="actlink" href={HOUSE_LOOKUP_URL} rel="noreferrer" target="_blank">
              No ZIP? Use house.gov →
            </a>
          </p>
        )}

        <div className="drawers">
          <LeadersDrawer stateName={result ? stateName : undefined} />

          <details className="secondary">
            <summary>H.R. 11301 timeline + what RTI asks</summary>
            <div className="secondarybody">
              <p className="rv">{TRACE_SUMMARY.statusLabel}</p>
              <ol className="timeline">
                {TRACE_TIMELINE.map((t) => (
                  <li className={`tl ${t.status}`} key={t.title}>
                    <span className="tldate">{t.date}</span>
                    <b className="tltitle">{t.title}</b>
                    <span className="tldetail">{t.detail}</span>
                  </li>
                ))}
              </ol>
              <p className="fedlabel">what RTI asks Congress</p>
              <ul className="asks">
                {RTI_ASKS_TRACE.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </details>

          <details className="secondary">
            <summary>The exact text, clause by clause ({TRACE_CLAUSES.length})</summary>
            <div className="secondarybody">
              {TRACE_CLAUSES.map((c) => (
                <details className="clausedrawer" key={c.section}>
                  <summary>
                    <span className="clausesec">{c.section}</span> {c.heading}
                  </summary>
                  <p className="rv">{c.plainMeaning}</p>
                  <blockquote className="clause">
                    <p className="clausequote">“{c.quote}”</p>
                  </blockquote>
                </details>
              ))}
            </div>
          </details>

          <details className="secondary">
            <summary>Primary sources ({TRACE_SOURCES.length})</summary>
            <div className="secondarybody">
              <p className="rv">{TRACE_SUMMARY.provenanceNote}</p>
              <div className="sourcestack">
                {TRACE_SOURCES.map((s) => (
                  <a className="sourcelink" href={s.url} key={s.url} rel="noreferrer" target="_blank">
                    <b>{s.label} →</b>
                    <span>
                      {s.date} · {s.note}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

function LeadersDrawer({ stateName }: { stateName?: string }) {
  const [picked, setPicked] = useState(KEY_EC_TARGETS[0].name);
  return (
    <details className="secondary">
      <summary>Highest-impact committee leaders ({KEY_EC_TARGETS.length})</summary>
      <div className="secondarybody">
        <p className="rv">
          These offices decide whether a reintroduced TRACE Act gets a hearing. Called your own Rep?
          These are the next calls.
        </p>
        <div className="leaders">
          {KEY_EC_TARGETS.map((t) => (
            <div className={`leader${picked === t.name ? " on" : ""}`} key={t.name}>
              <b className="fedname">
                {t.name} <span className="lawmeta">{t.partyStateDistrict}</span>
              </b>
              <span className="lawmeta">{t.role}</span>
              <span className="fedwhy">{t.whyItMatters}</span>
              <div className="fedbtns">
                <a className="callbtn" href={telHref(t.phone)}>
                  Call {t.phone}
                </a>
                <a className="actlink" href={t.contactUrl} rel="noreferrer" target="_blank">
                  Contact page →
                </a>
              </div>
              <button
                className={`fedpick${picked === t.name ? " on" : ""}`}
                type="button"
                aria-pressed={picked === t.name}
                onClick={() => setPicked(t.name)}
              >
                {picked === t.name ? "script below is for this office ✓" : "use this office in the script"}
              </button>
            </div>
          ))}
        </div>
        <p className="fedlabel">leadership script</p>
        <ScriptBox script={federalLeadershipScript(picked, stateName)} />
      </div>
    </details>
  );
}
