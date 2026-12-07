# ATS Evaluation Report

**Candidate:** Samuel David Okenwa (CHOTAX) · **Review date:** 7 December 2026
**Approach:** Qualitative review against representative Full-Stack Developer and Web/WordPress Developer requirement profiles. No live job posting, ATS product, or vendor scoring rubric was supplied, so this report does not assign a fabricated universal score.

The older root-level ATS PDF is text-based, but text extraction produces a concatenated candidate name, control characters in place of bullets, and replacement characters in some date separators. Those encoding artifacts can impair parsing. The replacement PDFs were checked separately and do not rely on that file.

## ATS readability and document checks

- **Structure:** Single column; standard headings; no tables, text boxes, skill bars, charts, or essential information in graphics.
- **Parsing:** Contact details, dates, role titles, skills, projects, and education are plain selectable text. Link destinations are also printed in full.
- **Terminology:** Relevant terms are grouped and used in context rather than repeated as a keyword block.
- **Page limit:** Both exported PDFs are exactly two A4 pages.
- **Parseability:** Both PDFs contain selectable text with embedded Unicode character maps. Programmatic extraction confirmed the candidate's name, email, supplied employment dates, and CV content in each file.
- **Source format:** Each PDF is accompanied by an editable DOCX. Both DOCX packages pass ZIP/XML validation, contain visible contact URLs and hyperlink relationships, and include the intended project page break.
- **Limits:** ATS products differ in parsing and ranking. A reliable match score requires a specific job description and the target employer's system.

## Version A: Full-Stack Software Developer

| Representative requirement | Evidence in CV | Assessment |
|---|---|---|
| JavaScript, HTML, CSS, React | DramaxHub experience and independent React projects | Strong |
| Frontend and responsive UI work | Product features, portfolio and React workspaces | Strong |
| Backend/API implementation and integration | Cloudflare Worker APIs, DramaxHub API work, automation workflows | Strong, but personal projects are not deployed |
| Relational data and SQL | SQLite/D1 schemas, migrations, constraints and tenant-scoped records | Strong project evidence |
| Authentication and authorization | Two-factor/admin access controls at DramaxHub; bearer-token and tenant-scoped controls in source projects | Relevant evidence; no claim of individual enterprise roles in the personal apps |
| Cloud, deployment and maintenance | Cloudflare Workers/D1/KV/R2 and DramaxHub deployment/maintenance scope | Relevant; independent project Workers are not deployed |
| Testing and debugging | 41 passing Vitest tests across three projects; successful TypeScript builds | Strong evidence of local validation |
| TypeScript | Used in the three independent project codebases; candidate identifies it as currently being learned | Partial/developing proficiency |
| Quantified outcomes, scale, production reliability | No verified measurements or project traffic/uptime figures available | Gap; do not estimate |

**Overall fit:** Good evidence for junior/early-career full-stack and product-focused web roles that value practical React/JavaScript, API, SQL, and Cloudflare experience. More senior roles requiring several years of commercial software employment, large-scale systems, formal observability, or quantified production ownership may not be a match based on the evidence reviewed.

## Version B: Web Developer / WordPress-targeted roles

| Representative requirement | Evidence in CV | Assessment |
|---|---|---|
| HTML, CSS, JavaScript and responsive interfaces | Portfolio source and product experience | Strong |
| React and modern frontend development | Portfolio and independent applications | Strong |
| Website maintenance and delivery | DramaxHub maintenance/deployment scope and portfolio work | Relevant |
| API-connected UI and forms/workflows | Data-backed React workspaces, interactive galleries, and workflow interfaces | Relevant |
| Accessibility and interaction | Keyboard/touch navigation and reduced-motion behavior in portfolio source | Relevant |
| WordPress CMS administration | No evidence found | Not evidenced |
| WordPress theme/plugin development, PHP, Gutenberg, WooCommerce | No evidence found | Not evidenced |
| WordPress hosting, migration, backups, or plugin troubleshooting | No evidence found | Not evidenced |

**Overall fit:** Credible for general Web Developer and frontend roles emphasizing responsive interfaces, React/JavaScript, and website maintenance. The evidence does **not** support applying as an experienced WordPress Developer where hands-on WordPress, PHP, theme/plugin, or CMS administration is a required qualification. The CV intentionally does not list those skills. A genuine WordPress portfolio project or verified employment task would be needed to close this gap.

## Remaining competitiveness gaps

1. **WordPress-specific evidence:** No verifiable WordPress work exists in the reviewed files.
2. **Outcome measures:** No baseline/after measurements for page performance, deployment frequency, user scale, or business impact were available.
3. **Production visibility:** The three standalone Cloudflare Worker projects are not deployed; Market Intelligence also lacks provider credentials. Their code and tests show implementation, not live operations.
4. **Employment chronology:** The supplied DramaxHub start and Okenwa end dates overlap in June 2026; confirm the overlap and describe any concurrent/part-time arrangement if relevant.
5. **Education detail:** Only secondary-school graduation is evidenced. Do not add a degree or certification without confirmation.
6. **Tailoring:** Add exact phrases from each job description only when backed by the candidate's experience. Keep WordPress, PHP, CMS, and other unverified terms out of applications unless new evidence becomes available.

## Recommended use

- Use the Full-Stack version for React/JavaScript roles seeking API, database, and Cloudflare or serverless experience.
- Use the Web Developer version for frontend, responsive website, and general web application roles.
- For WordPress-specific vacancies, treat the current version as a transferable web-development CV, not proof of WordPress proficiency. Add a real, reviewable WordPress project before claiming platform skills.
- For each application, reorder the first two or three competency lines to mirror the posting, and add verified outcomes only when the candidate can substantiate them.
