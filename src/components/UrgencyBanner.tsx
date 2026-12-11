import { Link } from "react-router-dom";
import { TRACE_PATH } from "../data/pageMeta";
import { URGENCY_BANNER } from "../data/traceAct";

// Each group holds the items three times so one group is wider than any screen.
const ITEMS = [...URGENCY_BANNER.items, ...URGENCY_BANNER.items, ...URGENCY_BANNER.items];
const FIRST_PASS = URGENCY_BANNER.items.length;

// Green ticker under the homepage nav; the whole bar links to the bill page.
// The track holds two identical groups and slides by exactly one group (-50%),
// so the loop has no seam.
export default function UrgencyBanner() {
  return (
    <Link className="urgency" to={TRACE_PATH} aria-label={URGENCY_BANNER.ariaLabel}>
      <span className="tickertrack">
        <TickerGroup />
        <TickerGroup hidden />
      </span>
    </Link>
  );
}

function TickerGroup({ hidden }: { hidden?: boolean }) {
  return (
    <span className="tickergroup" aria-hidden={hidden || undefined}>
      {ITEMS.map((text, i) => (
        <span className={`tickeritem${i >= FIRST_PASS ? " repeat" : ""}`} key={i}>
          {text}
        </span>
      ))}
    </span>
  );
}
