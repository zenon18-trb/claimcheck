<div align="center">

# Claimcheck

### Put every claim under the lens.

Check a fintech or payments research note against **your own source pack**. Every verdict comes with a quote and a source location, so you can inspect the evidence yourself.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![SQLite](https://img.shields.io/badge/SQLite-local-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Zod](https://img.shields.io/badge/Zod-validated-3E67B1)](https://zod.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-tested-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)

</div>

<div align="center">

| Desktop home | Mobile home |
|:---:|:---:|
| ![Claimcheck desktop home page design](public/images/claimcheck-desktop.jpg) | ![Claimcheck mobile home page design](public/images/claimcheck-mobile.png) |

</div>

## What it does

1. Paste a research note or upload a text PDF.
2. Add the PDFs or text files you want to use as sources.
3. Review extracted claims and open each verdict to see its evidence.
4. Filter the results and export a printable HTML report.

Claimcheck labels claims **Supported**, **Contradicted**, **Unclear**, or **Not checkable**. A verdict without evidence is always Unclear. Opinions and forecasts are Not checkable. Each verdict shows a short source quote, source name and page or link, a plain-language reason, and confidence.

> This tool checks claims against the sources you provide. It is not a fact-checking authority.

## Run it on your computer

You need [Node.js 22.6 or newer](https://nodejs.org/). No API key is needed for offline mode.

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. Stop the app with `Ctrl+C` in the terminal.

### Check the project

```bash
npm test
npm run eval
npm run build
```

To run the production build locally:

```bash
npm run start
```

## How checking works

### Offline mode

When `LLM_API_KEY` is not set, Claimcheck extracts claims with local rules, finds relevant passages with BM25-style keyword retrieval, and compares numbers and dates conservatively. It marks anything it cannot judge as Unclear. This mode works without keys or network access.

### Optional LLM mode

Set `LLM_API_KEY` and `LLM_MODEL` to use an OpenAI-compatible chat completions endpoint. You can optionally set `LLM_BASE_URL`. Responses must be valid JSON and pass Zod validation; a failed response is retried once, then becomes Unclear.

Uploaded files are parsed on the app server. Document text is only sent to the configured LLM when LLM mode is enabled; in offline mode it stays on this device. Document contents are not logged. Keep this app on localhost unless you add authentication and deployment protections.

## Demo and evaluation

Use **Load fictional demo** to try the app with one fictional note, eight claims, and three fictional sources. Every demo source is labeled **Fictional sample**. Its numbers are invented examples and are not attributed to real organizations.

Run `npm run eval` for the small fictional fixture set:

| Expected verdict | Correct | Total | Accuracy |
|---|---:|---:|---:|
| Supported | 7 | 8 | 87.5% |
| Contradicted | 6 | 6 | 100% |
| Unclear | 4 | 4 | 100% |
| Not checkable | 2 | 2 | 100% |

These fixtures are fictional and were created alongside the rules, so these figures are **not an independent accuracy estimate**. The checker can confuse numbers about different metrics, miss paraphrases, or return Unclear when evidence is indirect. Always read the quoted passage and verify that it supports the full claim.

## Limits

- Text notes must be 50–50,000 characters.
- Add up to 10 source files, each under 10 MB and 300,000 extracted characters.
- PDF extraction reads embedded text. Scanned image PDFs need OCR, which is not included.
- Claim extraction and source matching can miss context; evidence is there for human review.
- Claimcheck only checks the source pack you provide. It does not browse the web or establish that a source is authoritative.

## Stack

| Area | Choice |
|---|---|
| App | Next.js App Router, React, TypeScript |
| Styling | Tailwind CSS and scoped component CSS |
| Local storage | SQLite using Node's built-in `node:sqlite` |
| Validation | Zod |
| PDF text | `unpdf` |
| Tests and evaluation | Vitest and fictional JSON fixtures |

## Project map

```text
app/          Pages, routes, and global styles
components/   Orange home, animated lens, and scoped styles
lib/          Extraction, retrieval, verdicts, validation, and reports
fixtures/     Fictional evaluation claims and sources
tests/        Unit tests
public/       Local images used in this README
```

## Privacy

Claimcheck does not search the web. Offline mode keeps extracted document text on this device. When you configure an LLM, relevant extracted text and retrieved source passages are sent to that configured provider. The app does not log document contents.

