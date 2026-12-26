# Teaser notes — "Interlude: the library" (Claude concept)

## What it is
A cream-paper interlude with a small dark **bookcase**. All 270 entries in `data/library.js` sit in it as tiny spines (264 creations + 6 repos).
The cover lamp shows up again inside the case. It follows the pointer. When nobody is pointing, it moves on its own to a new
**"tonight's pick"** every 4 seconds. That spine slides out, and a handwritten margin note names the book with a real link.
On the left: the count line (from `stats`), a search box that opens the full library with your query (`library.html?q=…`),
an "Enter the library" link and five flagship shortcuts.

## Where it goes, and why
Between **Chapter II (the lab)** and **Chapter III (growth)**, as the brief suggests. I call it an *Interlude*, so the
chapter numbers I–IV, the mast nav, the rail and `main.js` stay the same.

- Chapter II shows what is *being built* (four plates). The interlude shows what is *already built*. Chapter III then explains how ideas grow. So the reading order is bench, shelf, method.
- Chapter II is dark and the interlude is cream, so the dark-to-paper rhythm stays. The `✳` ornament at the bottom separates it from Chapter III, which is also paper.

## How to insert it into `index.html`
1. Copy the `<section class="paper lt" id="library" …>` block from `teaser.html` (between the `INSERT` comments).
   Paste it right after `</section>` of `#lab` and before `<section class="paper process" id="process" …>`.
2. On the section, set the paths for the site root:
   - `data-base="./"` (where the `works/` URLs start)
   - `data-library="./lab/library-claude/library.html"` (or the final library URL, e.g. `./library/`)
   The script uses `data-library` to set the form `action` and the "Enter the library" link.
3. CSS: copy `teaser.css` to `css/library-teaser.css` and add `<link rel="stylesheet" href="./css/library-teaser.css">` after `style.css`.
   You can also append it to `style.css`. All classes start with `lt-`.
4. JS: copy `teaser.js` to `js/library-teaser.js`. Then add these before `</body>`, in this order:
   ```html
   <script src="./data/library.js" defer></script>
   <script src="./js/library-teaser.js" defer></script>
   ```
5. Optional: add a mast link `<a href="./lab/library-claude/library.html">Library</a>`. The rail needs no change, because `main.js` only tracks the five chapter ids.

The section already has `data-tone="light"`, so the mast and rail switch tone the same way as on the other paper chapters.

## Rules checked
- Every creation link uses `target="_blank" rel="noopener"`. Library links (form, "Enter the library") stay in the same tab.
- No network requests, no fonts, no frameworks. The data loads with a `<script>` tag, not `fetch()`.
- The lamp moves only by `transform` on one oversized layer, so the browser does not repaint the case. The rAF loop stops when the lamp settles.
  The auto-pick timer stops when the case is off screen, when the tab is hidden, or when the pointer is over the case.
- `prefers-reduced-motion`: picks do not change on their own, spines do not slide, and the lamp jumps instead of gliding. "Another one ↻" still works.
- Touch: tap a spine to pick it and move the lamp there. The case is lighter on touch screens, so it reads without a lamp.
- Keyboard: the search, the links and "Another one" are all normal focusable controls with the site's gold focus ring.
- Tested at 360, 390, 1440 and 1920 px wide, with no horizontal scroll and no console errors.
