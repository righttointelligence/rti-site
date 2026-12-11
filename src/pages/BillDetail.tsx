import { Link, Navigate, useParams } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { InlineEmailCta, useSignup } from "../components/SignupForm";
import { BILLS_PATH, GUIDE_PATH, TRACE_PATH } from "../data/pageMeta";
import { URGENT_BILLS, billPath } from "../data/traceAct";
import { abbrForSlug } from "../lib/stateSlug";

// One page per tracked bill. H.R. 11301 keeps its own page at TRACE_PATH.
export default function BillDetail() {
  const { id } = useParams();
  const { launch } = useSignup();
  const bill = URGENT_BILLS.find((b) => b.id === id);

  if (bill && billPath(bill) === TRACE_PATH) return <Navigate to={TRACE_PATH} replace />;

  if (!bill) {
    return (
      <>
        <Nav />
        <main className="doc">
          <header className="dochero pad">
            <div className="docinner">
              <h1 className="doctitle">Bill not found.</h1>
              <p className="docbody">We are not tracking a bill at this address.</p>
              <Link className="actlink" to={BILLS_PATH}>
                ← All bills
              </Link>
            </div>
          </header>
        </main>
        <Footer />
      </>
    );
  }

  const stateKey = bill.stateSlug ? (abbrForSlug(bill.stateSlug) ?? undefined) : undefined;
  const targetTab = stateKey ? "state" : "federal";

  return (
    <>
      <Nav />
      <main className="doc">
        <header className="dochero pad">
          <div className="docinner">
            <Link className="actlink docback" to={BILLS_PATH}>
              ← All bills
            </Link>
            <p className="idx">
              → {bill.jurisdiction} · {bill.urgencyBadge}
            </p>
            <h1 className="doctitle billtitle">
              {bill.billNumber}: {bill.name}
            </h1>
            <dl className="factrow">
              <div>
                <dt>status</dt>
                <dd>{bill.status}</dd>
              </div>
              <div>
                <dt>deadline</dt>
                <dd>{bill.deadlineDate}</dd>
              </div>
              <div>
                <dt>jurisdiction</dt>
                <dd>{bill.jurisdiction}</dd>
              </div>
            </dl>
            <p className="fedlabel">what it does</p>
            <p className="whybody">{bill.level1OneLiner}</p>
            <ul className="bluf">
              {bill.level2PlainMeaning.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="docacts">
              <button className="cta" type="button" onClick={() => launch({ stateKey, targetTab })}>
                Take action →
              </button>
              <a className="docjump" href="#why">
                Why it hurts open models ↓
              </a>
            </div>
          </div>
        </header>

        <section className="docsec pad" id="why">
          <div className="docinner">
            <p className="idx">→ the problem</p>
            <h2 className="dochead">Why this hurts open models.</h2>
            <p className="whybody">{bill.whyItHurtsOpenModels}</p>
          </div>
        </section>

        <section className="docsec callsec pad" id="take-action">
          <div className="docinner">
            <InlineEmailCta
              title="Take action."
              button="Take action →"
              stateKey={stateKey}
              targetTab={stateKey ? "state" : "federal"}
            />
          </div>
        </section>

        <section className="docsec pad" id="details">
          <div className="docinner">
            <p className="idx">→ inside the bill</p>
            <h2 className="dochead">What the bill says.</h2>
            <div className="drawers">
              <details className="secondary">
                <summary>Exact bill text ({bill.level3Clauses.length})</summary>
                <div className="secondarybody">
                  {bill.level3Clauses.map((c) => (
                    <blockquote className="clause" key={c.section}>
                      <p className="clausesec">{c.section}</p>
                      <p className="clausequote">“{c.quote}”</p>
                    </blockquote>
                  ))}
                </div>
              </details>

              <details className="secondary">
                <summary>Sources ({bill.level3Sources.length})</summary>
                <div className="secondarybody">
                  <div className="sourcestack">
                    {bill.level3Sources.map((s) => (
                      <a className="sourcelink" href={s.url} key={s.url} rel="noreferrer" target="_blank">
                        <b>{s.label} →</b>
                        <span>{s.date}</span>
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
                ← All bills
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
