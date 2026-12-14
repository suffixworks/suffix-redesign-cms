/* SUFFIX CMS prototype: Inbox (Messages + Job applicants).
   Only shows what the current database already stores:
   contact_form: service, full_name, phone_number, email, message, created_at
   register_careers: fullName, phone, email, cv, createdAt, careersId
   No read / handled / stage / note fields. Sample data only, nothing is saved. */
(function () {
  'use strict';
  var root = document.querySelector('[data-inbox]');
  if (!root) return;
  var KIND = root.getAttribute('data-inbox'); // "messages" | "applicants"
  var TODAY = new Date('2026-12-10T12:00:00'); // fixed "today" for the demo
  var RECENT_DAYS = 7;

  var SERVICES = { mc: 'Marketing & Communication', wa: 'Website & Application' };

  var MESSAGES = [
    { id: 1,  name: 'บริษัท อรุณ เทรดดิ้ง', th: true, svc: 'wa', d: '2026-12-09', email: 'lead1@example.test', phone: '091-482-1937', text: 'อยากปรับเว็บไซต์องค์กรใหม่ทั้งหมด พร้อมระบบ CMS ภาษาไทย/อังกฤษ' },
    { id: 2,  name: 'Sarah Chen', svc: 'mc', d: '2026-12-06', email: 'lead2@example.test', phone: '098-210-5543', text: 'We need a digital strategy for our regional launch in Q2.' },
    { id: 3,  name: 'คุณวิภาวี', th: true, svc: 'wa', d: '2026-12-03', email: 'lead3@example.test', phone: '095-337-0812', text: 'สนใจทำแอปสะสมแต้มสำหรับร้านกาแฟ 30 สาขา' },
    { id: 4,  name: 'Mark Thompson', svc: 'mc', d: '2026-11-30', email: 'lead4@example.test', phone: '092-764-2290', text: 'Looking for an agency to run our social media in Thailand.' },
    { id: 5,  name: 'คุณประยุทธ', th: true, svc: 'mc', d: '2026-11-27', email: 'lead5@example.test', phone: '097-118-6604', text: 'ต้องการทำ SEO และ AEO ให้เว็บอีคอมเมิร์ซ' },
    { id: 6,  name: 'Nok Supaporn', svc: 'wa', d: '2026-11-24', email: 'lead6@example.test', phone: '093-905-4471', text: 'Could we book a call to discuss a booking platform for our clinic?' },
    { id: 7,  name: 'คุณธนพร', th: true, svc: 'mc', d: '2026-11-21', email: 'lead7@example.test', phone: '096-251-3398', text: 'อยากได้ใบเสนอราคาสำหรับ redesign brand identity' },
    { id: 8,  name: 'Alex Rivera', svc: 'wa', d: '2026-11-18', email: 'lead8@example.test', phone: '099-640-7125', text: 'Interested in a headless CMS migration, timeline about 4 months.' },
    { id: 9,  name: 'คุณจิราพร', th: true, svc: 'wa', d: '2026-11-15', email: 'lead9@example.test', phone: '094-583-9016', text: 'ขอข้อมูลแพ็กเกจดูแลเว็บไซต์รายเดือน' },
    { id: 10, name: 'Liam Murphy', svc: 'mc', d: '2026-11-12', email: 'lead10@example.test', phone: '091-327-8842', text: 'Do you work with hospitality brands? We have 6 properties.' },
    { id: 11, name: 'คุณสุรเชษฐ์', th: true, svc: 'mc', d: '2026-11-09', email: 'lead11@example.test', phone: '098-472-1163', text: 'ต้องการทำแผนสื่อออนไลน์สำหรับเปิดตัวคอนโดใหม่' },
    { id: 12, name: 'Mai Nguyen', svc: 'wa', d: '2026-11-06', email: 'lead12@example.test', phone: '092-016-5579', text: 'Hi! We are a startup looking for UX research support.' }
  ];

  var APPLICANTS = [
    { id: 1,  name: 'Daniel Park', role: 'UX/UI Designer', d: '2026-12-08', email: 'applicant3@example.test', phone: '089-431-2207', cv: 'Daniel_Park_CV.pdf' },
    { id: 2,  name: 'Kenji Sato', role: 'Frontend Developer', d: '2026-12-05', email: 'applicant9@example.test', phone: '086-920-1184', cv: 'Kenji_Sato_Resume.pdf' },
    { id: 3,  name: 'วรรณภา จันทร์เพ็ญ', th: true, role: 'Creative Director', d: '2026-11-25', email: 'applicant8@example.test', phone: '081-775-3020', cv: 'Wannapa_Portfolio.pdf' },
    { id: 4,  name: 'ธีรวัฒน์ ศรีวงศ์', th: true, role: 'Frontend Developer', d: '2026-11-20', email: 'applicant7@example.test', phone: '084-106-9951', cv: 'Teerawat_CV.pdf' },
    { id: 5,  name: 'Emma Wilson', role: 'UX/UI Designer', d: '2026-11-15', email: 'applicant6@example.test', phone: '087-662-4318', cv: '' },
    { id: 6,  name: 'นภัสสร มีสุข', th: true, role: 'Creative Director', d: '2026-11-10', email: 'applicant5@example.test', phone: '082-390-7764', cv: 'Napatsorn_CV.pdf' },
    { id: 7,  name: 'ปิยะพงษ์ ทองดี', th: true, role: 'Frontend Developer', d: '2026-11-05', email: 'applicant4@example.test', phone: '085-218-0049', cv: 'Piyapong_Resume.pdf' },
    { id: 8,  name: 'กมลวรรณ สุขสวัสดิ์', th: true, role: 'UX/UI Designer', d: '2026-10-31', email: 'applicant2@example.test', phone: '083-547-6612', cv: 'Kamonwan_CV.pdf' },
    { id: 9,  name: 'สมชาย ใจดี', th: true, role: 'Creative Director', d: '2026-10-26', email: 'applicant1@example.test', phone: '081-904-2235', cv: '' },
    { id: 10, name: 'อภิชาติ แสนดี', th: true, role: 'Content Strategist', d: '2026-10-21', email: 'applicant10@example.test', phone: '089-013-5587', cv: 'Apichat_CV.pdf' },
    { id: 11, name: 'รุ่งนภา พึ่งบุญ', th: true, role: 'Frontend Developer', d: '2026-10-16', email: 'applicant11@example.test', phone: '086-771-3409', cv: 'Rungnapa_CV.pdf' }
  ];

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function parse(iso) { return new Date(iso + 'T12:00:00'); }
  function daysAgo(it) { return Math.round((TODAY - parse(it.d)) / 864e5); }
  function short(it) { var n = daysAgo(it); if (n === 0) return 'Today'; if (n === 1) return 'Yesterday'; var x = parse(it.d); return x.getDate() + ' ' + MONTHS[x.getMonth()]; }
  function long(it) { var x = parse(it.d); return x.getDate() + ' ' + MONTHS[x.getMonth()] + ' ' + x.getFullYear(); }
  function recent(it) { return daysAgo(it) <= RECENT_DAYS; }

  var data = KIND === 'messages' ? MESSAGES : APPLICANTS;
  var state = { filter: 'all', q: '', role: '', sel: null };

  var listEl = root.querySelector('[data-list]');
  var detailEl = root.querySelector('[data-detail]');
  var emptyEl = root.querySelector('[data-list-empty]');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function byId(id) { for (var i = 0; i < data.length; i++) if (data[i].id === id) return data[i]; return null; }
  function toast(msg) {
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1800);
  }

  function matches(it) {
    if (state.filter === '7' && daysAgo(it) > 7) return false;
    if (state.filter === '30' && daysAgo(it) > 30) return false;
    if (state.role && it.role !== state.role) return false;
    if (state.q) {
      var hay = (it.name + ' ' + it.email + ' ' + (it.text || '') + ' ' + (it.role || '')).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  /* counts in the filter buttons + sidebar badge (= received in the last 7 days) */
  function counts() {
    var set = function (k, n) { var el = root.querySelector('[data-count-for="' + k + '"]'); if (el) el.textContent = n; };
    var n7 = data.filter(function (x) { return daysAgo(x) <= 7; }).length;
    set('7', n7);
    set('30', data.filter(function (x) { return daysAgo(x) <= 30; }).length);
    set('all', data.length);
    var badge = document.querySelector('.nav__link[data-key="' + KIND + '"] .nav__badge');
    if (badge) { badge.innerHTML = '<span class="sr-only">in the last 7 days: </span>' + n7; badge.hidden = n7 === 0; }
    var sub = document.querySelector('[data-unread-line]');
    if (sub) sub.textContent = n7 + ' in the last 7 days · ' + data.length + ' total';
  }

  function renderList() {
    var items = data.filter(matches);
    listEl.innerHTML = items.map(function (it) {
      var cur = it.id === state.sel ? 'true' : 'false';
      var isNew = recent(it) ? '<span class="tag tag--new">New</span> ' : '';
      var meta = KIND === 'messages' ? isNew + esc(SERVICES[it.svc]) : isNew + esc(it.role);
      var text = KIND === 'messages'
        ? '<span class="row__text"' + (it.th ? ' lang="th"' : '') + '>' + esc(it.text) + '</span>'
        : '<span class="row__text">' + (it.cv ? 'CV attached' : 'No CV attached') + '</span>';
      return '<li><button type="button" class="row" data-id="' + it.id + '" aria-current="' + cur + '">' +
        '<span class="row__body"><span class="row__top"><span class="row__name"' + (it.th ? ' lang="th"' : '') + '>' + esc(it.name) + '</span><span class="row__time">' + esc(short(it)) + '</span></span>' +
        '<span class="row__meta">' + meta + '</span>' + text + '</span></button></li>';
    }).join('');
    emptyEl.hidden = items.length !== 0;
  }

  function renderDetail() {
    var it = byId(state.sel);
    if (!it) {
      detailEl.innerHTML = '<div class="inbox__empty" style="margin:auto">Select a ' + (KIND === 'messages' ? 'message' : 'applicant') + ' to read it.</div>';
      return;
    }
    var nameLang = it.th ? ' lang="th"' : '';
    var subject = KIND === 'messages' ? 'Re: your enquiry to SUFFIX' : 'Your application to SUFFIX';
    var bar = '<div class="detail__bar"><button type="button" class="btn btn--sm back" data-act="back">← Back</button><div class="actions">' +
      '<a class="btn btn--sm btn--primary" href="mailto:' + esc(it.email) + '?subject=' + encodeURIComponent(subject) + '">' + (KIND === 'messages' ? 'Reply by email' : 'Email applicant') + '</a>' +
      '<button type="button" class="btn btn--sm" data-act="copy">Copy email</button>' +
      '<button type="button" class="btn btn--sm btn--danger" data-act="delete">Delete</button></div></div>';
    var facts = '<dl class="facts"><div><dt>Email</dt><dd><a href="mailto:' + esc(it.email) + '">' + esc(it.email) + '</a></dd></div>' +
      '<div><dt>Phone</dt><dd><a href="tel:' + esc(it.phone.replace(/-/g, '')) + '">' + esc(it.phone) + '</a></dd></div>';
    var body = '<div class="detail__body">';
    if (KIND === 'messages') {
      body += '<div class="stack" style="gap:8px"><h2 class="detail__name"' + nameLang + '>' + esc(it.name) + '</h2>' +
              '<span class="muted small">Sent from the contact form · ' + esc(long(it)) + '</span></div>' +
              '<blockquote class="quote"' + nameLang + '>' + esc(it.text) + '</blockquote>' +
              facts + '<div><dt>Interested in</dt><dd>' + esc(SERVICES[it.svc]) + '</dd></div>' +
              '<div><dt>Received</dt><dd>' + esc(long(it)) + '</dd></div></dl>';
    } else {
      body += '<div class="stack" style="gap:8px"><h2 class="detail__name"' + nameLang + '>' + esc(it.name) + '</h2>' +
              '<span class="muted small">Applied for <strong style="color:var(--ink)">' + esc(it.role) + '</strong> · ' + esc(long(it)) + '</span></div>' +
              (it.cv
                ? '<div class="file"><span class="file__icon" aria-hidden="true">PDF</span><span style="flex:1;min-width:0"><strong style="display:block;overflow-wrap:anywhere">' + esc(it.cv) + '</strong><span class="small muted">Opens in a new tab</span></span><a class="btn btn--sm" href="#" data-act="cv">Open CV</a></div>'
                : '<div class="file"><span class="file__icon" aria-hidden="true" style="background:var(--chip);color:var(--muted)">—</span><span class="muted">No CV attached. Ask the applicant by email.</span></div>') +
              facts + '<div><dt>Position</dt><dd><a href="#">' + esc(it.role) + ' ↗</a></dd></div>' +
              '<div><dt>Applied</dt><dd>' + esc(long(it)) + '</dd></div></dl>';
    }
    detailEl.innerHTML = bar + body + '</div>';
  }

  function render() { counts(); renderList(); renderDetail(); }

  function select(id, focusDetail) {
    state.sel = id;
    root.classList.add('is-reading');
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    renderList(); renderDetail();
    if (focusDetail) { var h = detailEl.querySelector('.detail__name'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }

  listEl.addEventListener('click', function (e) {
    var b = e.target.closest('.row'); if (b) select(+b.getAttribute('data-id'), window.matchMedia('(max-width:900px)').matches);
  });

  detailEl.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]'); if (!a) return;
    var it = byId(state.sel); var act = a.getAttribute('data-act');
    if (act === 'back') { root.classList.remove('is-reading'); var r = listEl.querySelector('[aria-current="true"]'); if (r) r.focus(); return; }
    if (!it) return;
    if (act === 'copy') {
      if (navigator.clipboard) navigator.clipboard.writeText(it.email).catch(function () {});
      toast('Copied ' + it.email);
    }
    if (act === 'cv') { e.preventDefault(); toast('Prototype: opens the PDF in the real CMS'); }
    if (act === 'delete') {
      var what = KIND === 'messages' ? 'this message' : 'this application and its CV file';
      if (!window.confirm('Delete ' + what + ' from ' + it.name + '? This cannot be undone.')) return;
      data.splice(data.indexOf(it), 1);
      state.sel = null; root.classList.remove('is-reading');
      if (history.replaceState) history.replaceState(null, '', location.pathname);
      toast('Deleted'); render();
    }
  });

  var seg = root.querySelector('[data-filter]');
  if (seg) seg.addEventListener('seg:change', function (e) { state.filter = e.detail; renderList(); });
  var q = root.querySelector('[data-search]');
  if (q) q.addEventListener('input', function () { state.q = q.value.trim().toLowerCase(); renderList(); });
  var role = root.querySelector('[data-role]');
  if (role) role.addEventListener('change', function () { state.role = role.value; renderList(); });

  var exp = document.querySelector('[data-export]');
  if (exp) exp.addEventListener('click', function () { toast('Prototype: CSV export of ' + data.filter(matches).length + ' rows'); });

  /* open the item in the URL hash (links from the Dashboard) */
  counts(); renderList();
  var fromHash = parseInt(location.hash.slice(1), 10);
  if (fromHash && byId(fromHash)) { select(fromHash, false); } else { renderDetail(); }
  window.addEventListener('hashchange', function () {
    var id = parseInt(location.hash.slice(1), 10);
    if (id && byId(id) && id !== state.sel) select(id, false);
  });
})();
