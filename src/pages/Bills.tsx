import { useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import BillCard from "../components/BillCard";
import { InlineEmailCta } from "../components/SignupForm";
import { GUIDE_PATH, TRACE_PATH } from "../data/pageMeta";
import { URGENT_BILLS, type UrgentBillItem } from "../data/traceAct";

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
            <p className="docbody">Active federal and state bills affecting open-weight AI models, with deadlines.</p>
            <Link className="guidecard" to={TRACE_PATH}>
              <span className="guidecardk">→ most urgent</span>
              <b className="guidecardhead">H.R. 11301, the TRACE Act.</b>
              <span className="guidecardbody">
                New federal bill puts ID and registration checks on covered open AI models. Read
                what it says and take action.
              </span>
              <span className="actlink">Open the H.R. 11301 page →</span>
            </Link>
          </div>
        </header>

        <section className="docsec pad" id="bills">
          <div className="docinner">
            <p className="idx">→ every bill we are tracking</p>
            <h2 className="dochead">Federal and state bills.</h2>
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
              {bills.map((bill) => (
                <BillCard bill={bill} key={bill.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="docsec pad">
          <div className="docinner">
            <InlineEmailCta
              idx="→ take action"
              title="Get a heads-up when the next vote is close."
              lede="Add your email. We find your lawmakers and give you a short call script."
            />
            <Link className="guidecard wide" to={GUIDE_PATH}>
              <span className="guidecardk">→ offline backup</span>
              <b className="guidecardhead">Save the weights.</b>
              <span className="guidecardbody">
                Keep a verified offline copy of open models you are licensed to use. A starter drive
                costs about $35.
              </span>
              <span className="actlink">Open the guide →</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
