"use client";
import { useRef, useState } from "react";
import "./claimcheck.css";
import LensHero from "./LensHero";
import { demoDoc, demoSources } from "@/lib/demo";

type Props = {
  llmEnabled?: boolean;
  busy?: boolean;
  error?: string;
  onCheck?: (text: string, pdf: File | null, sources: File[], sourceLinks?: ReadonlyMap<File, string>) => void;
  onDemo?: () => void;
};

export default function HomeRedesign({ llmEnabled = false, busy = false, error, onCheck, onDemo }: Props) {
  const [text, setText] = useState("");
  const [pdf, setPdf] = useState<File | null>(null);
  const [sources, setSources] = useState<File[]>([]);
  const [sourceLinks, setSourceLinks] = useState<ReadonlyMap<File, string>>(new Map());
  const pdfRef = useRef<HTMLInputElement>(null);
  const srcRef = useRef<HTMLInputElement>(null);
  const ready = (text.trim().length >= 50 || pdf) && sources.length > 0;
  const loadDemo = () => {
    setText(demoDoc);
    setPdf(null);
    setSources(demoSources.map((source) => new File([source.text], `Fictional sample — ${source.name}.txt`, { type: "text/plain" })));
    setSourceLinks(new Map());
    if (pdfRef.current) pdfRef.current.value = "";
    onDemo?.();
  };
  return (
    <div className="cc">
      <header><b><i>C</i>claimcheck</b><a href="/about">About this tool</a></header>
      <LensHero />
      <main>
        <section className="panel" id="check">
          <div className="row"><h2>Document to check</h2><button onClick={() => pdfRef.current?.click()}>Upload PDF</button></div>
          <input ref={pdfRef} type="file" accept="application/pdf" hidden onChange={(e) => setPdf(e.target.files?.[0] ?? null)} />
          {pdf ? (
            <div className="chip">{pdf.name}<button onClick={() => { setPdf(null); if (pdfRef.current) pdfRef.current.value = ""; }}>Remove</button></div>
          ) : (
            <textarea aria-label="Research note" placeholder="Paste your research note here" maxLength={50000} value={text} onChange={(e) => setText(e.target.value)} />
          )}
          <div className="row meta"><span>{text.length} characters</span><button className="link" onClick={loadDemo}>Load fictional demo</button></div>

          <div className="row"><h2>Your source pack</h2><button onClick={() => srcRef.current?.click()}>Add sources</button></div>
          <input ref={srcRef} type="file" accept=".pdf,.txt" multiple hidden onChange={(e) => setSources([...sources, ...Array.from(e.target.files ?? [])].slice(0, 10))} />
          {sources.length === 0 ? <p className="drop">Add up to 10 PDF or text files.</p> : sources.map((f, i) => (
            <div className="source-item" key={f.name + i}>
              <div className="chip">{f.name}<button onClick={() => { setSources(sources.filter((_, j) => j !== i)); setSourceLinks((current) => { const next = new Map(current); next.delete(f); return next; }); }}>Remove</button></div>
              <input className="source-link-input" type="url" aria-label={`Optional link for ${f.name}`} placeholder="Optional source link" value={sourceLinks.get(f) ?? ""} onChange={(e) => setSourceLinks((current) => new Map(current).set(f, e.target.value))} />
            </div>
          ))}
          <p className="meta">{llmEnabled ? "Extracted text is sent to your configured LLM. Nowhere else." : "Offline rules are active. No document text leaves this device."}</p>
          {error && <p className="error" role="alert">{error}</p>}
          <button className={`go ${busy ? "busy" : ""}`} disabled={!ready || busy} onClick={() => onCheck?.(text, pdf, sources, sourceLinks)}>{busy ? "Checking your document" : "Check this document"}</button>
          {!ready && <p className="meta">Add a note of 50+ characters or a PDF, and at least one source.</p>}
        </section>
      </main>
      <ol className="steps">
        <li><b>Add your note</b>Paste text or upload a PDF.</li>
        <li><b>Add your sources</b>The documents you trust.</li>
        <li><b>Read the evidence</b>A quote and page behind each supported or contradicted claim.</li>
      </ol>
      <footer>This tool checks claims against the sources you provide. It is not a fact-checking authority.</footer>
    </div>
  );
}
