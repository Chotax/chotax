# CV Audit Report

**Candidate:** Samuel David Okenwa (CHOTAX) · **Review date:** 7 December 2026
**Purpose:** Audit the existing CV, verify locally available project evidence, and document the reconstruction decisions.

## Executive assessment

The existing CV already contains the essential sections and is concise. The reported **41/100** score was not independently reproducible: no scoring platform, rubric, or target job description was supplied. The main weaknesses are extraction quality, evidence density, and role-specific relevance, not missing basic sections. Broad descriptions and repeated DramaxHub claims occupy space that could demonstrate distinct engineering work.

## Existing CV: strengths and gaps

### Strengths retained

- Correct name, CHOTAX identity, Nigeria, email, professional links, and stated education.
- Both employment entries and their supplied dates.
- A relevant full-stack title, a short summary, technical skills, experience, project information, and education.
- Both previous PDFs are one page and contain extractable text. The root-level `Samuel_David_Okenwa_ATS_CV.pdf` includes more implementation detail and a phone number; the public PDF and editable DOCX contain the more recent résumé version.
- The previous versions use recognizable résumé sections and no essential content depends on graphics.

### Weaknesses addressed

1. **Generic/repeated positioning.** The summary and experience both describe end-to-end ownership across interface, frontend, backend, data, and deployment. The revised versions differentiate the role focus and use space for implementation evidence.
2. **Responsibility-heavy and overlapping bullets.** Broad claims such as designing/deploying the full production platform, backend integration, and administrative tooling repeat across summary, role, and project sections. The revisions retain the candidate-verified scope but avoid suggesting sole ownership of the entire platform.
3. **ATS extraction artifacts in the older PDF.** `pypdf` extracted the root ATS PDF, but the candidate name appears concatenated, list bullets extract as control characters, and some date separators become replacement characters. The current PDFs use normal text and were re-extracted successfully.
4. **Project duplication.** DramaxHub appeared as both the main job and a selected project. Separate source repositories now demonstrate independent application, data, API, queue, and testing work without presenting them as employment.
5. **Skills were not prioritized.** Frontend, backend, data, cloud, tools, and learning were mixed together. The new versions separate demonstrated competencies from currently learned languages.
6. **Links were not fully portable.** The editable CV used short labels such as “LinkedIn” and “GitHub”; the revised headers show complete URLs as selectable text as well as hyperlinks.
7. **Outcomes lack metrics.** No verified performance, business, usage, revenue, or scale figures were found. The revised copy describes work and purpose without inventing numerical impact.
8. **WordPress is unsupported.** No WordPress, PHP, theme, plugin, Gutenberg, WooCommerce, or CMS implementation was found in the accessible project files. The web-targeted CV emphasizes verified web development and does not claim WordPress experience.

## Evidence reviewed

- The full existing editable CV, its link relationships, and both existing PDF files in the CHOTAX portfolio workspace. The older ATS PDF was text-extracted and reviewed in full.
- CHOTAX portfolio source, experience data, DramaxHub case-study source, portfolio Worker, and README.
- Local source repositories for CHOTAX Enterprise Operations, CHOTAX API Automation, and CHOTAX Market Intelligence, including relevant Workers, domain/security code, SQL migrations, and tests.
- DramaxHub frontend demo README and architecture overview. These explicitly describe a static demo with fictional API responses and disabled production-dependent services.
- The project implementation status report dated 4 December 2026.

The public portfolio URL did not resolve from this environment during review, so current public availability was not confirmed. Its local repository and user-supplied link were reviewed. The DramaxHub production accomplishments in the CV are based on the candidate's supplied, verified background; the static demo repository is not treated as proof of production backend behavior.

## Verified project evidence and limits

### CHOTAX Enterprise Operations

- React and TypeScript client with a Cloudflare Worker API and D1/SQLite schema.
- Tenant-scoped data for inventory and stock movements, staff and wages, financial transactions, and complaints.
- Source implements bearer-token authentication, stores token hashes, constrains records by tenant, and uses database constraints and batched writes for related changes.
- The local Vitest suite has **3 passing tests**, focused on API-client token/header handling and response/error handling. The TypeScript production build passed on the review date.
- The implementation status report says the Worker is not deployed; no live service is claimed.

### CHOTAX API Automation

- React and TypeScript client, Cloudflare Worker API, D1 persistence, Queues, scheduled runs, a transactional outbox, audit events, retries, and dead-letter handling.
- Source implements AES-GCM credential encryption, exact-host HTTPS allowlisting, and idempotency keys.
- The local Vitest suite has **5 passing tests** for URL controls, credential encryption/decryption, and retry delay behavior. The TypeScript production build passed on the review date.
- The implementation status report says the Worker is not deployed; live outbound delivery is not claimed.

### CHOTAX Market Intelligence

- React and TypeScript client, pure monthly-candle calculation module, Cloudflare Worker routes, D1 snapshots, provider adapters, and queue-based scheduled ingestion.
- Source validates input candles, uses deterministic ranking, returns an explicit insufficient-history result, and records provider provenance.
- The local Vitest suite has **33 passing tests** across six test files. The TypeScript production build passed on the review date.
- Provider credentials are not configured and the Worker is not deployed, so live provider ingestion is not claimed.

Across the three local repositories, **41 Vitest tests passed** and all three TypeScript production builds passed on 7 December 2026. These results validate local project code; they do not establish production deployment or real-world user impact.

### CHOTAX portfolio and DramaxHub demo

- The portfolio source documents React/Vite, a Cloudflare Worker, responsive project pages and galleries, keyboard/touch interaction, and reduced-motion behavior.
- The DramaxHub public frontend repository explicitly says it is a demonstration: API responses are fictional, authentication and administrative services are disabled or mocked, and production backend services are absent. It is not used to substantiate production security or backend claims. Accordingly, editable profile/avatar work from the old CV was not carried forward as a verified production accomplishment.

## Factual checks and unresolved information

- Supplied dates preserved: **Core Developer, May 2026 - Present**; **Manager, June 2023 - June 2026**. These entries overlap in June 2026. The overlap may be correct; it should be confirmed before external submission.
- The older ATS PDF lists **+234 913 518 7508**, but the newer editable CV omits it. The number was not carried forward pending confirmation that it is current. No degree beyond secondary-school graduation, certifications, quantified results, team size, user counts, or revenue figures were verified.
- The older ATS PDF also claims Node.js built-in test coverage for platform deployment assets, progressive loading, caching/service-worker behavior, and administrative controls. Those DramaxHub production tests were not verifiable in the accessible static demo or other source, so they were not carried into the new CVs.
- WordPress experience, PHP, WordPress theme/plugin development, and CMS administration are not evidenced. The web-focused CV does not list them as skills.
- TypeScript appears in independent project source, while the candidate supplied it as currently being learned. The CV preserves that learning status rather than claiming advanced proficiency.

## Reconstruction decisions

- Created separate full-stack and web-development positioning while retaining the same verified employment history and dates.
- Reframed experience around concrete features, implementation methods, and practical purpose without adding unverified metrics.
- Added three source-backed engineering projects to the full-stack version and selected web-UI projects for the web version.
- Marked the independent projects as source projects and did not imply public production deployment.
- Kept a single-column, text-first structure with standard headings and visible URLs. No tables, charts, skill bars, decorative icons, or images are used.
- Did not claim WordPress expertise. The WordPress-targeted filename is retained at the user's request, but the CV's role headline is “Web Developer” to avoid implying unverified platform experience.
