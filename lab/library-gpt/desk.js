(() => {
  const data = window.SB_LIBRARY;
  if (!data) return;
  const plates = {
    'ai-course': ['AI Course', 'Two 60-day tracks', 'GenAI applications and LLM backend engineering.', 'M17 72h17V59h17V46h17V33h17V20h17M17 82h85M26 70V50m17 7V38m17 7V26m17 6V14m17 5V8 M86 10l8-4 8 4'],
    'genai-handbook': ['GenAI', 'Thirteen chapters', 'RAG, agents, prompting and more.', 'M18 27q22-8 42 7 20-15 42-7v48q-22-8-42 7-20-15-42-7ZM60 34v48M25 38q15-4 27 4m-27 7q15-4 27 4m-27 7q15-4 27 4m16-22q12-8 27-4M68 53q12-8 27-4M68 64q12-8 27-4'],
    'interview-kit': ['Interview', '25 system designs', 'Plus machine coding, DSA patterns and GenAI Q&A.', 'M49 19h22v17H49zm-31 49h22v17H18zm31 0h22v17H49zm31 0h22v17H80zM60 36v32M29 68V53h62v15'],
    'dsa-design': ['DSA & Design', 'DSA and systems', 'From core algorithms to low- and high-level design.', 'M60 17 29 40l8 34 43 1 12-35-32-23-23 57m43 1L60 17M29 40h63L37 74l43 1-51-35M63 17a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z'],
  };
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const external = (a, url, root) => {
    a.href = new URL(url, new URL(root, document.baseURI));
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };
  window.SBDesk = { make, external };

  document.querySelectorAll('[data-sb-desk]').forEach((desk, instance) => {
    const host = desk.querySelector('[data-sb-display]');
    const caption = make('p', 'sb-desk-caption sb-desk-label');
    caption.append(make('span', '', '01 / The index desk'), make('span', '', 'Choose a collection'));
    const tabs = make('div', 'sb-desk-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Collection previews');
    const panels = [];
    const buttons = data.collections.map((collection, i) => {
      const [shortTitle, stamp, note, engrave] = plates[collection.id] || [collection.title, collection.cat, collection.desc, 'M20 25h80v52H20z'];
      const tab = make('button', 'sb-desk-tab');
      tab.type = 'button';
      tab.id = `sd-tab-${instance}-${i}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-label', collection.title);
      tab.append(make('span', '', `0${i + 1}`), shortTitle);
      const panel = make('div', 'sb-desk-panel');
      panel.id = `sd-panel-${instance}-${i}`;
      panel.dataset.sbCollection = collection.id;
      panel.tabIndex = 0;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.setAttribute('aria-controls', panel.id);
      const card = make('div', 'sb-desk-card');
      const copy = make('div');
      const link = make('a', 'sb-desk-open', desk.dataset.libraryHref ? 'Find in the library' : 'See what’s inside');
      const arrow = make('span', '', '→');
      arrow.setAttribute('aria-hidden', 'true');
      link.append(arrow);
      link.href = `${desk.dataset.libraryHref || ''}#${collection.id}`;
      copy.append(make('p', 'sb-desk-label', stamp), make('p', 'sb-desk-card-title', collection.title), make('p', 'sb-desk-card-note', note), link);
      const image = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      image.setAttribute('class', 'sb-desk-engraving');
      image.setAttribute('viewBox', '0 0 120 104');
      image.setAttribute('aria-hidden', 'true');
      image.innerHTML = '<circle cx="60" cy="52" r="47"/><circle cx="60" cy="52" r="44"/><path class="sb-desk-hatch" d="M60 0v104M7 52h106M24 16l72 72M24 88l72-72"/>';
      const path = document.createElementNS(image.namespaceURI, 'path');
      path.setAttribute('d', engrave);
      image.append(path);
      card.append(copy, image);
      panel.append(card);
      panels.push(panel);
      tabs.append(tab);
      tab.addEventListener('click', () => select(i));
      return tab;
    });
    let active = -1;
    let inView = false;
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) panels.forEach((panel) => panel.removeAttribute('data-sb-turn'));
    }).observe(host);
    function select(i) {
      if (active === i) return;
      buttons.forEach((button, j) => {
        button.tabIndex = j === i ? 0 : -1;
        button.setAttribute('aria-selected', String(j === i));
        panels[j].hidden = j !== i;
        panels[j].toggleAttribute('data-sb-turn', j === i && active !== -1 && inView);
      });
      active = i;
    }
    tabs.addEventListener('keydown', (event) => {
      const n = buttons.length;
      const targets = { ArrowRight: (active + 1) % n, ArrowLeft: (active + n - 1) % n, Home: 0, End: n - 1 };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(targets[event.key]);
      buttons[active].focus();
    });
    if (buttons.length) {
      host.append(caption, tabs, ...panels);
      select(0);
    }
  });
})();
