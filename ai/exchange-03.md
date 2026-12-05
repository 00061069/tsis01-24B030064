---
id: 3
date: 2026-12-06
tool: GitHub Copilot (chat session)
model: claude-haiku-5.5
stage: testing
---
## Prompt summary
Asked the assistant to write automated browser checks for the site (language buttons, html lang, sections, meta tags, 375 px overflow, alt text, HTTPS references, JavaScript errors, persistence, navigation) and run them.

## Exact prompt
"Write automated checks for the site in src/index.html: each requirement from requirements.csv that can be tested in a browser, using Playwright with Chromium. Print one line per test with PASS or FAIL. Then run it."

## Complete response
Wrote tests/run_checks.py with 12 checks, then added T-13 for English. First run: 13 PASS. Output saved to docs/evidence/checks_output.txt.
Note: the response is recorded in condensed form.

## Output used
tests/run_checks.py and docs/tests.csv (rows T-01 to T-13).

## Problems found
- Console output showed garbled Kazakh characters.
- The assistant wrote the test results file with a CSV field containing commas and no quotes, which would break the file.

## Changes made
- Ran the script with PYTHONIOENCODING=utf-8; the garbling was console-only and the assertion passed.
- Quoted every CSV field that contains a comma, and rewrote docs/tests.csv.

## Verification sources
docs/evidence/checks_output.txt (exit code 0); docs/tests.csv checked by reading each row.
