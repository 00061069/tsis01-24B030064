---
id: 6
date: 2026-12-06
tool: GitHub Copilot (code-review agent)
model: not shown by the tool
stage: review
---
## Prompt summary
Asked a separate read-only code-review agent to review the four code files against the requirements, security, accessibility, privacy and maintainability, and to give file, line, severity and fix for each finding.

## Exact prompt
"Review the static personal website in the repository (read-only, do not edit). Files: src/index.html, src/css/style.css, src/js/i18n.js, tests/run_checks.py. Requirements in docs/requirements.csv. Give for each finding the file and line, severity, problem and fix. Report only verified findings, at most 10."

## Complete response
Returned nine findings: no high-severity issues; medium: hard-coded English aria labels, focus contrast of #ffb400, sticky header hiding anchor targets, English shown before language applies, plus low-severity: T-03 accepts missing keys, insecure-URL scan too narrow, unguarded localStorage, possible personal identifier in the GitHub handle, test coverage gaps.
Note: the response is recorded in condensed form.

## Output used
Accepted R-01, R-02, R-03, R-05, R-06, R-07. Corrected R-04. Rejected R-08 and R-09. Decision table in docs/05_ai_review.md.

## Problems found
- The agent did not run the tests, so its claims were checked by reading the code.
- Its claim on the GitHub handle could not be confirmed from the code; the handle is the public GitHub account, and the student ID is not on the site.

## Changes made
- Commit 484aa06 with the accepted fixes.

## Verification sources
docs/05_ai_review.md (R-01 to R-09); docs/evidence/checks_output.txt; commit 484aa06.
