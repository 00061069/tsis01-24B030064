# T3. Software design

## Architecture
Static site, no backend:

- `src/index.html`: structure and all sections (`data-section`), language buttons (`data-testid`).
- `src/css/style.css`: layout, responsive rules, focus styles.
- `src/js/i18n.js`: translation dictionary (KK, RU, EN) and language switch logic.
- Hosting: InfinityFree `htdocs` (upload contents of `src/`).

## Page structure and navigation
- One page with eight sections: intro, education, subjects, activities, projects, plans, contact, privacy.
- Sticky header with brand link, anchor navigation to six sections, and three language buttons.
- Sitemap and wireframes: `diagrams/sitemap.mmd`, `diagrams/wireframe_desktop.txt`, `diagrams/wireframe_mobile.txt`.

## Language-switching mechanism
1. Each text element has `data-i18n="key"`.
2. `setLanguage(lang)` replaces text from the dictionary, sets `<html lang>`, sets `aria-pressed` on buttons and saves the choice in `localStorage`.
3. On load, the saved language is applied (default English).

## Storage approach
No server storage. The only stored value is the chosen language in browser `localStorage`. No cookies, no personal data.

## Design decisions and trade-offs

### D-01: One page with sections instead of several HTML pages
- Option A: one page with anchors (chosen).
- Option B: separate pages per language and section.
- Trade-off: A keeps language switching on the same URL and avoids duplicate files; it is less suitable for large content. The content is short, so A fits. Meets the rule "may be on one page or several".

### D-02: Translations in a JavaScript dictionary, not duplicated HTML
- Option A: one dictionary in `i18n.js` (chosen).
- Option B: three HTML copies (`kk/`, `ru/`, `en/`).
- Trade-off: A is easier to keep consistent (one key per text, checked by test T-03), but text is not visible without JavaScript. The HTML contains English fallback text, so the page still reads without scripts. Option B would triple maintenance and risk drift between languages.

### D-03: No CSS framework
- Option A: hand-written CSS of about 2 KB (chosen).
- Option B: Bootstrap or Tailwind.
- Trade-off: A has no third-party code to license and keeps the page small; B gives ready components but adds a dependency and licence record. The layout needs only cards and a flex header.

## Reuse and licences
No reused components. All code is original (see LICENSES.md).

## Diagrams
- Use case: `diagrams/usecase.puml` (visitor switches language, reads sections, follows contact link).
- Class/component: `diagrams/component.mmd`.
- Sitemap: `diagrams/sitemap.mmd`.
- Wireframes: `diagrams/wireframe_desktop.txt`, `diagrams/wireframe_mobile.txt`.
