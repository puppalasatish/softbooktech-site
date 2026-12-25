const chapterLinks = [...document.querySelectorAll(".chapter-rail a")];
const chapters = chapterLinks.map(link => document.getElementById(link.hash.slice(1)));

function markCurrentChapter() {
  const readingLine = window.innerHeight * 0.42;
  let current = 0;
  for (const [index, chapter] of chapters.entries()) {
    if (chapter.getBoundingClientRect().top <= readingLine) current = index;
  }
  chapterLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

let frame = 0;
function scheduleChapterUpdate() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    markCurrentChapter();
  });
}

window.addEventListener("scroll", scheduleChapterUpdate, { passive: true });
window.addEventListener("resize", scheduleChapterUpdate);
window.addEventListener("pageshow", scheduleChapterUpdate);
markCurrentChapter();
