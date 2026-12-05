# T1. Requirements baseline and Agile plan

## Audience
Visitors who want to learn about Khanbin Sim: classmates, teachers, and future employers or collaborators.

## User goals
- Read basic information about the owner in Kazakh, Russian or English.
- Switch language from any main page without getting lost.
- Read on a phone without sideways scrolling.
- Find a contact method that does not expose personal data.

## Project scope
- One static multilingual personal website (single page with sections).
- Languages: KK, RU, EN.
- Content: introduction, education (KBTU, Computer Engineering and Software), current course, activities and interests, projects, plans, contact, privacy statement.
- Hosting: InfinityFree with a free subdomain over HTTPS.

## Exclusions
- No login, no restricted content, no photographs (none provided yet).
- No custom domain and no paid hosting or subscriptions.
- No contact form, no database, no backend.
- No animations in this iteration.

## Constraints
- Single developer, one student.
- Vibe-coding platform: GitHub Copilot (AI coding assistant used for the first version).
- Free hosting only (InfinityFree).
- Deadline: 6 December 2026, 23:59 (UTC+5).

## Risks
| Risk | Impact | Mitigation |
|---|---|---|
| Machine translation errors in Kazakh | Incomplete requirement | Translations reviewed by the author; kept in one file |
| Personal data oversharing | Privacy breach | Classification in 02_content_privacy.md; no phone, address, grades |
| Unverified personal facts (school name, subjects, plans) | False claims | Only facts confirmed by the author are published; gaps listed in known_limitations |
| Hosting outage or HTTP-only subdomain | Site not reachable over HTTPS | Test the public URL after upload; document in 06_deployment.md |
| Copied layout or code | Failed course | Own design; reused parts listed in LICENSES.md |

## Functional requirements
See `requirements.csv`: FR-01 to FR-09.

## Non-functional requirements
See `requirements.csv`: NFR-01 to NFR-07 (responsiveness, accessibility, privacy, security, maintainability, performance, error handling).

## User stories and acceptance criteria
See `requirements.csv`: US-01 to US-06, each with AC-01 to AC-06 in Given / When / Then form.

## Backlog (prioritized)
1. Iteration 1 (high): language switch KK / RU / EN, introduction, education, activities, responsive layout, no JavaScript errors, no external frameworks.
2. Iteration 2 (high): contact link over HTTPS, privacy statement, subjects, projects, plans, accessibility checks, deployment.

## Iterations
- **Iteration 1** (FR-01, FR-02, FR-03, FR-05, NFR-01, NFR-05, NFR-06, NFR-07, US-01 to US-03, US-05): built and tested locally.
- **Iteration 2** (FR-04, FR-06 to FR-09, NFR-02 to NFR-04, US-04, US-06): subjects, projects, plans, contact, privacy, accessibility and security checks.

## Changes after teacher checkpoints
Recorded in `08_checkpoints.md`.
