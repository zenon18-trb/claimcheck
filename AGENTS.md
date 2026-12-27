# Claimcheck project instructions

Build a local-first app that checks factual claims against sources supplied by its user.

## Rules
- Supported and Contradicted require a verified verbatim quote of at most 25 words, source name and page or link. Without evidence, return Unclear.
- Verdicts are Supported, Contradicted, Unclear, or Not checkable. Weak or mixed evidence is Unclear.
- Every verdict includes one plain sentence and Low, Medium, or High confidence.
- Demo content is fictional; label each demo source “Fictional sample”. Never attach invented facts to real organisations.
- Uploaded content stays local except text sent to the configured LLM. Never log content.
- Display: “This tool checks claims against the sources you provide. It is not a fact-checking authority.”
- Use Next.js App Router, strict TypeScript, Tailwind, SQLite, Zod, Vitest, pnpm; support offline use without keys.

## Current visual direction
- Use the orange and cream palette from `components/claimcheck.css` and `components/lens.css` on the home, About, and report views; it replaces the earlier deep green.
- Keep mint for Supported, coral for Contradicted, grey-blue for Unclear, and cream for Not checkable.

## Plan
(a) upload, passage splitting and keyword retrieval; (b) claim extraction and highlights; (c) verdict guard and cards; (d) report export; (e) optional LLM; (f) fixtures, eval, About and polish.
After each phase, run tests and the app, fix issues, then commit when a Git repository is available. At handoff list exactly what was and was not tested.
