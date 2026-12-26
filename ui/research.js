// Genesis Research: the research log (docs/FINDINGS.md) and the changelog (CHANGELOG.md), shown version
// by version, read straight from those files so the page is always up to date with them.
//
// Copyright (c) 2026 Malvika Sen. MIT License.

(async () => {
  const { render, inline, esc } = window.GenesisMD;
  const $ = (id) => document.getElementById(id);
  const LOG = new URL('docs/FINDINGS.md', location.href).href,
    REPO = 'https://github.com/malvika123/genesis';
  const get = async (p) => {
    const r = await fetch(p, { cache: 'no-cache' });
    if (!r.ok) throw new Error(p + ': ' + r.status);
    return r.text();
  };
  let findings, changes, cff;
  try {
    [findings, changes, cff] = await Promise.all([get('docs/FINDINGS.md'), get('CHANGELOG.md'), get('CITATION.cff').catch(() => '')]);
  } catch (e) {
    $('book').innerHTML = `<p class="err">Could not load the research log (${esc(e.message)}). It is also on <a href="${REPO}/blob/develop/docs/FINDINGS.md">GitHub</a>.</p>`;
    return;
  }

  // ---------- the research log, in its parts ----------
  const parts = {};
  let intro = '';
  {
    const chunks = findings.split(/^## /m);
    intro = chunks.shift();
    for (const c of chunks) {
      const nl = c.indexOf('\n');
      parts[c.slice(0, nl).trim().toLowerCase()] = c.slice(nl + 1);
    }
  }
  const part = (start) => {
    const k = Object.keys(parts).find((t) => t.startsWith(start));
    return k ? parts[k] : '';
  };
  // the question, and the opening paragraph


  // ---------- each entry ----------
  function strengthOf(t) {
    const s = t.toLowerCase().trim();
    if (/^weak[–-]moderate/.test(s)) return 'weak-moderate';
    for (const k of ['strong', 'moderate', 'weak', 'none']) if (s.startsWith(k)) return k;
    return null;
  }
  const entries = part('log')
    .split(/^### /m)
    .slice(1)
    .map((c) => {
      const nl = c.indexOf('\n'),
        head = c.slice(0, nl).trim(),
        body = c.slice(nl + 1).replace(/^---\s*$/m, '').trim(),
        // the date follows an em dash, or a plain " - " when what follows is a date ("27 Dec 2026", "23-24 Dec 2026")
        m = head.match(/^(\d+[a-z]?(?:\s*[–-]\s*\d+)?(?:,\s*\d+(?:\s*[–-]\s*\d+)?)*)\.\s*(.*?)(?:\s+—\s+(.*)|\s+-\s+(\d[\d-]*\s+\w+\s+\d{4}))?$/) || [null, '', head, ''];
      // its labelled paragraphs: **Version.** **Data.** **Added.** **Result.** **Strength.** …
      const para = {};
      for (const p of body.split(/\n\s*\n/)) {
        const mm = p.match(/^\*\*([^*]+?)\.?\*\*\s*([\s\S]*)$/); // "**Result.**" or "**Result**": both are used
        if (mm) para[mm[1].toLowerCase()] = mm[2].replace(/\n/g, ' ');
      }
      // the strength: its own paragraph, or "**Strength:** x" within another
      let st = para.strength || '';
      if (!st) {
        const sm = body.match(/\*\*Strength[.:]?\*\*\s*([^\n]*)/i);
        st = sm ? sm[1] : '';
      }
      const version = (para.version || '').match(/^(Unreleased|\d+\.\d+\.\d+)/i);
      const commits = [...(para.version || '').matchAll(/`([0-9a-f]{7,})`/g)].map((x) => x[1]);
      return {
        n: m[1],
        title: m[2],
        date: m[3] || m[4] || '',
        body,
        para,
        strength: strengthOf(st) || 'none',
        strengthText: st.split(/[.;(]/)[0].trim(),
        version: version ? (version[1].toLowerCase() === 'unreleased' ? 'Unreleased' : version[1]) : 'Unreleased',
        commits,
      };
    });

  // ---------- the changelog, version by version ----------
  const versions = changes
    .split(/^## /m)
    .slice(1)
    .map((c) => {
      const nl = c.indexOf('\n'),
        head = c.slice(0, nl).trim(),
        m = head.match(/^(\S+)(?:\s+—\s+(.*))?$/);
      const items = [];
      for (const l of c.slice(nl + 1).split('\n')) {
        if (/^- /.test(l)) items.push(l.slice(2));
        else if (/^\s+\S/.test(l) && items.length) items[items.length - 1] += ' ' + l.trim();
      }
      return { name: m ? m[1] : head, date: m && m[2] ? m[2] : '', items };
    });

  // ---------- the book ----------
  const q = intro.match(/^>.*$/m);
  const lead = intro.replace(/^#.*$/m, '').split(/\n\s*\n/).map((x) => x.trim()).filter((x) => x && !x.startsWith('>'));
  const doi = (cff.match(/^doi:\s*(\S+)/m) || [])[1], ver = (cff.match(/^version:\s*(\S+)/m) || [])[1];
  const order = versions.map((v) => v.name).reverse(); // oldest first
  const byV = new Map(order.map((n) => [n, []]));
  for (const e of [...entries].reverse()) (byV.get(e.version) || byV.get('Unreleased') || (byV.set(e.version, []), byV.get(e.version))).push(e);
  const chapters = [...byV].filter(([, es]) => es.length);
  const cname = (n) => (n === 'Unreleased' ? 'In development' : 'Version ' + n);
  const vdate = (n) => (versions.find((v) => v.name === n) || {}).date || '';
  const pages = []; // each page: {id, html}
  const P = (id, html) => pages.push({ id, html });
  const nPages = () => pages.length;
  // first page: title, the question, the opening
  P('title', `<div class="title"><h1>Genesis</h1><p class="sub">What keeps a world of learning creatures alive</p><p class="by">A research log by Malvika Sen<br>${entries.length} results in ${chapters.length} chapters${ver ? ' · version ' + esc(ver) : ''}</p></div>` +
    (q ? render(q[0], LOG) : '') + lead.map((p) => '<p>' + inline(p.replace(/\n/g, ' '), LOG) + '</p>').join(''));
  P('contents', '');
  P('summary', '<h2>Must-haves so far</h2>' + render(part('summary').replace(/^---\s*$/m, ''), LOG));
  const chapterPage = [];
  chapters.forEach(([n, es], k) => {
    chapterPage.push(pages.length);
    es.forEach((e, j) => {
      const links = e.commits.map((c) => `<a href="${REPO}/commit/${c}" target="_blank" rel="noopener">${c}</a>`);
      P('finding-' + e.n, `<p class="chap">Chapter ${k + 1} · ${esc(cname(n))}${vdate(n) ? ' · ' + esc(vdate(n)) : ''}</p><h3><span class="n">${esc(e.n)}.</span>${inline(e.title, LOG)}</h3>` +
        (e.date ? `<p class="dateline">${esc(e.date)}</p>` : '') + render(e.body, LOG) + (links.length ? `<p class="more">Code: ${links.join(', ')}</p>` : ''));
    });
  });
  const openAt = pages.length;
  P('open', '<h2>Open questions</h2>' + render(part('open questions'), LOG));
  P('method', '<h2>How the tests are run</h2>' + render(part('how the tests'), LOG));
  P('cite', `<h2>How to cite</h2><p>Please cite Genesis and state the version or commit you used.</p><pre>Sen, M. (2026). Genesis: an autonomous world of learning creatures${ver ? ' (version ' + esc(ver) + ')' : ''} [Computer software].${doi ? ' https://doi.org/' + esc(doi) : ''}</pre><p class="more">The log is also one file: <a href="${REPO}/blob/develop/docs/FINDINGS.md" target="_blank" rel="noopener">docs/FINDINGS.md</a>. Raw data: <a href="${REPO}/tree/develop/data" target="_blank" rel="noopener">data/</a>.</p><p class="end">The end.</p>`);
  const toc = [['Must-haves so far', 2], ...chapters.map(([n, es], k) => ['Chapter ' + (k + 1) + '. ' + cname(n) + ' (' + es.length + ' result' + (es.length === 1 ? '' : 's') + ')', chapterPage[k]]), ['Open questions', openAt], ['How the tests are run', openAt + 1], ['How to cite', openAt + 2]];
  pages[1].html = '<h2>Contents</h2><ul class="toc">' + toc.map(([t, pg]) => `<li><a href="#p${pg + 1}" data-p="${pg}">${esc(t)}</a><span>p. ${pg + 1}</span></li>`).join('') + '</ul>';

  let cur = 0;
  const bar = '<nav class="pager"><button id="back">← Back</button><span id="pos"></span><button id="next">Next →</button></nav>';
  $('book').innerHTML = '<div id="page"></div>' + bar;
  function show(n, scroll = true) {
    cur = Math.max(0, Math.min(nPages() - 1, n));
    $('page').innerHTML = pages[cur].html;
    $('pos').textContent = 'Page ' + (cur + 1) + ' of ' + nPages();
    $('back').disabled = cur === 0;
    $('next').disabled = cur === nPages() - 1;
    history.replaceState(null, '', '#p' + (cur + 1));
    if (scroll) window.scrollTo(0, 0);
  }
  $('back').onclick = () => show(cur - 1);
  $('next').onclick = () => show(cur + 1);
  document.addEventListener('keydown', (e) => {
    if (e.target.closest && e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') show(cur + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') show(cur - 1);
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-p]');
    if (a) { e.preventDefault(); show(+a.dataset.p); }
  });
  // start where the address says: #p12 (page) or #finding-191 (an entry)
  const h = location.hash || '';
  const byId = pages.findIndex((x) => '#' + x.id === h);
  const pm = h.match(/^#p(\d+)$/);
  show(byId >= 0 ? byId : pm ? +pm[1] - 1 : 0, false);
})();
