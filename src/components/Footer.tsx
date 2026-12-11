import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BILLS_PATH, GUIDE_PATH, TRACE_PATH } from "../data/pageMeta";
import {
  fetchCivicDataFreshness,
  formatCivicDataFreshness,
  type CivicDataFreshness,
} from "../lib/civicDataFreshness";

export default function Footer() {
  const [freshness, setFreshness] = useState<CivicDataFreshness | null>(null);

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

  return (
    <footer className="pad">
      <div className="footlinks">
        <Link to={TRACE_PATH}>H.R. 11301</Link>
        <Link to={BILLS_PATH}>All Bills</Link>
        <Link to={GUIDE_PATH}>Save the Weights</Link>
        <Link to="/stats">Stats</Link>
        <Link to="/privacy">Privacy</Link>
      </div>
      <p className="fine">
        Right to Intelligence · not legal advice. Every bill and state pack links its official
        sources with the date we checked them.
      </p>
      {freshness && <p className="fine">{formatCivicDataFreshness(freshness)}</p>}
      <img className="glyph footglyph" src="/rti-logo-small.webp" alt="" />
    </footer>
  );
}
