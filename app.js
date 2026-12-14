/* SUFFIX CMS prototype: one sidebar for every page, plus small interactions. */
(function () {
  'use strict';

  /* ---------- Sidebar (single source; order = suffix.works menu) ---------- */
  var NAV = [
    { items: [
      { key: 'dashboard', label: 'Dashboard', href: 'index.html' },
      { key: 'messages', label: 'Messages', href: 'messages.html', badge: '3' },
      { key: 'applicants', label: 'Job applicants', href: 'applicants.html', badge: '2' }
    ]},
    { label: 'Website pages', items: [
      { key: 'home', label: 'Main', href: 'home.html' },
      { key: 'works', label: 'Works', href: 'works.html', count: '60' },
      { key: 'services', label: 'Services', href: 'services.html', count: '3' },
      { key: 'thoughts', label: 'Thoughts', href: 'thoughts.html', count: '73' },
      { key: 'clients', label: 'Clients', href: 'clients.html', count: '210' },
      { key: 'contact', label: 'Contact', href: 'contact.html' },
      { key: 'culture', label: 'Culture', href: 'culture.html' },
      { key: 'careers', label: 'Careers', href: 'careers.html', count: '6' }
    ]},
    { label: 'Footer pages', items: [
      { key: 'privacy', label: 'Privacy Policy', href: 'privacy.html' },
      { key: 'terms', label: 'Terms of Use', href: 'terms.html' }
    ]},
    { label: 'Library', items: [
      { key: 'team', label: 'Team members', href: 'team.html', count: '68' },
      { key: 'positions', label: 'Positions', href: 'positions.html', count: '14' },
      { key: 'industries', label: 'Industries', href: 'industries.html', count: '19' }
    ]}
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function link(it, active) {
    var cur = it.key === active ? ' aria-current="page"' : '';
    var right = it.badge ? '<span class="nav__badge"><span class="sr-only">in the last 7 days: </span>' + esc(it.badge) + '</span>'
              : it.count ? '<span class="nav__count">' + esc(it.count) + '</span>' : '';
    return '<a class="nav__link" data-key="' + esc(it.key) + '" href="' + esc(it.href) + '"' + cur + '><span>' + esc(it.label) + '</span>' + right + '</a>';
  }

  var side = document.getElementById('side');
  if (side) {
    var active = document.body.getAttribute('data-active') || '';
    var html = '' +
      '<div class="side__brand"><a class="logo" href="index.html">SUFF/X</a><span class="pill">CMS</span></div>' +
      '<label class="search"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<span class="sr-only">Search content</span><input type="search" placeholder="Search"><kbd>⌘K</kbd></label>';
    NAV.forEach(function (g) {
      html += '<div class="nav">' + (g.label ? '<div class="nav__label">' + esc(g.label) + '</div>' : '');
      g.items.forEach(function (it) { html += link(it, active); });
      html += '</div>';
    });
    html += '<div class="side__foot">' + link({ key: 'settings', label: 'Settings', href: 'settings.html' }, active) +
      '<a class="nav__link" href="#">View live site <span aria-hidden="true">↗</span></a>' +
      '<div class="me"><span class="avatar" aria-hidden="true">A</span><span><span class="me__name">Admin</span><span class="me__role">Super admin</span></span></div></div>';
    side.innerHTML = html;
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector('[data-nav-toggle]');
  if (burger && side) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var a = side.querySelector('a'); if (a) a.focus(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (document.body.classList.contains('nav-open') && !side.contains(e.target) && !burger.contains(e.target)) {
        document.body.classList.remove('nav-open'); burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Segmented controls (single choice) ---------- */
  document.querySelectorAll('.seg').forEach(function (seg) {
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      seg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      seg.dispatchEvent(new CustomEvent('seg:change', { detail: b.getAttribute('data-value') }));
    });
  });

  /* ---------- Works list: status filter + search ---------- */
  var table = document.querySelector('[data-works]');
  if (table) {
    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr, .logo-card'));
    var filter = 'all', q = '';
    var empty = document.querySelector('[data-empty]');
    function apply() {
      var shown = 0;
      rows.forEach(function (r) {
        var okF = filter === 'all' || (r.getAttribute('data-tags') || '').indexOf(filter) !== -1;
        var okQ = !q || r.textContent.toLowerCase().indexOf(q) !== -1;
        r.hidden = !(okF && okQ); if (!r.hidden) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    }
    var seg = document.querySelector('[data-status-filter]');
    if (seg) seg.addEventListener('seg:change', function (e) { filter = e.detail; apply(); });
    var search = document.querySelector('[data-works-search]');
    if (search) search.addEventListener('input', function () { q = search.value.trim().toLowerCase(); apply(); });
  }

  /* ---------- Editor: EN / TH switch ---------- */
  var lang = document.querySelector('[data-lang-switch]');
  if (lang) {
    lang.addEventListener('seg:change', function (e) {
      var l = e.detail;
      document.querySelectorAll('[data-lang]').forEach(function (el) { el.hidden = el.getAttribute('data-lang') !== l; });
      document.querySelectorAll('[data-lang-name]').forEach(function (el) { el.textContent = l === 'th' ? 'ภาษาไทย' : 'English'; });
      updateCounts();
    });
  }

  /* character counters for SEO fields + live Google preview */
  function updateCounts() {
    document.querySelectorAll('[data-count]').forEach(function (inp) {
      if (inp.closest('[hidden]')) return;
      var max = +inp.getAttribute('data-count');
      var out = document.getElementById(inp.getAttribute('data-count-out'));
      if (out) { out.textContent = inp.value.length + ' / ' + max; out.classList.toggle('count--over', inp.value.length > max); }
      var mirror = document.getElementById(inp.getAttribute('data-mirror'));
      if (mirror) mirror.textContent = inp.value;
    });
  }
  document.querySelectorAll('[data-count]').forEach(function (inp) { inp.addEventListener('input', updateCounts); });
  updateCounts();

  /* save button feedback (prototype only) */
  document.querySelectorAll('[data-save]').forEach(function (save) {
    save.addEventListener('click', function () {
      document.querySelectorAll('[data-saved]').forEach(function (s) { s.textContent = 'Saved · just now'; });
    });
  });

  /* ---------- In-page tabs (Items / Page intro / SEO) ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (bar) {
    var tabs = Array.prototype.slice.call(bar.querySelectorAll('[role="tab"]'));
    function show(t, push) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (push && history.replaceState) history.replaceState(null, '', '#' + t.getAttribute('data-tab'));
      updateCounts();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t, true); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return;
        var n = tabs[(j + tabs.length) % tabs.length]; n.focus(); show(n, true);
      });
    });
    var start = tabs.filter(function (t) { return '#' + t.getAttribute('data-tab') === location.hash; })[0] || tabs[0];
    show(start, false);
  });

  /* ---------- Dialogs ---------- */
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { var d = document.getElementById(o.getAttribute('data-open')); if (d && d.showModal) { d.showModal(); var f = d.querySelector('input,select,textarea'); if (f) f.focus(); } return; }
    var c = e.target.closest('[data-close]');
    if (c) { var dl = c.closest('dialog'); if (dl) dl.close(); if (c.hasAttribute('data-toast')) toast(c.getAttribute('data-toast')); }
  });

  /* ---------- Pick list (Positions) ---------- */
  document.querySelectorAll('[data-pick]').forEach(function (list) {
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      list.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-current', x === b ? 'true' : 'false'); });
      document.querySelectorAll('[data-pick-en]').forEach(function (el) { el.value = b.getAttribute('data-en'); });
      document.querySelectorAll('[data-pick-th]').forEach(function (el) { el.value = b.getAttribute('data-th'); });
      document.querySelectorAll('[data-pick-name]').forEach(function (el) { el.textContent = b.getAttribute('data-en'); });
    });
  });

  /* ---------- Small helpers ---------- */
  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1800);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-toast]:not([data-close])'); if (t) { e.preventDefault(); toast(t.getAttribute('data-toast')); }
  });
})();
