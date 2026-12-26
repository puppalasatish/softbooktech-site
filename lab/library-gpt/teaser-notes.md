# The Library · Home chapter

Place the marked section from `teaser.html` after `#lab` and before `#process`. The lab shows work in progress; the Library gives readers a place to explore what is already available. Treat it as an unnumbered insert so Chapter III keeps its name.

## Drop-in

1. Copy only the marked `<section>` from `teaser.html` into the home page. Change both `data-library-href` and the main link’s `href` from `library.html` to `./lab/library-gpt/library.html`.
2. Add these references to the home page `<head>`. The script order matters; no edits to the existing JavaScript are needed.

   ```html
   <link rel="stylesheet" href="./lab/library-gpt/desk.css">
   <script defer src="./data/library.js"></script>
   <script defer src="./lab/library-gpt/desk.js"></script>
   ```

3. Add the following optional spacing rules to the home page CSS. Do **not** load `teaser.css` there; most of it is the standalone demo’s frame.

   ```css
   .sb-teaser { border-top: 1px solid #815d37; }
   .sb-teaser .sb-desk-wrap { padding-block: 2.8rem; }
   @media (min-width: 48rem) {
     .sb-teaser .sb-desk-wrap { padding-block: clamp(4.6rem, 9vw, 8rem); }
   }
   ```

`data-tone="dark"` lets the home page use its existing dark-section styling. The insert does not alter the chapter rail or folio numbering. The button to open the Library works even without the preview script. The four preview tabs respond to click, touch, arrow keys, Home and End; their links jump directly to each collection in the full Library.
