# dibbed

Bilingual portfolio for Python backend engineering, automation, developer tooling, educational software and exploratory reproducible psychology research. Covers 15 public project showcases, five source-backed case studies, two exploratory research studies, and three anonymized client engineering examples. Project descriptions are curated from the linked public repositories, without unverifiable throughput or user-count claims.

- **Live:** [https://dibbed.github.io/](https://dibbed.github.io/)
- **GitHub:** [https://github.com/dibbed](https://github.com/dibbed)
- **GitHub profile README:** [https://github.com/dibbed/dibbed](https://github.com/dibbed/dibbed)
- **ComputerPilot MCP:** [verified Python package candidate](https://github.com/dibbed/computerpilot-mcp/blob/ae32dd6f1154071c8268b748fdb194f79ca5920b/docs/PYPI.md) (public PyPI upload pending)
- **Published TTSKit SDK:** [ttskit-multi-engine on PyPI](https://pypi.org/project/ttskit-multi-engine/)
- **Periodic table demo:** [https://dibbed.github.io/smart-periodic-table-fullstack/](https://dibbed.github.io/smart-periodic-table-fullstack/)

**Work with me:** [English](https://dibbed.github.io/#for-teams) · [فارسی](https://dibbed.github.io/fa/#for-teams)

**Role-specific CVs:** [Backend](https://dibbed.github.io/resume.pdf) · [AI](https://dibbed.github.io/resume-ai.pdf) · [Research](https://dibbed.github.io/resume-research.pdf) · [فارسی](https://dibbed.github.io/resume-fa.pdf)

Stack: Vite, TypeScript, React, shadcn-ui, Tailwind CSS, Framer Motion, React Router.

## Content maintenance

Reviewed project status, ranking, public profile, anonymous experience, services and CV selections live in `src/data/portfolio-content.json`. Detailed architecture remains in the project data and pinned case studies; release status must be reviewed manually, not inferred from a commit. Run `python scripts/generate-resume.py` after registry changes (PyMuPDF and Playwright Chromium required); `--verify` checks the source hash, PDF text, page bounds and links. The build generates bilingual static entrypoints, research pages and sitemap; CI checks the content manifest, media hashes, internal generated links, initial JS/CSS transfer budget and browser flows. The inquiry form only prepares a local message for user-controlled email or Telegram; it has no backend, tracking or data storage. Opening a draft passes its text to the selected service, and sending is up to the visitor. Four PDF resumes have verified plain-text companions. The profile README in the separate dibbed repository is editorially synchronized, not silently pushed by site CI.

---

- **Project guides:** [15 searchable guides](https://dibbed.github.io/guides/)
- **Sample gallery:** [real project samples](https://dibbed.github.io/try/)
- **Research:** [RT Retest Transfer](https://github.com/dibbed/rt-retest-transfer-research), [ADHD clustering analysis](https://github.com/dibbed/adhd-rt-clustering-public), [research utility](https://github.com/dibbed/adhd-rt-clustering-code). Exploratory, not peer reviewed.
- **Paused routing experiment:** [Rahvane](https://github.com/dibbed/rahvane)

## Run locally

```sh
git clone https://github.com/dibbed/dibbed.github.io
cd dibbed.github.io
npm i
npm run dev
```

## Scripts

| Command           | Description        |
|-------------------|--------------------|
| `npm run dev`     | Dev server         |
| `npm run build`   | Production build   |
| `npm run preview`| Preview build      |
| `npm run lint`    | ESLint             |
| `npm run test`    | Vitest             |

---

## Deploy (GitHub Pages)

1. In the repo: **Settings → Pages → Build and deployment → Source** → **GitHub Actions**.
2. Push to `main`. The workflow builds and deploys; site: **https://dibbed.github.io/**.

To have the site at the root URL above, use a repo named `dibbed.github.io` under the [dibbed](https://github.com/dibbed) account.

### Content accuracy

- Featured project cards link directly to their public GitHub repositories, with separate live demo and published package links where available.
- The radar chart counts selected projects in each focus area; it is **not** a percentage-based skill assessment.
- GitHub Activity starts with a dated local snapshot of curated public repository push dates. Refresh is explicit; a failed refresh retains the dated snapshot.
- Repository count is a snapshot of the public GitHub profile (November 2026); update it when the count changes.
- Full-stack APIs are not hosted by GitHub Pages. The periodic-table demo is a static frontend build using the canonical element snapshot. The full-stack runtime uses the same React UI with Express and SQLite. See its [scientific limitations](https://github.com/dibbed/smart-periodic-table-fullstack/blob/main/docs/DATA_AND_SCIENCE.md) and [browser/CI verification](https://github.com/dibbed/smart-periodic-table-fullstack/actions/workflows/ci.yml).

### Resume (Download CV)

Place your PDF as `public/resume.pdf`, then commit and push. After deploy, the “Download CV” link and **https://dibbed.github.io/resume.pdf** will work.

### Troubleshooting

- **Blank page / 404 for `/src/main.tsx`** — Source is still “Deploy from a branch”. Switch to **GitHub Actions**.
- **Download CV saves a broken file** — Ensure `public/resume.pdf` exists and is pushed; redeploy.


### Resume and favicon assets

- public/resume.pdf is the downloadable, one-page English backend engineering CV. Regenerate with python scripts/generate-resume.py (requires pymupdf).
- public/favicon.svg is the white AK monogram with a fully transparent background. Regenerate PNG/ICO fallbacks with python scripts/generate-favicons.py (requires Pillow).
- The root URL remains /resume.pdf for backward compatibility; download buttons save Ali_Khalili_CV.pdf.
- Edit the source scripts and validate generated assets before committing changes.

## Project guides and sample gallery

The Pages build includes a searchable MkDocs guide hub and a static, no-login sample gallery. For local verification, after `npm run build` run `python -m pip install -r requirements-docs.txt` and `python -m mkdocs build --strict`. Then serve `dist` over HTTP. The bilingual gallery plays pre-generated TTS recordings, displays six labelled public TenantRAG reference examples, and includes a synthetic tenant-filtering illustration plus verified recordings and screenshots. It does not claim live inference or production isolation.
