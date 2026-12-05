# T6. Testing, security and quality

## Automated checks (executed 2026-12-06, local file)
Script: `tests/run_checks.py` (Python + Playwright, Chromium). Output: `docs/evidence/checks_output.txt`.
All 13 checks PASS. Mapping of tests to acceptance criteria: `tests.csv`.

## Manual testing
**Not yet done.** The guide requires manual testing with at least one other person. This section will be completed after that session; no manual results are claimed here.

## Deployed-site checks
**Not yet done.** To be run after upload to InfinityFree (see 06_deployment.md).

## Browser compatibility
Only Chromium was tested. Firefox and Safari were not tested.

## Security review
| Item | Result | Evidence |
|---|---|---|
| HTTPS for public URL | Pending deployment | 06_deployment.md |
| Insecure http:// references in source | None | T-08 |
| Input validation | No user input or forms on the site | src/index.html |
| Secret handling | No keys, passwords or tokens in repository | Pattern scan of all text files on 2026-12-06 found only rule descriptions, no values |
| Authentication | Not implemented (optional, not used) | submission.json has_auth=false |
| Graceful failure | Page shows English fallback text without JavaScript | src/index.html |
| Backup of source | Repository on GitHub plus local clone | git remote |

## Known defects
- None found by automated checks.
- Accessibility: keyboard focus styles are defined in CSS, but focus order and screen-reader behaviour were not tested.
- Images: the page has no images, so alt-text checks pass trivially.

## Defect log
| Date | Defect | Fix |
|---|---|---|
| 2026-12-06 | Kazakh text showed as garbled characters in the Windows console output | Not a site defect; the file is UTF-8 and the assertion passed. Console run with PYTHONIOENCODING=utf-8 |
