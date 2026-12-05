# Khanbin Sim - personal website (TSIS #01)

A static, three-language (Kazakh, Russian, English) personal website for a KBTU student.

## Scope
- One page with sections: intro, education, subjects, activities, projects, plans, contact, privacy.
- Language switch on the page: `data-testid="lang-kk"`, `lang-ru`, `lang-en`.
- Hosted on InfinityFree over HTTPS. Source of the release is in `src/`.

## Repository layout
- `src/` - website files, upload contents to `htdocs`.
- `docs/` - requirements, privacy, design, testing, AI review, deployment, reflection, checkpoints.
- `tests/` - automated browser checks.
- `ai/` - AI exchange records.
- `submission/` - files for the submission package.

## Commands
```powershell
# Open the site locally
start src\index.html

# Run automated checks (Python 3.13, Playwright)
pip install playwright
python -m playwright install chromium
python tests\run_checks.py
```

## Acceptance criteria
See `docs/requirements.csv` (AC-01 to AC-06) and `docs/tests.csv`.

## Deployment
Upload the contents of `src/` to `htdocs` (File Manager or FTP). See `docs/06_deployment.md`.

## Licence
All code is original. See `LICENSES.md`.
