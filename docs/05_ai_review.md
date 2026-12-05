# T7. AI-assisted agentic review

## Review run
- Tool: GitHub Copilot CLI, `code-review` agent (read-only), run 2026-12-06.
- Scope: src/index.html, src/css/style.css, src/js/i18n.js, tests/run_checks.py.
- Criteria given: requirements (requirements.csv), security, accessibility, privacy, maintainability.
- The agent returned 9 findings. Each was checked by reading the code and, where possible, by re-running tests (commit 484aa06, checks_output.txt).

## Decision table

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Translate aria-label of nav and language group (were English in all languages) | accepted | Screen-reader users in KK/RU heard English landmarks; violates NFR-06 | 484aa06, src/index.html and src/js/i18n.js (data-i18n-aria), T-13 |
| R-02 | Focus outline #ffb400 has about 1.8:1 contrast on white | accepted | Below the 3:1 non-text contrast expected for focus indicators; verified by computing contrast ratio | 484aa06, src/css/style.css (focus-visible uses --accent #1d5fa8) |
| R-03 | Sticky header hides section headings after anchor navigation | accepted | Confirmed: no scroll-margin-top rule existed | 484aa06, src/css/style.css (section[id] scroll-margin-top) |
| R-04 | Remove English text from HTML and render everything from i18n.js | corrected | Removing the text would show an empty page without JavaScript. Kept English fallback in HTML; moved script to head with defer so text is applied earlier. Did not remove the fallback | 484aa06, src/index.html (script defer in head), T-03 |
| R-05 | T-03 passes on missing keys ("undefined" is non-empty) | accepted | Valid: test did not check key sets. Test now compares key sets and rejects "undefined" | 484aa06, tests/run_checks.py (T-03), docs/evidence/checks_output.txt |
| R-06 | Insecure-URL check only scanned double-quoted attributes in index.html | accepted | Valid gap: now scans all .html, .css, .js in src/ | 484aa06, tests/run_checks.py (T-08) |
| R-07 | localStorage calls may throw when storage is blocked | accepted | Valid: wrapped in try/catch with fallback to English for the page view | 484aa06, src/js/i18n.js (getSavedLanguage, saveLanguage) |
| R-08 | GitHub handle 00061069 may be a personal identifier (student ID) | rejected | The student ID is 24B030064, which is not on the site. The handle is the public GitHub account that the repository already exposes | Checked: 02_content_privacy.md (Student ID kept out of site) |
| R-09 | Add tests for every FR and NFR text (coverage gaps) | rejected | Requirements are covered by 13 tests mapped to AC-01..AC-06 in tests.csv. Adding per-FR text tests would duplicate T-03 and T-04 without a new failure mode | tests.csv (ac_id column) |

## Verification notes
- The agent did not run the tests. I ran `python tests\run_checks.py` after the fixes: 13 PASS (docs/evidence/checks_output.txt).
- The agent's contrast claim was checked by hand with the WCAG formula: #ffb400 has relative luminance about 0.54, so against white the ratio is 1.05 / (0.54 + 0.05) = about 1.8:1.
- Findings are my decisions; the agent output is not accepted without checking.
