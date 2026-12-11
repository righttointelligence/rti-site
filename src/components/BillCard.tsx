import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BILLS_PATH, TRACE_PATH } from "../data/pageMeta";
import type { UrgentBillItem } from "../data/traceAct";
import { abbrForSlug } from "../lib/stateSlug";
import { useSignup } from "./SignupForm";

const TRACE_ID = "hr-11301-trace";

// One bill, three levels deep. Level 1 is always visible: where, when, what.
// Level 2 (one tap): plain meaning plus the action to take now.
// Level 3 (one more tap, full tracker only): exact quoted text and sources.
export default function BillCard({ bill, deep = true }: { bill: UrgentBillItem; deep?: boolean }) {
  const { hash } = useLocation();
  const { launch } = useSignup();
  const [open, setOpen] = useState(hash === `#${bill.id}`);
  const [text, setText] = useState(false);
  const stateKey = bill.stateSlug ? (abbrForSlug(bill.stateSlug) ?? undefined) : undefined;
  const isTrace = bill.id === TRACE_ID;

  return (
    <article className={`billcard${open ? " open" : ""}`} id={bill.id}>
      <div className="billtags">
        <span className="billjur">{bill.jurisdiction}</span>
        <span className="billdue">{bill.urgencyBadge}</span>
      </div>
      <h3 className="billname">
        <span className="billnum">{bill.billNumber}</span> {bill.name}
      </h3>
      <p className="billone">{bill.level1OneLiner}</p>
      <button
        className="billtoggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Show less" : "What it does"}
      </button>

      {open && (
        <div className="billl2">
          <ul className="billmeaning">
            {bill.level2PlainMeaning.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="billdeadline">
            <b>Deadline:</b> {bill.deadlineDate}
          </p>
          <div className="billdo">
            <p className="billdok">what you can do right now</p>
            <p className="billdotext">{bill.level2WhatYouCanDo}</p>
            <button
              className="cta billcta"
              type="button"
              onClick={() => launch({ stateKey, targetTab: stateKey ? "state" : "federal" })}
            >
              {bill.ctaLabel} →
            </button>
            {isTrace && (
              <Link className="billsign" to={TRACE_PATH}>
                Read H.R. 11301 →
              </Link>
            )}
          </div>

          {deep ? (
            <>
              <button
                className="billtoggle sub"
                type="button"
                aria-expanded={text}
                onClick={() => setText((v) => !v)}
              >
                {text ? "Hide bill text" : "Exact text and sources"}
              </button>
              {text && (
                <div className="billl3">
                  {bill.level3Clauses.map((c) => (
                    <blockquote className="clause" key={c.section}>
                      <p className="clausesec">{c.section}</p>
                      <p className="clausequote">“{c.quote}”</p>
                    </blockquote>
                  ))}
                  <div className="billsources">
                    {bill.level3Sources.map((s) => (
                      <a className="sourcelink" href={s.url} key={s.url} rel="noreferrer" target="_blank">
                        <b>{s.label} →</b>
                        <span>{s.date}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <Link
              className="actlink billmore"
              to={isTrace ? TRACE_PATH : `${BILLS_PATH}#${bill.id}`}
            >
              Read bill text and sources →
            </Link>
          )}
        </div>
      )}
    </article>
  );
}
