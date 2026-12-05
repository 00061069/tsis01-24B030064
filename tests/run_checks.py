"""Automated browser checks for the TSIS #01 site.

Run from repository root:  python tests/run_checks.py
Prints one line per test: test_id, result, actual value.
"""
import pathlib
import re
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = sys.argv[1] if len(sys.argv) > 1 else (ROOT / "src" / "index.html").as_uri()
SECTIONS = ["intro", "education", "subjects", "activities",
            "projects", "plans", "contact", "privacy"]
results = []


def record(test_id, ok, actual):
    results.append((test_id, "PASS" if ok else "FAIL", actual))


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(viewport={"width": 1280, "height": 800})
        page = ctx.new_page()
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(PAGE)

        # T-01 language buttons exist with required test ids
        buttons = [page.locator(f'[data-testid="lang-{l}"]').count() for l in ("kk", "ru", "en")]
        record("T-01", all(c == 1 for c in buttons), f"counts={buttons}")

        # T-02 switching language changes <html lang> and visible text
        page.click('[data-testid="lang-ru"]')
        html_lang = page.get_attribute("html", "lang")
        h1_ru = page.inner_text("#intro h1")
        page.click('[data-testid="lang-kk"]')
        html_kk = page.get_attribute("html", "lang")
        h2_kk = page.inner_text("#education h2")
        record("T-02", html_lang == "ru" and html_kk == "kk" and h2_kk == "Білім",
               f"html_lang ru={html_lang} kk={html_kk}; kk education h2={h2_kk}")

        # T-03 every language has the same keys and non-empty text
        ok = True
        keysets = page.evaluate("Object.fromEntries(['kk','ru','en'].map(l => [l, Object.keys(translations[l]).sort()]))")
        if not (keysets["kk"] == keysets["ru"] == keysets["en"]):
            ok = False
        for lang in ("kk", "ru", "en"):
            page.click(f'[data-testid="lang-{lang}"]')
            for el in page.locator("[data-i18n]").all():
                text = el.inner_text().strip()
                if not text or text == "undefined":
                    ok = False
        record("T-03", ok, f"key sets equal={keysets['kk'] == keysets['ru'] == keysets['en']}; empty or undefined texts checked in kk, ru, en")

        # T-04 all required data-section markers exist
        found = [s for s in SECTIONS if page.locator(f'[data-section="{s}"]').count() == 1]
        record("T-04", len(found) == len(SECTIONS), f"found {len(found)}/{len(SECTIONS)}")

        # T-05 meta charset, viewport and title
        charset = page.locator('meta[charset="utf-8"]').count()
        viewport = page.locator('meta[name="viewport"]').count()
        title = page.title()
        record("T-05", charset == 1 and viewport == 1 and bool(title),
               f"charset={charset} viewport={viewport} title={title!r}")

        # T-06 no horizontal scrolling at 375 px width
        mobile = ctx.new_page()
        mobile.set_viewport_size({"width": 375, "height": 740})
        mobile.goto(PAGE)
        overflow = mobile.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        record("T-06", overflow <= 0, f"scrollWidth overflow px={overflow}")

        # T-07 every image has alt text (site currently has no <img>)
        imgs = page.locator("img").all()
        missing = [i for i in imgs if not i.get_attribute("alt")]
        record("T-07", not missing, f"images={len(imgs)} without alt={len(missing)}")

        # T-08 no insecure http:// references in any shipped file
        insecure = []
        for f in (ROOT / "src").rglob("*"):
            if f.suffix in {".html", ".css", ".js"}:
                insecure += [f"{f.name}" for _ in re.findall(r"http://", f.read_text(encoding="utf-8"), re.I)]
        record("T-08", not insecure, f"insecure refs={len(insecure)} in src/")

        # T-09 no JavaScript errors while switching languages
        errors.clear()
        for lang in ("kk", "ru", "en"):
            page.click(f'[data-testid="lang-{lang}"]')
        record("T-09", not errors, f"js errors={len(errors)}")

        # T-10 language choice persists after reload
        page.click('[data-testid="lang-ru"]')
        page.reload()
        record("T-10", page.get_attribute("html", "lang") == "ru",
               f"lang after reload={page.get_attribute('html', 'lang')}")

        # T-11 navigation anchors point to existing sections
        hrefs = page.locator('.site-nav a').evaluate_all("els => els.map(e => e.getAttribute('href'))")
        missing_anchor = [h for h in hrefs if page.locator(h).count() == 0]
        record("T-11", not missing_anchor, f"nav links={len(hrefs)} broken={missing_anchor}")

        # T-12 mobile language buttons remain visible at 375 px
        visible = all(mobile.locator(f'[data-testid="lang-{l}"]').is_visible() for l in ("kk", "ru", "en"))
        record("T-12", visible, f"all language buttons visible at 375px={visible}")

        # T-13 English switch sets html lang and English heading
        page.click('[data-testid="lang-en"]')
        h2_en = page.inner_text("#education h2")
        record("T-13", page.get_attribute("html", "lang") == "en" and h2_en == "Education",
               f"html_lang={page.get_attribute('html', 'lang')} education h2={h2_en}")

        browser.close()

    for test_id, result, actual in results:
        print(f"{test_id}\t{result}\t{actual}")
    return 0 if all(r[1] == "PASS" for r in results) else 1


if __name__ == "__main__":
    sys.exit(main())
