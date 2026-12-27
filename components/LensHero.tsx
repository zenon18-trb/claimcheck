"use client";
import { useState } from "react";
import "./lens.css";

const ITEMS = [
  { v: "Supported", c: "#BDE8D1", s: "Zentavo Pay processed 42 million payments in 2024.", why: "The figure and year match the source.", q: "Zentavo Pay processed 42 million transactions in 2024.", src: "Fictional sample · Orrery annual note, page 1" },
  { v: "Contradicted", c: "#F6B3A0", s: "Its failure rate was 3.9% that year.", why: "The source gives 1.4%, not 3.9%.", q: "The failure rate of Zentavo Pay payments was 1.4% in 2024.", src: "Fictional sample · Vellmar brief, page 1" },
  { v: "Unclear", c: "#CBD5DF", s: "It held a 27% market share.", why: "No source passage states a market share.", q: "", src: "" },
  { v: "Not checkable", c: "#FFFCF5", s: "It will reach 90 million payments in 2028.", why: "This is a forecast, so there is nothing to verify yet.", q: "", src: "" },
];

export default function LensHero() {
  const [sel, setSel] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const pick = (i: number) => { setSel(i); setPaused(true); };
  const it = sel === null ? null : ITEMS[sel];

  return (
    <section className={`lh ${paused ? "paused" : ""}`}>
      <h1>Put every claim <em>under the lens.</em></h1>
      <p>See what your own sources say, with the evidence for each verdict.</p>
      <div className="stage">
        <div className="lens" aria-hidden="true" />
        {ITEMS.map((x, i) => (
          <button key={x.v} tabIndex={-1} aria-hidden="true" className="claim" style={{ "--c": x.c, "--y": `${14 + i * 24}%`, animationDelay: `${-2 * i}s` } as React.CSSProperties} onClick={() => pick(i)}>{x.s}</button>
        ))}
        {ITEMS.map((x, i) => (
          <button key={x.v} className="lane" style={{ "--c": x.c, top: `${14 + i * 24}%` } as React.CSSProperties} aria-pressed={sel === i} onClick={() => pick(i)}>{x.v}</button>
        ))}
      </div>
      <div className="proof" aria-live="polite">
        {it ? (
          <div key={it.v}>
            <strong>“{it.s}”</strong>
            <span><em style={{ background: it.c }}>{it.v}</em> {it.why}</span>
            {it.q && <span>Source says: “{it.q}” ({it.src})</span>}
          </div>
        ) : <span>Choose a verdict to see its evidence.</span>}
      </div>
      <div className="acts">
        <a href="#check">Check your own note</a>
        <button onClick={() => { setPaused(!paused); if (paused) setSel(null); }}>{paused ? "Play" : "Pause"}</button>
      </div>
      <small>All claims and sources shown here are a fictional sample.</small>
    </section>
  );
}
