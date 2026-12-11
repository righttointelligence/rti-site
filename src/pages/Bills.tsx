import { useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { InlineEmailCta } from "../components/SignupForm";
import { GUIDE_PATH } from "../data/pageMeta";
import { URGENT_BILLS, billPath, type UrgentBillItem } from "../data/traceAct";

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

export default function Bills() {
  const [filter, setFilter] = useState<Filter>("all");
  const bills = URGENT_BILLS.filter((b) => filter === "all" || groupOf(b) === filter);

  return (
    <>
      <Nav />
      <main className="doc">
        <header className="dochero pad">
          <div className="docinner">
            <p className="idx">→ bill tracker · verified dec 10, 2026</p>
            <h1 className="doctitle">Open AI bills and deadlines.</h1>
            <p className="docbody">
              Federal and state bills that affect open AI models, most urgent first. Open any bill to
              see what it does, why it hurts open models, and how to act.
            </p>
          </div>
        </header>

        <section className="docsec pad" id="bills">
          <div className="docinner">
            <div className="pills" role="tablist" aria-label="Filter bills">
              {FILTERS.map(([key, label]) => (
                <button
                  className={`pill${filter === key ? " on" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={filter === key}
                  key={key}
                  onClick={() => setFilter(key)}
                >
                  {label}{" "}
                  <span className="pillcount">
                    {key === "all" ? URGENT_BILLS.length : URGENT_BILLS.filter((b) => groupOf(b) === key).length}
                  </span>
                </button>
              ))}
            </div>
            <div className="billlist">
              {bills.map((bill) => {
                const top = bill === URGENT_BILLS[0];
                return (
                  <Link className={`billcard${top ? " top" : ""}`} to={billPath(bill)} key={bill.id}>
                    <span className="billtags">
                      {top && <span className="billdue">MOST URGENT</span>}
                      <span className="billjur">{bill.jurisdiction}</span>
                      <span className={top ? "billjur" : "billdue"}>{bill.urgencyBadge}</span>
                    </span>
                    <h2 className="billname">
                      <span className="billnum">{bill.billNumber}</span> {bill.name}
                    </h2>
                    <p className="billone">{bill.level1OneLiner}</p>
                    <p className="billdeadline">
                      <b>Deadline:</b> {bill.deadlineDate}
                    </p>
                    <span className="actlink billmore">Read bill →</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="docsec pad">
          <div className="docinner">
            <InlineEmailCta title="Take action." button="Take action →" />
            <Link className="guidecard wide" to={GUIDE_PATH}>
              <span className="guidecardk">→ offline backup</span>
              <b className="guidecardhead">Save the weights.</b>
              <span className="guidecardbody">Keep an offline copy of open models.</span>
              <span className="actlink">Open guide →</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
