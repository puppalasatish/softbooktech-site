# Home-Page Teaser — Integration Notes (Gemini Concept)

## Where it goes (and why)
Insert `<section class="paper lib-teaser" id="library-teaser" ...>` in `index.html` **right between Chapter II (`#lab`, dark) and Chapter III (`#process`, light)**.

Why this spot works best:
1. **Story arc:** Chapter I states the idea. Chapter II (*The lab*) shows active experiments on the bench. *The Library* immediately follows with the **264 finished, bound creations** — proving the lab ships real work — before *Growth* explains how ideas go from margin note to bound page.
2. **Visual rhythm:** Chapter II is dark ink (`data-tone="dark"`). The teaser opens on warm cream paper (`data-tone="light"`) with a dark midnight-and-brass **Reading-Room Alcove** embedded in the middle, bridging the two chapters naturally without breaking the book feel.

## How to wire it into `index.html`
1. **Load the data script** before `</body>` (or in `<head>` with `defer`):
   ```html
   <script src="./data/library.js"></script>
   ```
2. **Paste the HTML section** between `</section>` (end of `#lab`) and `<!-- CHAPTER III ─ how ideas grow -->` in `index.html`.
   - Update the CTA link from `href="./library.html"` to `href="./library/"` once the full library page is published at `library/index.html`.
   - Update `const ROOT = '../../';` in the inline script to `const ROOT = './';`.
3. **Update the masthead & chapter rail** in `index.html` and `js/main.js`:
   - Add `<a href="#library-teaser" data-nav="3"><span>III</span> The library</a>` (and shift Growth to IV, Next page to V).
   - Add `#library-teaser` to the `chapters` array in `js/main.js` so the right-hand ribbon, folio (`p. 01`–`p. 06`), and rail highlight stay in sync.
4. **Paste the CSS block** marked `DROP-IN TEASER CHAPTER CSS` from `teaser.html` into `css/style.css` (all tokens `--night`, `--paper`, `--gold`, `--gold-deep`, `--serif`, `--sans`, `--mono` already exist in `css/style.css`).

## Constraints verified
- Zero external requests, zero frameworks, static vanilla HTML/CSS/JS.
- Every creation link opens in a new tab (`target="_blank" rel="noopener"`).
- Honours `prefers-reduced-motion`, full keyboard focus rings, responsive from `360px` to `1920px`.
