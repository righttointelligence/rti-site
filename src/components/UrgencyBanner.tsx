import { Link } from "react-router-dom";
import { GUIDE_PATH, TRACE_PATH } from "../data/pageMeta";
import { URGENCY_BANNER } from "../data/traceAct";

// Federal alert strip under the homepage nav: what happened, what is at
// stake, and the two things to do about it.
export default function UrgencyBanner() {
  return (
    <aside className="urgency pad" aria-label="Federal alert">
      <div className="urgencyinner">
        <p className="urgencyeyebrow">
          <span className="livedot" /> {URGENCY_BANNER.eyebrow}
        </p>
        <p className="urgencyhead">{URGENCY_BANNER.headline}</p>
        <p className="urgencysub">{URGENCY_BANNER.subline}</p>
        <div className="urgencyacts">
          <Link className="urgencybtn primary" to={`${TRACE_PATH}#call-congress`}>
            {URGENCY_BANNER.primaryCta} →
          </Link>
          <Link className="urgencybtn" to={GUIDE_PATH}>
            Save the weights →
          </Link>
        </div>
      </div>
    </aside>
  );
}
