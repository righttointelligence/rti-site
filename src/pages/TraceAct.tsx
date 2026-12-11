import { useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { InlineEmailCta, useSignup } from "../components/SignupForm";
import { ScriptBox, telHref } from "../components/CallKit";
import { BILLS_PATH, GUIDE_PATH } from "../data/pageMeta";
import {
  KEY_EC_TARGETS,
  RTI_ASKS_TRACE,
  TRACE_CLAUSES,
  TRACE_SOURCES,
  TRACE_SUMMARY,
  TRACE_TIMELINE,
  federalLeadershipScript,
} from "../data/traceAct";

// H.R. 11301 only. Every "Take action" runs the email signup modal, which
// ends on /action/:state with the user's US Rep and the federal script loaded.
export default function TraceAct() {
  const { launch } = useSignup();
  const [moreBluf, setMoreBluf] = useState(false);
  const shownBluf = moreBluf ? TRACE_SUMMARY.bluf : TRACE_SUMMARY.bluf.slice(0, 2);

  return (
    <>
      <Nav />
      <main className="doc">
        <header className="dochero pad">
          <div className="docinner">
            <p className="idx">→ federal alert · verified dec 10, 2026</p>
            <h1 className="doctitle">H.R. 11301: what it says and how to act.</h1>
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
              <button className="cta" type="button" onClick={() => launch({ targetTab: "federal" })}>
                Take action →
              </button>
              <a className="docjump" href="#details">
                What the bill says ↓
              </a>
            </div>
          </div>
        </header>

        <section className="docsec callsec pad" id="take-action">
          <div className="docinner">
            <p className="idx">→ take action</p>
            <h2 className="dochead">Sign, then call your US Rep.</h2>
            <InlineEmailCta title="Start with your email." button="Take action →" targetTab="federal" />
          </div>
        </section>

        <section className="docsec pad" id="save-weights">
          <div className="docinner">
            <p className="idx">→ offline backup</p>
            <h2 className="dochead">Keep your own copy of open weights.</h2>
            <p className="docbody">
              Calling Congress fights the bill. Keeping an offline copy of the open models you are
              licensed to use protects your work today, whatever happens next.
            </p>
            <p className="docbody">
              A starter 500 GB drive costs about $35 to $52. A 1 TB drive ($68 to $120) is a tight
              fit for DeepSeek-V4.1-Flash-1017, Qwen4-35B-A3B-FP8, and GLM-5.3-Flash; a 2 TB drive
              ($121 to $133) fits all three comfortably with room for more.
            </p>
            <div className="docacts">
              <Link className="cta" to={GUIDE_PATH}>
                Open the Save the Weights guide →
              </Link>
            </div>
          </div>
        </section>

        <section className="docsec pad" id="details">
          <div className="docinner">
            <p className="idx">→ inside the bill</p>
            <h2 className="dochead">What the bill says, and who decides.</h2>
            <div className="drawers">
              <LeadersDrawer />

              <details className="secondary">
                <summary>Timeline and what RTI asks</summary>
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
                <summary>Exact bill text ({TRACE_CLAUSES.length})</summary>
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
                <summary>Sources ({TRACE_SOURCES.length})</summary>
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
            <div className="docacts">
              <Link className="actlink" to={GUIDE_PATH}>
                Save the Weights guide →
              </Link>
              <Link className="actlink" to={BILLS_PATH}>
                See all tracked bills →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function LeadersDrawer() {
  const [picked, setPicked] = useState(KEY_EC_TARGETS[0].name);
  return (
    <details className="secondary">
      <summary>Key committee leaders ({KEY_EC_TARGETS.length})</summary>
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
        <ScriptBox script={federalLeadershipScript(picked)} />
      </div>
    </details>
  );
}
