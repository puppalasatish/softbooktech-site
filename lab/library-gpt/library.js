(() => {
  const data = window.SB_LIBRARY;
  const mount = document.querySelector('[data-library-sections]');
  if (!data) {
    mount.textContent = 'The catalogue did not load. Try reloading the page.';
    return;
  }
  const { make, external } = window.SBDesk;
  const root = document.querySelector('[data-sb-desk]').dataset.worksRoot;
  const search = document.querySelector('#library-search');
  const filters = document.querySelector('[data-categories]');
  const status = document.querySelector('[data-status]');
  const { published, scanned, reviewed_by_agents: agents } = data.stats;
  const number = new Intl.NumberFormat('en-US');
  document.querySelector('[data-total]').textContent = `${number.format(published)} creations, triaged from ${number.format(scanned)} files by ${number.format(agents)} AI agents`;
  const normalize = (s) => s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const index = (...fields) => normalize(fields.flat().filter(Boolean).join(' '));
  const pad = (n) => String(n).padStart(2, '0');
  const link = (text, url, className = '') => external(make('a', className, text), url, root);
  const linkArrow = () => {
    const arrow = make('span', 'lb-link-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    return arrow;
  };
  const sections = [];
  function section(id, no, title, subtitle, layout) {
    const el = make('section', 'lb-section');
    el.id = id;
    const head = make('header', 'lb-section-head');
    const fig = make('p', 'lb-label lb-figure', `FOLIO ${no}`);
    const heading = make('h2', '', title);
    heading.id = `${id}-title`;
    el.setAttribute('aria-labelledby', heading.id);
    head.append(fig, heading, make('p', 'lb-section-note', subtitle));
    const body = make('div', layout);
    el.append(head, body);
    mount.append(el);
    const group = { el, body, entries: [] };
    sections.push(group);
    return group;
  }
  function item(group, record, kind, i) {
    const { title, desc, url, cat, tags = [] } = record;
    const el = make('article', `lb-item lb-item-${kind}`);
    const heading = make('h3');
    const anchor = link(title, url);
    anchor.append(linkArrow());
    heading.append(anchor);
    el.append(make('p', 'lb-label lb-item-type', kind === 'flagship' ? `${pad(i + 1)} / ${tags[0] || cat}` : cat), heading, make('p', 'lb-item-note', desc));
    group.body.append(el);
    group.entries.push({ el, cat, terms: index(title, desc, cat, tags, kind) });
  }

  const flagships = section('flagships', '01', 'Flagships', 'Start with these five.', 'lb-featured');
  data.flagships.forEach((record, i) => item(flagships, record, 'flagship', i));

  const collections = section('collections', '02', 'Collections', 'Follow a course from the start, or jump straight to a chapter.', 'lb-volumes');
  const disclosures = [];
  data.collections.forEach((collection, i) => {
    const el = make('article', 'lb-volume');
    el.id = collection.id;
    el.tabIndex = -1;
    const head = make('div', 'lb-volume-head');
    const title = make('h3', '', collection.title);
    const titleWrap = make('div');
    titleWrap.append(make('p', 'lb-label lb-item-type', `${pad(i + 1)} / ${collection.cat}`), title);
    const cover = link('Open collection', collection.entry, 'lb-small-link');
    cover.setAttribute('aria-label', `Open collection: ${collection.title}`);
    cover.append(linkArrow());
    head.append(titleWrap, cover);
    el.append(head, make('p', 'lb-volume-note', collection.desc));
    const parts = collection.parts.map((part) => {
      const detail = make('details', 'lb-part');
      const summary = make('summary');
      const tally = make('span', 'lb-part-count');
      summary.append(make('span', '', part.title), tally);
      detail.append(summary);
      if (part.entry) {
        const partLink = link('Open part', part.entry, 'lb-small-link lb-part-link');
        partLink.setAttribute('aria-label', `Open part: ${part.title}`);
        partLink.append(linkArrow());
        detail.append(partLink);
      }
      const list = make('ul', 'lb-part-items');
      const items = part.items.map(({ title, desc, url }) => {
        const el = make('li');
        const anchor = link(title, url);
        anchor.append(linkArrow());
        el.append(anchor, make('p', '', desc));
        list.append(el);
        const day = /\/day-(\d+)\//.exec(url);
        return { el, terms: index(title, desc, collection.title, collection.cat, part.title, day && `day ${Number(day[1])}`) };
      });
      if (items.length) detail.append(list);
      el.append(detail);
      disclosures.push(detail);
      return { detail, tally, terms: index(part.title, collection.title, collection.cat), items, hasEntry: Boolean(part.entry) };
    });
    collections.body.append(el);
    collections.entries.push({ el, cat: collection.cat, terms: index(collection.title, collection.desc, collection.cat), parts });
  });

  const episodes = section('episodes', '03', 'AI Power Hour', 'A fortnightly AI briefing, newest first.', 'lb-timeline');
  const timeline = make('ol');
  episodes.body.append(timeline);
  data.episodes.slice().reverse().forEach(({ title, date, url }, i) => {
    const n = data.episodes.length - i;
    const el = make('li', 'lb-episode');
    const when = make('time', 'lb-label lb-item-type', date);
    const dateValue = new Date(`${date} 12:00 UTC`);
    if (!Number.isNaN(dateValue.valueOf())) when.dateTime = dateValue.toISOString().slice(0, 10);
    const anchor = link(title === 'Episode' ? `Episode ${pad(n)}` : title, url);
    anchor.append(linkArrow());
    el.append(when, anchor);
    timeline.append(el);
    episodes.entries.push({ el, cat: 'AI & Agents', terms: index('AI Power Hour', 'AI & Agents', `episode ${n}`, pad(n), date, title, when.dateTime) });
  });

  const singles = section('singles', '04', 'Loose leaves', 'Visual guides, references and tools you can use on their own.', 'lb-cards');
  data.singles.forEach((record) => item(singles, record, 'single'));
  const repos = section('repos', '05', 'Open-source repos', 'Open the code on GitHub.', 'lb-cards');
  data.repos.forEach((record) => item(repos, { ...record, cat: 'Open Source' }, 'repo'));

  const empty = make('div', 'lb-empty');
  const reset = make('button', 'lb-filter', 'Clear search and filters');
  reset.type = 'button';
  reset.addEventListener('click', () => { clear(); search.focus(); });
  empty.append(make('h2', '', 'No matches'), make('p', '', 'Try a shorter search or choose another category.'), reset);
  mount.append(empty);

  const categories = [...new Set(sections.flatMap((s) => s.entries.map((e) => e.cat)))].sort();
  let category = '';
  let savedOpen = null;
  const buttons = ['', ...categories].map((cat) => {
    const button = make('button', 'lb-filter', cat || 'All');
    button.type = 'button';
    button.addEventListener('click', () => { category = cat; update(); });
    filters.append(button);
    return { cat, button };
  });
  function clear() {
    category = '';
    search.value = '';
    update();
  }
  function update() {
    const query = normalize(search.value);
    const day = /\bday 0*(\d+)\b/.exec(query);
    const dayPattern = day && new RegExp(`\\bday ${day[1]}\\b`);
    const words = (day ? query.replace(day[0], '').trim() : query).split(' ').filter(Boolean);
    const querying = Boolean(query);
    if (querying && !savedOpen) savedOpen = disclosures.map((d) => d.open);
    if (!querying && savedOpen) {
      disclosures.forEach((d, i) => { d.open = savedOpen[i]; });
      savedOpen = null;
    }
    const matches = (terms) => (!dayPattern || dayPattern.test(terms)) && words.every((word) => terms.includes(word));
    buttons.forEach(({ cat, button }) => button.setAttribute('aria-pressed', String(cat === category)));
    let total = 0;
    sections.forEach(({ el, entries }) => {
      let visible = false;
      entries.forEach((entry) => {
        const allowed = !category || entry.cat === category;
        let count = allowed && matches(entry.terms) ? 1 : 0;
        entry.parts?.forEach(({ detail, tally, terms, items, hasEntry }) => {
          let size = 0;
          items.forEach((item) => {
            item.el.hidden = !(allowed && matches(item.terms));
            if (!item.el.hidden) size++;
          });
          const partMatches = allowed && matches(terms);
          tally.textContent = items.length ? `${size} ${size === 1 ? 'page' : 'pages'}` : 'Part';
          detail.hidden = !partMatches && !size;
          if (querying) detail.open = !detail.hidden;
          count += size + (partMatches && hasEntry ? 1 : 0);
        });
        entry.el.hidden = !count;
        visible ||= count > 0;
        total += count;
      });
      el.hidden = !visible;
    });
    empty.hidden = total > 0;
    status.classList.toggle('lb-sr', !querying && !category);
    status.textContent = querying || category ? `${total} matching ${total === 1 ? 'entry' : 'entries'}.` : 'Showing the full catalogue.';
  }
  search.addEventListener('input', update);
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || event.isComposing ||
        event.target.closest('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    search.focus();
  });
  function jumpToCollection(id) {
    const collection = collections.entries.find(({ el }) => el.id === id);
    if (!collection) return;
    if (collection.el.hidden || collection.parts.every(({ detail }) => detail.hidden)) clear();
    const firstPart = collection.parts.find(({ detail }) => !detail.hidden);
    if (firstPart) firstPart.detail.open = true;
    collection.el.scrollIntoView();
    collection.el.focus({ preventScroll: true });
  }
  document.querySelectorAll('.sb-desk-open').forEach((a) => {
    a.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, '', a.hash);
      jumpToCollection(a.hash.slice(1));
    });
    document.querySelectorAll('.lb-mast nav a').forEach((a) => {
      a.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (document.getElementById(a.hash.slice(1)).hidden) clear();
      });
    });
  });
  addEventListener('hashchange', () => jumpToCollection(location.hash.slice(1)));
  update();
  jumpToCollection(location.hash.slice(1));
})();
