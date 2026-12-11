import { useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { InlineEmailCta } from "../components/SignupForm";
import { CopyButton } from "../components/CallKit";
import { TRACE_PATH } from "../data/pageMeta";
import {
  BUDGET_TIERS,
  DRIVE_GUIDE_INTRO,
  DRIVE_PICKS,
  ENCLOSURE_PICKS,
  FILESYSTEM_AND_SPLITTING,
  FOLDER_LAYOUT,
  GUIDE_HERO,
  MODEL_LADDER,
  PRIORITY_BASE_PICKS,
  SMR_WARNING,
  STEP_BY_STEP,
  TORRENT_INDEXES,
  WHY_ORIGINALS,
  type BudgetTier,
  type PriorityBasePick,
} from "../data/saveWeightsGuide";

const JUMPS: Array<[string, string]> = [
  ["#budget", "Budget"],
  ["#bases", "Models"],
  ["#steps", "Steps"],
  ["#deep-dive", "Deep dive"],
  ["#act", "Take action"],
];

const TOP_PICK: BudgetTier["id"] = "tier-1tb";

export default function SaveWeights() {
  return (
    <>
      <Nav />
      <main className="doc guide">
        <header className="dochero pad">
          <div className="docinner">
            <p className="idx">{GUIDE_HERO.eyebrow}</p>
            <h1 className="doctitle">{GUIDE_HERO.title}</h1>
            <p className="doclede">{GUIDE_HERO.lede}</p>
            <div className="lawbox">
              <p className="lawboxk">lawful ownership</p>
              <p>{GUIDE_HERO.principleBox}</p>
            </div>
            <nav className="pills jumps" aria-label="Jump to a section">
              {JUMPS.map(([href, label]) => (
                <a className="pill" href={href} key={href}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <BudgetPicker />

        <section className="docsec pad" id="bases">
          <div className="docinner">
            <p className="idx">→ 02 / save these first</p>
            <h2 className="dochead">Four training bases, in priority order.</h2>
            <p className="docbody">Tap a model for why it matters, its exact version, and its license.</p>
            <div className="basegrid">
              {PRIORITY_BASE_PICKS.map((pick) => (
                <BaseCard pick={pick} key={pick.rank} />
              ))}
            </div>
          </div>
        </section>

        <section className="docsec pad" id="steps">
          <div className="docinner">
            <p className="idx">→ 03 / step by step</p>
            <h2 className="dochead">Download, verify, run offline, back up, seed.</h2>
            <div className="acttrack guidetrack">
              {STEP_BY_STEP.map((step) => (
                <div className="actnode" key={step.number}>
                  <span className="actdot">{step.number}</span>
                  <h3 className="stepname">{step.title}</h3>
                  <p className="stepsum">{step.summary}</p>
                  {step.commands?.map((c) => (
                    <CodeBlock code={c.code} label={c.label} key={c.label} />
                  ))}
                  {step.notes.length > 0 && (
                    <details className="stepnotes">
                      <summary>
                        {step.notes.length} more {step.notes.length === 1 ? "note" : "notes"}
                      </summary>
                      <ul>
                        {step.notes.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="docsec pad" id="deep-dive">
          <div className="docinner">
            <p className="idx">→ 04 / deep dive</p>
            <h2 className="dochead">The details, when you want them.</h2>
            <p className="docbody">Every drawer is closed until you open it.</p>
            <div className="drawers">
              <details className="secondary">
                <summary>A. Size of every model class: original, Q8_0, Q4</summary>
                <div className="secondarybody">
                  <ModelLadder />
                </div>
              </details>

              <details className="secondary">
                <summary>B. Why save original weights + a clean folder layout</summary>
                <div className="secondarybody">
                  <p className="rv">
                    <b>{WHY_ORIGINALS.heading}</b>
                  </p>
                  <div className="pointlist">
                    {WHY_ORIGINALS.points.map((p) => (
                      <div className="point" key={p.title}>
                        <b>{p.title}</b>
                        <span>{p.body}</span>
                      </div>
                    ))}
                  </div>
                  <p className="fedlabel">folder layout</p>
                  <CodeBlock code={FOLDER_LAYOUT} label="One folder per repo, untouched" />
                </div>
              </details>

              <details className="secondary">
                <summary>C. Hard drives, CMR vs SMR, and multi-bay enclosures</summary>
                <div className="secondarybody">
                  <p className="rv">{DRIVE_GUIDE_INTRO}</p>
                  <div className="warnbox">
                    <b>{SMR_WARNING.title}</b>
                    <span>{SMR_WARNING.body}</span>
                  </div>
                  <p className="fedlabel">drive picks · prices dec 10, 2026</p>
                  <div className="gearlist">
                    {DRIVE_PICKS.map((d) => (
                      <div className="gear" key={d.model}>
                        <span className="gearcat">{d.category}</span>
                        <b>{d.model}</b>
                        <dl className="gearfacts">
                          <div><dt>capacity</dt><dd>{d.capacity}</dd></div>
                          <div><dt>type</dt><dd>{d.recording}</dd></div>
                          <div><dt>price</dt><dd>{d.priceDec2026}</dd></div>
                          <div><dt>per TB</dt><dd>{d.perTb}</dd></div>
                          <div><dt>warranty</dt><dd>{d.warranty}</dd></div>
                        </dl>
                        <span className="gearverdict">{d.verdict}</span>
                        <a className="actlink" href={d.vendorUrl} rel="noreferrer" target="_blank">
                          {d.vendor} →
                        </a>
                      </div>
                    ))}
                  </div>
                  <p className="fedlabel">multi-bay enclosures</p>
                  <div className="gearlist">
                    {ENCLOSURE_PICKS.map((e) => (
                      <div className="gear" key={e.model}>
                        <b>{e.model}</b>
                        <dl className="gearfacts">
                          <div><dt>bays</dt><dd>{e.bays}</dd></div>
                          <div><dt>link</dt><dd>{e.interface}</dd></div>
                          <div><dt>price</dt><dd>{e.priceDec2026}</dd></div>
                        </dl>
                        <span className="gearverdict">{e.bestFor}</span>
                        <a className="actlink" href={e.url} rel="noreferrer" target="_blank">
                          Product page →
                        </a>
                      </div>
                    ))}
                  </div>
                  <p className="fedlabel">file systems</p>
                  <ul className="asks">
                    {FILESYSTEM_AND_SPLITTING.filesystems.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className="fedlabel">big models across drives</p>
                  <ul className="asks">
                    {FILESYSTEM_AND_SPLITTING.splitting.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </details>

              <details className="secondary">
                <summary>D. Seeding to each other + community torrent indexes</summary>
                <div className="secondarybody">
                  <p className="rv">
                    Byte-identical folders join the same swarm. Step 05 above shows how to make a
                    torrent. These indexes already list model weights:
                  </p>
                  <div className="sourcestack">
                    {TORRENT_INDEXES.map((t) => (
                      <a className="sourcelink" href={t.url} key={t.url} rel="noreferrer" target="_blank">
                        <b>{t.name} →</b>
                        <span>{t.whatItDoes}</span>
                        <span className="caveat">Check: {t.caveat}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="docsec endcta pad" id="act">
          <div className="docinner">
            <InlineEmailCta
              idx="→ 05 / you saved the weights"
              title="Now protect your right to keep them."
              lede="Enter your email. Next you pick your state and ZIP, and we show your exact US Rep and state lawmakers with a short call script."
            />
            <p className="actnote">
              Rather call first?{" "}
              <Link className="actlink" to={`${TRACE_PATH}#call-congress`}>
                Find your US Rep on the H.R. 11301 page →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function BudgetPicker() {
  const [tierId, setTierId] = useState<BudgetTier["id"]>(BUDGET_TIERS[0].id);
  const tier = BUDGET_TIERS.find((t) => t.id === tierId) ?? BUDGET_TIERS[0];
  return (
    <section className="docsec pad" id="budget">
      <div className="docinner">
        <p className="idx">→ 01 / start with your budget</p>
        <h2 className="dochead">What fits on the drive you can afford.</h2>
        <p className="docbody">Pick a budget. Prices and sizes were checked December 10, 2026.</p>
        <div className="tierpills" role="tablist" aria-label="Budget">
          {BUDGET_TIERS.map((t) => (
            <button
              className={`tierpill${t.id === tierId ? " on" : ""}${t.id === TOP_PICK ? " top" : ""}`}
              type="button"
              role="tab"
              aria-selected={t.id === tierId}
              key={t.id}
              onClick={() => setTierId(t.id)}
            >
              <b>{t.badge}</b>
              {t.id === TOP_PICK && <span className="toppick">top pick · DeepSeek V4.1 + Qwen4</span>}
            </button>
          ))}
        </div>

        <div className="tiercard" role="tabpanel" key={tier.id}>
          <h3 className="tiertitle">{tier.title}</h3>
          <dl className="tierfacts">
            <div><dt>price</dt><dd>{tier.budgetRange}</dd></div>
            <div><dt>usable</dt><dd>{tier.usableCapacity}</dd></div>
          </dl>
          <p className="tierbuys">{tier.whatItBuys}</p>
          <a className="actlink" href={tier.priceSource.url} rel="noreferrer" target="_blank">
            Price source: {tier.priceSource.label} →
          </a>
          <p className="fedlabel">save in this order</p>
          <ol className="modellist">
            {tier.models.map((m, i) => (
              <li key={m.repo}>
                <span className="mrank">{String(i + 1).padStart(2, "0")}</span>
                <span className="mrepo">
                  {m.repo}
                  <small>{m.why}</small>
                </span>
                <span className="msize">{m.sizeGb}</span>
              </li>
            ))}
          </ol>
          <p className="tiertotal">
            <span>total</span> <b>{tier.totalSavedGb}</b>
          </p>
          <p className="tiertip">
            <b>Smart tip:</b> {tier.smartTip}
          </p>
        </div>
      </div>
    </section>
  );
}

function BaseCard({ pick }: { pick: PriorityBasePick }) {
  const [open, setOpen] = useState(false);
  const repos = pick.repoId.split(" & ");
  return (
    <article className={`basecard${open ? " open" : ""}`}>
      <span className="baserank">#{pick.rank}</span>
      <h3 className="basename">{pick.model}</h3>
      <div className="billtags">
        <span className="lic permissive">{pick.license}</span>
        <span className="billjur">{pick.originalSizeGb}</span>
      </div>
      <button className="billtoggle" type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? "Hide notes" : "Why this one + version notes"}
      </button>
      {open && (
        <div className="billl2">
          <p className="rv">{pick.whyBase}</p>
          <dl className="tierfacts">
            <div><dt>released</dt><dd>{pick.released}</dd></div>
            <div><dt>precision</dt><dd>{pick.precision}</dd></div>
          </dl>
          {pick.versionNote && (
            <p className="tiertip">
              <b>Version note:</b> {pick.versionNote}
            </p>
          )}
          <p className="baserepos">
            {repos.map((r) => (
              <a className="actlink" href={`https://huggingface.co/${r}`} key={r} rel="noreferrer" target="_blank">
                {r} →
              </a>
            ))}
          </p>
        </div>
      )}
    </article>
  );
}

function ModelLadder() {
  return (
    <table className="ladder">
      <thead>
        <tr>
          <th>size</th>
          <th>model</th>
          <th>license</th>
          <th>original</th>
          <th>Q8_0</th>
          <th>Q4</th>
        </tr>
      </thead>
      <tbody>
        {MODEL_LADDER.map((row) => (
          <tr key={row.repoId}>
            <td data-label="size">
              <b>{row.tier}</b>
            </td>
            <td data-label="model" className="laddermodel">
              <b>{row.model}</b>
              <small>
                {row.repoId} · {row.origin} · {row.format}
              </small>
              <small>{row.benchmarkNote}</small>
              {row.archiveTip && <small className="laddertip">Tip: {row.archiveTip}</small>}
            </td>
            <td data-label="license">
              <span className={`lic ${row.licenseKind}`}>{row.license}</span>
              <small>{row.licenseNote}</small>
            </td>
            <td data-label="original">{row.originalGb}</td>
            <td data-label="Q8_0">{row.q8Gb}</td>
            <td data-label="Q4">{row.q4Gb}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className="codeblock">
      <p className="codelabel">{label}</p>
      <pre>
        <code>{code}</code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}
