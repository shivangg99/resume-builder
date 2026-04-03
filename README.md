# Resume Tailor

AI-powered LaTeX resume builder that tailors your resume for specific job descriptions. Built for Overleaf-compatible output.

## What it does

- **JD Analysis** — Paste a job description to get a match score, identify strong matches, missing keywords, and actionable suggestions
- **AI Resume Tailoring** — One-click AI-powered rewrite that optimizes your resume for a specific JD while keeping content truthful
- **Quick Tweaks** — Prompt-based editing: type natural language instructions to modify your resume (e.g., "emphasize payments experience", "make it fit on 1 page")
- **Version History** — Every AI modification is versioned so you can restore any previous version
- **Overleaf Ready** — Output is valid LaTeX that you can paste directly into Overleaf
- **Undo/Redo** — Full edit history with keyboard-style undo/redo

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Enter your OpenAI API key in the header bar (stored in browser localStorage only — never sent to any server except OpenAI directly).

## How to use

1. **Edit your base resume** in the left-side LaTeX editor. A template is pre-loaded.
2. **Paste a job description** in the "Tailor for JD" tab and click:
   - **Analyze Match** to see how well your current resume matches
   - **Tailor Resume** to have AI rewrite it for that JD
3. **Quick Tweak** tab for prompt-based edits — type instructions in plain English
4. **Copy to Overleaf** or **Download .tex** when ready

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI API (GPT-4o for tailoring, GPT-4o-mini for analysis)
- Lucide icons

## Customizing the base template

Edit `src/lib/resume-template.ts` to change the default LaTeX template. Replace the placeholder content with your actual resume details.
