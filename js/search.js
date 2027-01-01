/* The search of the whole site: a button next to the moon that opens a box, and the results with the word in bold.

   There is no list of pages to keep up to date. The first time the box opens, this script reads the menu's
   pages, follows their links to the other pages of the site, and adds the trips of js/my-trips-data.js.
   A new page is found as soon as another page links to it. The texts of the history globe and its
   stories come from their data files, js/historia-*.js.

   To put the search on a page: <script src="js/search.js" defer></script>. The trip pages get it from js/trip.js.
   Styles in css/search.css. */
(function () {
    'use strict';

    var ROOT = new URL('../', document.currentScript.src).href;
    // Old pages that are not part of the site, and the listening test.
    var SKIP = /^(work|work-single|me|curriculum2|papers\/template)\.html$|webMUSHRA/;
    var SHOWN = 3;              // results per page before "more"
    var CONTEXT = 90;           // letters on each side of the word

    var es = /^es/i.test(document.documentElement.lang);
    var T = es ? {
        search: 'Buscar', label: 'Buscar en toda la web', hint: 'Busca una palabra en toda la web…', close: 'Cerrar',
        loading: 'Buscando…', none: 'No hay resultados para', failed: 'No se ha podido cargar la web. Revisa la conexión y vuelve a probar.',
        partial: 'Algunas páginas no se han podido leer.',
        count: function (n, p) { return n + (n === 1 ? ' resultado' : ' resultados') + ' en ' + p + (p === 1 ? ' página' : ' páginas'); },
        more: function (n) { return 'Ver ' + n + ' más'; }
    } : {
        search: 'Search', label: 'Search the whole site', hint: 'Search for a word on the whole site…', close: 'Close',
        loading: 'Searching…', none: 'No results for', failed: 'The site could not be loaded. Check your connection and try again.',
        partial: 'Some pages could not be read.',
        count: function (n, p) { return n + (n === 1 ? ' result' : ' results') + ' on ' + p + (p === 1 ? ' page' : ' pages'); },
        more: function (n) { return 'Show ' + n + ' more'; }
    };

    // ---------- Reading the site ----------

    // Pages: { url, title, blocks: [{ text, section, url (if it has its own) }] }
    var pages = [], missed = false;
    var INLINE = /^(A|ABBR|B|BIG|BUTTON|CITE|CODE|DEL|DFN|EM|FONT|I|INS|KBD|LABEL|MARK|Q|RUBY|S|SMALL|SPAN|STRONG|SUB|SUP|TIME|U|VAR|WBR)$/;
    var OUT = 'script, style, noscript, template, nav, footer, .photos, .photo-soon, .soon, .back, .back-btn, .bib-modal, .dark-btn, .nav-toggle, select, [hidden]';

    function clean(text) { return text.normalize('NFC').replace(/\s+/g, ' ').trim(); }

    function readPage(url, doc) {
        doc.querySelectorAll(OUT).forEach(function (node) { node.remove(); });
        // The header with the name is the same on every page.
        doc.querySelectorAll('body > header').forEach(function (node) { node.remove(); });
        var name = clean(doc.title.replace(/\s*\|[^|]*$/, '')), heading = doc.querySelector('h1');
        // The notes on papers and the demos all have the same <title>, my name; theirs is in the heading.
        if (heading && fold(name) === 'carlos hernandez olivan') name = clean(heading.textContent);
        if (url === ROOT + 'index.html') name = es ? 'Inicio' : 'Home';
        var page = { url: url, title: name || url, blocks: [{ text: name || url, section: '' }] };
        var section = '', line = '';

        function flush(isHeading) {
            var text = clean(line);
            line = '';
            if (!text || /\bColorlib\b/.test(text)) return;     // the credit at the foot of the older pages
            if (isHeading) section = text;
            if (text !== page.title) page.blocks.push({ text: text, section: isHeading ? '' : section });
        }
        (function walk(node) {
            for (var child = node.firstChild; child; child = child.nextSibling) {
                if (child.nodeType === 3) line += child.nodeValue;
                else if (child.nodeType === 1) {
                    // Two elements with nothing between them, as <strong>Osaka</strong><span>Desde…</span>, are two texts.
                    if (child.previousSibling && child.previousSibling.nodeType === 1 && !/^SU[BP]$/.test(child.tagName)) flush();
                    if (INLINE.test(child.tagName)) { walk(child); continue; }
                    flush();
                    walk(child);
                    flush(/^H[1-6]$/.test(child.tagName));
                }
            }
        })(doc.body);
        flush();
        return page;
    }

    function get(url) {
        return fetch(url).then(function (answer) {
            if (answer.status === 404) return null;
            if (!answer.ok) throw new Error(answer.status);
            return answer.text();
        });
    }

    function script(path) {
        return new Promise(function (done, fail) {
            var node = document.createElement('script');
            node.src = ROOT + path;
            node.onload = done;
            node.onerror = fail;
            document.head.appendChild(node);
        });
    }

    function readSite() {
        var seen = {}, found = [], historyPage = null;
        pages = [];
        missed = false;

        function visit(href, from) {
            var url;
            try { url = new URL(href, from); } catch (e) { return null; }
            url.protocol = new URL(ROOT).protocol;
            var address = url.origin + url.pathname, path = address.slice(ROOT.length);
            if (address.indexOf(ROOT) !== 0 || !/\.html$/.test(path) || SKIP.test(path) || seen[address]) return null;
            seen[address] = true;
            return get(address).then(function (html) {
                if (html === null) return null;
                var doc = new DOMParser().parseFromString(html, 'text/html');
                if (doc.querySelector('meta[http-equiv="refresh" i]')) return null;
                if (path === 'historia.html') { historyPage = doc; return null; }
                var links = Array.from(doc.querySelectorAll('a[href]')).map(function (a) { return a.getAttribute('href'); });
                found.push(readPage(address, doc));
                return Promise.all(links.map(function (link) { return visit(link, address); }));
            }).catch(function () { missed = true; });
        }

        var trips = (window.MY_TRIPS ? Promise.resolve() : script('js/my-trips-data.js')).then(function () {
            var data = window.MY_TRIPS;
            return Promise.all(data.trips.filter(function (t) { return t.page; }).map(function (t) { return visit('trips/' + t.page + '.html', ROOT); })
                .concat(data.living.concat(data.local, data.news).filter(function (t) { return t.page; }).map(function (t) { return visit(t.page, ROOT); })));
        }).catch(function () { missed = true; });

        return Promise.all([visit('index.html', ROOT), trips]).then(function () {
            return historyPage && readHistory(historyPage).catch(function () { missed = true; });
        }).then(function (history) {
            pages = found.sort(function (a, b) { return a.url < b.url ? -1 : 1; }).concat(history || []);
            if (!found.length) throw new Error('empty');
        });
    }

    // The history globe and its stories keep their texts in scripts, and each text has its own address.
    function readHistory(doc) {
        var files = Array.from(doc.querySelectorAll('script[src]')).map(function (node) { return node.getAttribute('src'); })
            .filter(function (src) { return /historia-(hitos|paises)/.test(src); });
        function inOrder(list) { return list.reduce(function (before, src) { return before.then(function () { return script(src); }); }, Promise.resolve()); }
        window.TEXTOS = window.TEXTOS || {};
        return Promise.all([
            inOrder(files),
            script('js/historia-mapa-indice.js').then(function () {
                return Promise.all([].concat.apply([], window.RELATOS_INDICE.map(function (group) { return group[1]; }))
                    .map(function (story) { return script('js/historia-texto-' + story[0] + '.js'); }));
            })
        ]).then(function () {
            var globe = ROOT + 'historia.html', maps = ROOT + 'historia-mapa.html';
            var events = { url: globe, title: 'Historia del mundo: hechos', blocks: [], history: true };
            var countries = { url: globe + '#paises', title: 'Historia del mundo: países', blocks: [], history: true };
            function add(page, hash, section, texts) {
                texts.forEach(function (text) {
                    if (text) page.blocks.push({ text: clean(text), section: section === text ? '' : section, url: page.url.split('#')[0] + '#' + hash });
                });
            }
            window.HITOS.list.forEach(function (h) { add(events, h[0], h[6], [h[6], h[7]]); });
            Object.keys(window.PAISES.changes).forEach(function (id) {
                var c = window.PAISES.changes[id];
                add(countries, 'cambio-' + id, c[1], [c[1], c[2]]);
            });
            window.PAISES.list.forEach(function (c) {
                add(countries, 'pais-' + c.id, c.name, [c.name, c.today]);
                c.steps.forEach(function (s) { add(countries, 'pais-' + c.id, c.name + ': ' + s[2], [s[2], s[3], s[4], s[5]]); });
                if (typeof c.debate === 'string') add(countries, 'pais-' + c.id, c.name, [c.debate]);
            });
            var stories = [].concat.apply([], window.RELATOS_INDICE.map(function (group) { return group[1]; })).map(function (story) {
                var page = { url: maps + '#' + story[0] + '-1', title: 'Historias con mapas: ' + story[1], blocks: [], history: true };
                add(page, story[0] + '-1', '', [story[1]]);
                (window.TEXTOS[story[0]].lee || []).forEach(function (text, i) { add(page, story[0] + '-' + (i + 1), 'Mapa ' + (i + 1), text.split('\n')); });
                // Each person: name, kind, dates, map, year, who, what changed, what is left.
                (window.TEXTOS[story[0]].gente || []).forEach(function (p) { add(page, story[0] + '-' + p[3], p[0] + ' · Personajes', [p[0], p[5], p[6], p[7]]); });
                return page;
            });
            return [events, countries].concat(stories);
        });
    }

    // ---------- Searching ----------

    // Without accents or capitals, letter by letter, so that positions stay the same as in the text.
    var letters = {};
    function fold(text) {
        var out = '', i, c;
        for (i = 0; i < text.length; i++) {
            c = text[i];
            if (letters[c] === undefined) letters[c] = c === 'đ' || c === 'Đ' ? 'd' : (c.normalize('NFD').toLowerCase()[0] || c);
            out += letters[c];
        }
        return out;
    }

    var LETTER = /[\p{L}\p{N}]/u, CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/;

    // Where a word starts with the term. Chinese and Japanese have no spaces, so there any place counts.
    function places(folded, term) {
        var list = [], at = -1, end;
        while ((at = folded.indexOf(term, at + 1)) >= 0) {
            if (at && LETTER.test(folded[at - 1]) && !CJK.test(term)) continue;
            end = at + term.length;
            if (!CJK.test(term)) while (end < folded.length && LETTER.test(folded[end])) end++;
            list.push([at, end, end === at + term.length]);
            at = end - 1;
        }
        return list;
    }

    function search(query) {
        var terms = fold(clean(query)).split(' ').map(function (t) { return t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); })
            .filter(function (t, i, all) { return t && all.indexOf(t) === i; });
        if (!terms.length) return [];
        var results = [];
        pages.forEach(function (page) {
            var title = fold(page.title), hits = [], score = 0;
            page.blocks.forEach(function (block, order) {
                block.folded = block.folded || fold(block.text);
                var around = fold(block.section) + ' ' + title, marks = [], whole = 0, here = 0;
                var all = terms.every(function (term) {
                    var list = places(block.folded, term);
                    if (list.length) { here++; marks = marks.concat(list); }
                    if (list.some(function (m) { return m[2]; })) whole++;
                    return list.length || places(around, term).length;
                });
                if (!all || !here) return;
                marks.sort(function (a, b) { return a[0] - b[0]; });
                // "new york": "new" and "york" overlap with nothing, but "a" and "ab" would.
                marks = marks.filter(function (m, i) { return !i || m[0] >= marks[i - 1][1]; });
                var points = here * 4 + whole * 2 + (block.folded.indexOf(terms.join(' ')) >= 0 ? 3 : 0);
                hits.push({ block: block, marks: marks, points: points, order: order });
                score = Math.max(score, points);
            });
            if (!hits.length) return;
            hits.sort(function (a, b) { return b.points - a.points || a.order - b.order; });
            if (terms.every(function (t) { return places(title, t).length; })) score += 20;
            results.push({ page: page, hits: hits, score: score + Math.min(hits.length, 30) / 10 });
        });
        return results.sort(function (a, b) { return !!a.page.history - !!b.page.history || b.score - a.score; });
    }

    // ---------- Showing ----------

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function snippet(hit) {
        var text = hit.block.text, marks = hit.marks, from = 0, to = text.length, box = el('span', 'site-search-text');
        if (marks[0][0] > CONTEXT) from = text.indexOf(' ', marks[0][0] - CONTEXT) + 1;
        if (from > marks[0][0]) from = marks[0][0];
        if (to > marks[0][1] + 2 * CONTEXT) to = text.lastIndexOf(' ', marks[0][1] + 2 * CONTEXT);
        if (to < marks[0][1]) to = marks[0][1];
        var at = from;
        if (from) box.append('… ');
        marks.forEach(function (m) {
            if (m[1] > to) return;
            box.append(text.slice(at, m[0]), el('strong', '', text.slice(m[0], m[1])));
            at = m[1];
        });
        box.append(text.slice(at, to));
        if (to < text.length) box.append(' …');
        return box;
    }

    // The link goes to the sentence itself and the browser marks it (#:~:text=). Older browsers open the top of the page.
    function address(hit, page) {
        if (hit.block.url) return hit.block.url;
        var text = hit.block.text, mark = hit.marks[0], start = mark[0], end = mark[1], i;
        for (i = 0; i < 3 && start > 0; i++) start = text.lastIndexOf(' ', start - 2) + 1;
        for (i = 0; i < 4 && end < text.length; i++) { end = text.indexOf(' ', end + 1); if (end < 0) end = text.length; }
        return page.url + '#:~:text=' + encodeURIComponent(text.slice(start, end)).replace(/-/g, '%2D');
    }

    function item(hit, page) {
        var row = el('li'), link = el('a', 'site-search-hit');
        link.href = address(hit, page);
        if (hit.block.section) link.append(el('span', 'site-search-section', hit.block.section));
        link.append(snippet(hit));
        row.append(link);
        return row;
    }

    function group(result) {
        var box = el('section', 'site-search-page'), title = el('h3'), link = el('a', '', result.page.title), list = el('ul');
        link.href = result.page.url;
        title.append(link);
        // The title of the page is already the heading of its results.
        var hits = result.hits.filter(function (hit) { return hit.block.text !== result.page.title; });
        hits.slice(0, SHOWN).forEach(function (hit) { list.append(item(hit, result.page)); });
        box.append(title, list);
        if (hits.length > SHOWN) {
            var more = el('button', 'site-search-more', T.more(hits.length - SHOWN));
            more.type = 'button';
            more.addEventListener('click', function () {
                hits.slice(SHOWN).forEach(function (hit) { list.append(item(hit, result.page)); });
                more.remove();
                list.children[SHOWN].firstChild.focus();
            });
            box.append(more);
        }
        return box;
    }

    var style = el('link');
    style.rel = 'stylesheet';
    style.href = ROOT + 'css/search.css';
    document.head.appendChild(style);

    var GLASS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
    var button = el('button', 'site-search-open');
    button.type = 'button';
    button.setAttribute('aria-label', T.label);
    button.innerHTML = GLASS;
    button.append(el('span', '', T.search));

    var dialog = el('dialog', 'site-search');
    dialog.lang = es ? 'es' : 'en';
    dialog.setAttribute('aria-label', T.label);
    var bar = el('form', 'site-search-bar'), input = el('input'), close = el('button', 'site-search-close', '×');
    bar.innerHTML = GLASS;
    input.type = 'text';        // with 'search', Escape empties the box instead of closing it
    input.enterKeyHint = 'search';
    input.placeholder = T.hint;
    input.autocomplete = 'off';
    input.setAttribute('aria-label', T.label);
    close.type = 'button';
    close.setAttribute('aria-label', T.close);
    bar.append(input, close);
    var status = el('p', 'site-search-status'), results = el('div', 'site-search-results');
    status.setAttribute('role', 'status');
    dialog.append(bar, status, results);

    var state = 'new';
    function show() {
        var query = clean(input.value);
        results.textContent = '';
        status.textContent = '';
        if (query.length < 2 && !CJK.test(query)) return;
        if (state !== 'ready') { status.textContent = state === 'failed' ? T.failed : T.loading; return; }
        var found = search(query), total = 0;
        found.forEach(function (r) { total += r.hits.length; results.append(group(r)); });
        status.textContent = (total ? T.count(total, found.length) : T.none + ' «' + query + '»') + (missed ? '. ' + T.partial : '');
        results.scrollTop = 0;
    }

    function load() {
        if (state === 'loading' || state === 'ready') return;
        state = 'loading';
        readSite().then(function () { state = 'ready'; }, function () { state = 'failed'; }).then(show);
    }

    function open() {
        if (dialog.open) return;
        dialog.showModal();
        input.select();
        load();
        show();
    }

    var wait;
    input.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(show, 150); });
    bar.addEventListener('submit', function (e) { e.preventDefault(); load(); show(); });
    button.addEventListener('click', open);
    close.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog || e.target.closest('a')) dialog.close(); });
    // The arrow keys move the photos of the trip pages; not while typing here.
    dialog.addEventListener('keydown', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', function (e) {
        var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
        if ((e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
            e.preventDefault();
            open();
        }
    });

    document.body.append(button, dialog);
})();
