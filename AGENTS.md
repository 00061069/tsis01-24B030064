# AGENTS.md - instructions for AI coding assistants

## Scope
Static personal website for TSIS #01. Only edit files in `src/`, `docs/`, `tests/`, `ai/`, `submission/`.

## Conventions
- Plain HTML, CSS and JavaScript. No frameworks, no external CDNs, no images without alt text.
- Every visible text has a `data-i18n` key and a value in each of `kk`, `ru`, `en` in `src/js/i18n.js`.
- Keep `data-section` markers: intro, education, subjects, activities, projects, plans, contact, privacy.
- Keep `data-testid="lang-kk"`, `lang-ru`, `lang-en` on language buttons.
- Keep `<meta charset="utf-8">`, viewport meta tag and a meaningful `<title>`.
- Files are UTF-8.

## Personal data rules
- Publish only facts confirmed by the author.
- Never add phone numbers, home addresses, grades, documents or email addresses.
- Never commit passwords, API keys, tokens or hosting credentials.

## Acceptance criteria
- Language switch on the page changes text and `<html lang>` (AC-01 to AC-03).
- No horizontal scrolling at 375 px (AC-04).
- All eight sections exist (AC-05).
- Contact uses HTTPS links only (AC-06).

## Commands
- Automated checks: `python tests\run_checks.py` (must print 13 PASS lines).
- Local preview: open `src\index.html`.

## Commit conventions
Small commits with meaningful messages, one topic per commit.
