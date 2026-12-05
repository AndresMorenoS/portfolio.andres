# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary:** technical recruiters and hiring managers screening junior data talent (Colombia/LATAM and remote international, incl. European companies). They skim on desktop between ATS tabs or on a phone from a LinkedIn link; they decide in ~10 seconds whether to open a project or download the CV.
- **Secondary:** university peers, mentors and course instructors who want to see the student's progress.

## Product Purpose
Personal portfolio of Andrés Moreno, a systems engineering student at UNIMINUTO (Bogotá, Colombia). Purpose: land an internship or first junior role as a **Data Analyst (Data Analyst Jr), growing toward Machine Learning**. Success = the recruiter understands the role in the first viewport, opens a case study, downloads the CV or sends a message.

## Positioning
A data analyst with a systems/networking engineering base: he can analyse data that comes from infrastructure (network traffic, logs), not only business spreadsheets. Networking is the differentiator, not a second headline. Bilingual ES/EN with basic German.

## Operating Context
- Static site, Astro, deployed on Netlify free tier (andresmorenodev.netlify.app). No custom domain.
- Bilingual: Spanish default (`/`), English (`/en`).
- Contact via Netlify Forms + email (the Outlook address is the only official one).
- Downloadable one-page ATS CV, ES and EN.
- **Launch policy (changed 2026-12-05):** the redesign ships now, before any project is finished, and says honestly that it is under construction: projects show their real stage, charts are labelled as illustrative sketches, and the footer says the portfolio is being built. Each project swaps its sketch for a real chart when it is finished.

## Capabilities and Constraints
- Real skills, in measured language ("uses Pandas for exploratory analysis", never "masters Python"):
  - In use (rooted): Python, Pandas/NumPy, SQL (MySQL, SQLite), Excel (intermediate/advanced), applied statistics, Git and GitHub, Java/C++ (technical school), networking (university coursework).
  - Growing (studying now): machine learning fundamentals, Power BI (learned inside E-01).
  - Next: LLMs and RAG.
- Languages: Spanish (native), English B2+, German A1.
- Education, **shown without any years or semester**: Ingeniería de Sistemas, UNIMINUTO (in progress); Bachiller Técnico en Sistemas, ETITC; Python for Everybody (University of Michigan, in progress).
- Status panel: Available (internship or first junior role) · Learning (machine learning fundamentals) · Languages.
- Projects (none finished yet):
  - E-01 "Cómo se mueve Bogotá" — EDA + Power BI dashboard with Bogotá open data. Featured. Stage 2 of 5.
  - E-02 "Anomalías en tráfico de red" — flow statistics + ML on UNSW-NB15. Secondary, has a case-study page. Stage 2 of 5.
  - "Lo que viene" (seeds, text only): E-03 end-to-end ML model with a Streamlit demo; E-04 business SQL case on an e-commerce dataset (Olist: JOINs, cohorts, sales dashboard).

## Brand Commitments
- Visual direction chosen by the user: **"Sotobosque de datos bioluminiscente"** (bioluminescent data understory), approved as mockup v2.1. Dark only. See `.impeccable/surfaces/src-pages-index-astro.md` for the direction contract.
- Existing photos `src/images/yo.jpg` and `src/images/sobremi.jpg` are kept (optimized, not rotated).

## Evidence on Hand
- Photos above. LinkedIn: linkedin.com/in/andres-felipe-moreno-dev. GitHub: github.com/AndresMorenoS.
- **Absent, must not be fabricated:** work experience, project results/metrics, completed certifications, testimonials, response-time promises. Every chart before its project exists is labelled "boceto ilustrativo / illustrative sketch", never presented as a result.

## Product Principles
1. Honesty over polish: an "in progress" label beats an invented metric.
2. Projects are the protagonist; everything else supports them.
3. One clear role (Data Analyst Jr → ML); networking is the differentiator, not a second headline.
4. Recruiter speed: role, proof and contact reachable from the first viewport; plain-text role line under the poetic headline and in `<title>`.
5. The site itself demonstrates data-communication craft.

## Accessibility & Inclusion
WCAG 2.2 AA contrast, keyboard navigation, 44px targets, `prefers-reduced-motion` (all motion and canvases stop), correct `lang` per locale.
