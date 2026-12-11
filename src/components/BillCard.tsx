import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { TRACE_PATH } from "../data/pageMeta";
import type { UrgentBillItem } from "../data/traceAct";
import { abbrForSlug } from "../lib/stateSlug";
import { useSignup } from "./SignupForm";

// One bill, three levels deep. Level 1 is always visible: where, when, what.
// Level 2 (one tap): plain meaning plus the action to take now.
// Level 3 (one more tap, full tracker only): exact quoted text and sources.
export default function BillCard({ bill, deep = true }: { bill: UrgentBillItem; deep?: boolean }) {
  const { pathname, hash } = useLocation();
  const { launch } = useSignup();
  const [open, setOpen] = useState(hash === `#${bill.id}`);
  const [text, setText] = useState(false);
  const stateKey = bill.stateSlug ? (abbrForSlug(bill.stateSlug) ?? undefined) : undefined;
  const ctaTo = bill.ctaHref.startsWith("#") ? `${TRACE_PATH}${bill.ctaHref}` : bill.ctaHref;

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
        {open ? "Hide details" : "What does this mean?"}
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
            <Link
              className="cta billcta"
              to={ctaTo}
              onClick={() => {
                if (ctaTo.startsWith(`${pathname}#`)) {
                  document.getElementById(ctaTo.split("#")[1])?.scrollIntoView();
                }
              }}
            >
              {bill.ctaLabel} →
            </Link>
            <button className="billsign" type="button" onClick={() => launch({ stateKey })}>
              or sign, and we find your reps by ZIP →
            </button>
          </div>

          {deep ? (
            <>
              <button
                className="billtoggle sub"
                type="button"
                aria-expanded={text}
                onClick={() => setText((v) => !v)}
              >
                {text ? "Hide the exact text" : "Read the exact text + sources"}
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
            <Link className="actlink billmore" to={`${TRACE_PATH}#${bill.id}`}>
              Exact text + sources →
            </Link>
          )}
        </div>
      )}
    </article>
  );
}
