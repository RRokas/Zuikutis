/* Administravimo demo: apžvalga, vaikai, žinutės, paraiškos. */
(function () {
  var D = Z.data, esc = Z.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var view = $('#view'), drawer = $('#drawer'), modal = $('#modal');
  var SESSION = 'zuikutis-admin';

  function freshUi() {
    return {
      kidsGroup: 'all', kidsFlag: 'all', kidsQuery: '', appsFilter: 'all', freshMsg: null,
      compose: { target: { type: 'all' }, channels: { sms: true, email: true }, text: '', pickQuery: '' },
    };
  }
  var ui = freshUi();

  /* ---------- Pagalbinės ---------- */
  var STATUS = {
    nauja: { label: 'Nauja', cls: 'orange' },
    susisiekta: { label: 'Susisiekta', cls: 'blue' },
    laukia: { label: 'Laukia vietos', cls: 'grey' },
    priimta: { label: 'Priimta', cls: 'green' },
  };
  function ico(id, cls) { return '<svg class="' + (cls || 'ico') + '"><use href="#' + id + '"/></svg>'; }
  function art(id, style) {
    var vb = id === 'butterfly' ? '0 0 100 80' : id === 'rosette' ? '0 0 100 132' : '0 0 100 100';
    return '<svg class="art" viewBox="' + vb + '"' + (style ? ' style="' + style + '"' : '') + '><use href="#' + id + '"/></svg>';
  }
  function fullName(c) { return c.firstName + ' ' + c.lastName; }
  function initials(c) { return (c.firstName[0] || '') + (c.lastName[0] || ''); }
  function avatar(c, extra) {
    var g = Z.group(c.groupId);
    return '<span class="avatar ' + (g ? g.color : '') + ' ' + (extra || '') + '" aria-hidden="true">' + esc(initials(c)) + '</span>';
  }
  function groupChip(g) { return '<span class="chip ' + g.color + '">' + esc(g.name) + '</span>'; }
  function byName(a, b) { return fullName(a).localeCompare(fullName(b), 'lt'); }
  function isoDate(s) { return s.slice(0, 10); }
  function accusativeWeekday(s) { return Z.weekday(s).replace(/is$/, 'į'); }
  function familyWord(n) { return Z.plural(n, ['šeima', 'šeimos', 'šeimų']); }
  function kidsWord(n) { return Z.plural(n, ['vaikas', 'vaikai', 'vaikų']); }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.innerHTML = ico('i-check', '') + '<span>' + msg + '</span>';
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3600);
  }
  function confirmBox(title, html, okLabel, onOk) {
    modal.innerHTML = '<h2>' + title + '</h2><p>' + html + '</p><div class="acts">' +
      '<button type="button" class="btn btn-ghost" data-m="cancel">Atšaukti</button>' +
      '<button type="button" class="btn" data-m="ok">' + okLabel + '</button></div>';
    modal.showModal();
    modal.onclick = function (e) {
      var b = e.target.closest('[data-m]');
      if (e.target === modal || (b && b.dataset.m === 'cancel')) modal.close();
      if (b && b.dataset.m === 'ok') { modal.close(); onOk(); }
    };
  }

  /* ---------- Gavėjai ---------- */
  function targetChildren(t) {
    var kids = Z.children();
    if (t.type === 'group') return kids.filter(function (c) { return c.groupId === t.groupId; });
    if (t.type === 'unpaid') return kids.filter(function (c) { return !c.paid; });
    if (t.type === 'family') { var c = t.childId && Z.child(t.childId); return c ? [c] : []; }
    return kids;
  }
  function targetLabel(t) {
    if (t.type === 'group') return 'Grupė „' + Z.group(t.groupId).name + '“';
    if (t.type === 'unpaid') return 'Neapmokėję už ' + D.feeMonth.acc;
    if (t.type === 'family') { var c = Z.child(t.childId); return c ? fullName(c) + ' (tėveliai)' : 'Viena šeima'; }
    return 'Visi tėveliai';
  }
  function recipients(t) {
    var kids = targetChildren(t), contacts = [];
    kids.forEach(function (c) { c.parents.forEach(function (p) { contacts.push({ child: c, p: p }); }); });
    return {
      kids: kids, contacts: contacts,
      sms: contacts.filter(function (x) { return x.p.phone; }).length,
      email: contacts.filter(function (x) { return x.p.email; }).length,
    };
  }

  /* ---------- Prisijungimas ---------- */
  function loggedIn() { try { return sessionStorage.getItem(SESSION) === '1'; } catch (e) { return true; } }
  function showApp() { $('#login').hidden = true; $('#app').hidden = false; route(); }
  function showLogin() { $('#app').hidden = true; $('#login').hidden = false; }
  $('#loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    try { sessionStorage.setItem(SESSION, '1'); } catch (err) { /* nieko */ }
    showApp();
  });

  /* ---------- Maršrutai ---------- */
  var VIEWS = { apzvalga: renderOverview, vaikai: renderKids, zinutes: renderMessages, paraiskos: renderApps };
  function current() { var n = location.hash.slice(1); return VIEWS[n] ? n : 'apzvalga'; }
  function route() {
    var name = current();
    $$('.side-nav a').forEach(function (a) {
      var on = a.dataset.view === name;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    VIEWS[name]();
    updateNavCount();
    window.scrollTo(0, 0);
  }
  function rerender() { VIEWS[current()](); updateNavCount(); }
  function go(name) { if (location.hash === '#' + name) route(); else location.hash = name; }
  window.addEventListener('hashchange', function () { if (loggedIn()) route(); });
  function updateNavCount() {
    var n = Z.applications().filter(function (a) { return a.status === 'nauja'; }).length;
    var el = $('#navCount');
    el.hidden = !n;
    el.textContent = n;
  }

  /* ==========================================================
     APŽVALGA
     ========================================================== */
  function renderOverview() {
    var kids = Z.children(), today = Z.today(), month = today.getMonth(), hour = new Date().getHours();
    var greet = hour < 11 ? 'Labas rytas' : hour < 18 ? 'Laba diena' : 'Labas vakaras';
    var freeNow = D.groups.reduce(function (s, g) { return s + Z.seats(D.currentYear, g.id).free; }, 0);
    var newApps = Z.applications().filter(function (a) { return a.status === 'nauja'; }).length;
    var unpaid = kids.filter(function (c) { return !c.paid; });
    var bdays = kids.filter(function (c) { return Z.parseDate(c.birthDate).getMonth() === month; })
      .sort(function (a, b) { return Z.parseDate(a.birthDate).getDate() - Z.parseDate(b.birthDate).getDate(); });
    var events = D.events.filter(function (e) { return Z.parseDate(e.date) >= today; }).slice(0, 4);
    if (!events.length) events = D.events.slice(-3);

    var h = '<header class="view-head"><div><h1>' + greet + '! 👋</h1><p>Šiandien – ' + Z.weekday(today) + ', ' + Z.fmtDate(today) +
      ' · ' + esc(Z.year(D.currentYear).label) + '</p></div>' +
      '<button type="button" class="btn btn-blue" data-action="msg-all">' + ico('i-chat') + ' Rašyti visiems tėveliams</button></header>';

    h += '<div class="stats">' +
      '<button type="button" class="stat" data-action="goto" data-view="vaikai">' + art('rosette', '--ear:#7cc8f2') +
      '<span class="n">' + kids.length + '</span><span class="l">Vaikų studijoje</span><span class="s">' + D.groups.length + ' grupės</span></button>' +
      '<a class="stat" href="../vietos.html" target="_blank" rel="noopener">' + art('carrot') +
      '<span class="n">' + freeNow + '</span><span class="l">Laisvos vietos</span><span class="s">' + esc(Z.year(D.currentYear).label) + '</span></a>' +
      '<button type="button" class="stat' + (newApps ? ' attn' : '') + '" data-action="goto" data-view="paraiskos">' + art('butterfly') +
      '<span class="n">' + newApps + '</span><span class="l">Naujos paraiškos</span><span class="s">Laukia atsakymo</span></button>' +
      '<button type="button" class="stat' + (unpaid.length ? ' attn' : '') + '" data-action="remind-unpaid">' + art('apple') +
      '<span class="n">' + unpaid.length + '</span><span class="l">Neapmokėta už ' + esc(D.feeMonth.acc) + '</span><span class="s">Spauskite – priminsime</span></button>' +
      '</div>';

    h += '<h2 class="block-title">Grupės</h2><div class="group-cards">' + D.groups.map(function (g) {
      var s = Z.seats(D.currentYear, g.id), gk = kids.filter(function (c) { return c.groupId === g.id; });
      var al = gk.filter(function (c) { return c.allergies; }).length, np = gk.filter(function (c) { return !c.photoConsent; }).length;
      var up = gk.filter(function (c) { return !c.paid; }).length;
      return '<article class="gcard" data-color="' + g.color + '">' +
        '<div class="gcard-top">' + art(g.icon) + '<div><h3>' + esc(g.name) + '</h3><small>' + esc(g.type) + ' · ' + g.years[D.currentYear].birthYear + ' m. gim.</small></div></div>' +
        '<div class="when">' + ico('i-calendar') + '<span>' + esc(g.days) + ', <span class="nowrap">' + esc(g.time) + '</span></span></div>' +
        '<div class="bar-label"><span>' + kidsWord(s.taken) + '</span><span class="muted">' + (s.free ? 'laisva: ' + s.free : 'pilna') + ' / ' + s.capacity + '</span></div>' +
        '<div class="bar"><i style="width:' + Math.round(s.taken / s.capacity * 100) + '%"></i></div>' +
        '<div class="tags">' +
        (al ? '<span class="chip red">' + ico('i-alert') + al + ' su alergijomis</span>' : '') +
        (np ? '<span class="chip grey">' + ico('i-nocamera') + np + ' be foto sutikimo</span>' : '') +
        (up ? '<span class="chip orange">' + ico('i-euro') + up + ' neapmokėję</span>' : '') +
        '</div>' +
        '<div class="acts"><button type="button" class="btn btn-sm btn-ghost" data-action="kids-group" data-group="' + g.id + '">Vaikų sąrašas</button>' +
        '<button type="button" class="btn btn-sm btn-blue" data-action="msg-group" data-group="' + g.id + '">' + ico('i-chat') + ' Rašyti grupei</button></div>' +
        '</article>';
    }).join('') + '</div>';

    h += '<div class="grid-2">';
    h += '<section class="panel"><h2>' + art('cake') + 'Gimtadieniai – ' + Z.monthName(month).toLowerCase() + '</h2>';
    if (bdays.length) {
      h += '<ul class="list">' + bdays.map(function (c) {
        var b = Z.parseDate(c.birthDate), thisYear = new Date(today.getFullYear(), b.getMonth(), b.getDate());
        var turns = today.getFullYear() - b.getFullYear(), past = thisYear < today;
        var isToday = thisYear.getTime() === today.getTime();
        return '<li>' + avatar(c) + '<div class="grow"><b>' + esc(fullName(c)) + '</b><span class="sub">' + esc(Z.group(c.groupId).name) + ' · ' +
          Z.fmtDate(thisYear) + ' · ' + (isToday ? '<b style="display:inline;color:var(--red)">šiandien ' + turns + ' m.!</b>' : (past ? 'sukako ' : 'sukaks ') + turns + ' m.') + '</span></div>' +
          '<button type="button" class="btn btn-sm' + (past && !isToday ? ' btn-ghost' : '') + '" data-action="msg-birthday" data-child="' + c.id + '">🎂 Pasveikinti</button></li>';
      }).join('') + '</ul>';
    } else {
      h += '<p class="muted">Šį mėnesį gimtadienių nėra.</p>';
    }
    h += '</section>';

    h += '<section class="panel"><h2>' + art('fir') + 'Artimiausi renginiai</h2><ul class="list events">' + events.map(function (e, i) {
      return '<li><span class="stamp">' + Z.fmtStamp(e.date) + '</span><div class="grow"><b>' + esc(e.title) + '</b><span class="sub">' +
        esc(e.time) + ' val. · ' + esc(e.who) + '</span></div>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-action="msg-event" data-date="' + e.date + '">Priminti</button></li>';
    }).join('') + '</ul></section>';
    h += '</div>';
    view.innerHTML = h;
  }

  /* ==========================================================
     VAIKAI
     ========================================================== */
  var FLAGS = {
    allergy: { label: 'Alergijos', icon: 'i-alert', test: function (c) { return c.allergies; } },
    unpaid: { label: 'Neapmokėta', icon: 'i-euro', test: function (c) { return !c.paid; } },
    nophoto: { label: 'Be foto sutikimo', icon: 'i-nocamera', test: function (c) { return !c.photoConsent; } },
  };
  function renderKids() {
    view.innerHTML = '<header class="view-head"><div><h1>Vaikai</h1><p id="kidsSummary"></p></div></header>' +
      '<div class="toolbar">' +
      '<label class="search"><span class="sr-only">Paieška</span>' + ico('i-search', '') +
      '<input id="kidSearch" type="search" placeholder="Ieškoti vaiko, tėvelio ar telefono…" value="' + esc(ui.kidsQuery) + '"></label>' +
      '<div class="filters" id="groupFilters"></div><div class="filters" id="flagFilters"></div></div>' +
      '<div class="kids" id="kidsList"></div>' +
      '<div class="legend"><span><span class="flag allergy">' + ico('i-alert', '') + '</span>alergija</span>' +
      '<span><span class="flag unpaid">' + ico('i-euro', '') + '</span>neapmokėta už ' + esc(D.feeMonth.acc) + '</span>' +
      '<span><span class="flag nophoto">' + ico('i-nocamera', '') + '</span>nesutinka, kad būtų fotografuojamas</span>' +
      '<span><span class="flag new">' + ico('i-star', '') + '</span>naujai priimtas</span></div>';
    $('#kidSearch').addEventListener('input', function () { ui.kidsQuery = this.value; updateKids(); });
    updateKids();
  }
  function updateKids() {
    var all = Z.children();
    var inGroup = all.filter(function (c) { return ui.kidsGroup === 'all' || c.groupId === ui.kidsGroup; });
    $('#groupFilters').innerHTML =
      '<button type="button" class="filter" data-action="kfilter-group" data-group="all" aria-pressed="' + (ui.kidsGroup === 'all') + '">Visi <small>' + all.length + '</small></button>' +
      D.groups.map(function (g) {
        var n = all.filter(function (c) { return c.groupId === g.id; }).length;
        return '<button type="button" class="filter" data-action="kfilter-group" data-group="' + g.id + '" aria-pressed="' + (ui.kidsGroup === g.id) + '">' +
          esc(g.name) + ' <small>' + n + '</small></button>';
      }).join('');
    $('#flagFilters').innerHTML = Object.keys(FLAGS).map(function (k) {
      var f = FLAGS[k], n = inGroup.filter(f.test).length;
      return '<button type="button" class="filter" data-action="kfilter-flag" data-flag="' + k + '" aria-pressed="' + (ui.kidsFlag === k) + '">' +
        ico(f.icon, '') + esc(f.label) + ' <small>' + n + '</small></button>';
    }).join('');

    var q = ui.kidsQuery.trim().toLowerCase(), qd = q.replace(/\D/g, '');
    var list = inGroup.filter(function (c) { return ui.kidsFlag === 'all' || FLAGS[ui.kidsFlag].test(c); }).filter(function (c) {
      if (!q) return true;
      var hay = (fullName(c) + ' ' + c.parents.map(function (p) { return p.name; }).join(' ')).toLowerCase();
      var phones = c.parents.map(function (p) { return p.phone.replace(/\D/g, ''); }).join(' ');
      return hay.indexOf(q) >= 0 || (qd.length >= 3 && phones.indexOf(qd) >= 0);
    }).sort(byName);

    $('#kidsSummary').textContent = kidsWord(list.length) + (ui.kidsGroup === 'all' ? ' visose grupėse' : ' grupėje „' + Z.group(ui.kidsGroup).name + '“');
    if (!list.length) {
      $('#kidsList').innerHTML = '<div class="empty">' + art('rosette', '--ear:#ff9fb5') + 'Nieko neradome. Pabandykite kitą paiešką.</div>';
      return;
    }
    $('#kidsList').innerHTML = '<div class="kids-head" aria-hidden="true"><span></span><span>Vaikas</span><span>Grupė</span><span>Pagrindinis kontaktas</span><span>Žymos</span><span></span></div>' +
      list.map(function (c) {
        var p = c.parents[0], g = Z.group(c.groupId);
        return '<button type="button" class="kid" data-action="open-child" data-child="' + c.id + '">' + avatar(c) +
          '<span><b>' + esc(fullName(c)) + '</b><span class="sub">' + Z.age(c.birthDate) + ' m. · gim. ' + esc(c.birthDate) + '</span></span>' +
          '<span class="c-group">' + groupChip(g) + '</span>' +
          '<span class="c-parent"><b style="font-size:.95rem">' + esc(p.name) + '</b><span class="sub">' + esc(p.relation) + ' · ' + esc(p.phone) + '</span></span>' +
          '<span class="flags">' +
          (c.isNew ? '<span class="flag new" title="Naujai priimtas">' + ico('i-star', '') + '</span>' : '') +
          (c.allergies ? '<span class="flag allergy" title="Alergija: ' + esc(c.allergies) + '">' + ico('i-alert', '') + '</span>' : '') +
          (!c.paid ? '<span class="flag unpaid" title="Neapmokėta">' + ico('i-euro', '') + '</span>' : '') +
          (!c.photoConsent ? '<span class="flag nophoto" title="Be foto sutikimo">' + ico('i-nocamera', '') + '</span>' : '') +
          '</span>' + ico('i-chevron', '') + '</button>';
      }).join('');
  }

  /* ---------- Vaiko kortelė ---------- */
  function openChild(id) {
    var c = Z.child(id); if (!c) return;
    var g = Z.group(c.groupId), att = c.attendance;
    var h = '<div class="drawer-head">' + avatar(c, 'lg') + '<div class="grow"><h2>' + esc(fullName(c)) + '</h2>' +
      '<div class="chips-row">' + groupChip(g) + '<span class="chip grey">' + Z.age(c.birthDate) + ' m.</span>' +
      (c.isNew ? '<span class="chip green">Naujai priimtas</span>' : '') + '</div></div>' +
      '<button type="button" class="icon-btn" data-action="close-drawer" aria-label="Uždaryti">' + ico('i-x', '') + '</button></div>';

    h += '<div class="drawer-body">';
    h += '<div class="drawer-actions"><button type="button" class="btn btn-blue" data-action="msg-family" data-child="' + c.id + '">' + ico('i-chat') + ' Rašyti tėveliams</button>' +
      '<button type="button" class="btn btn-ghost" data-action="call" data-phone="' + esc(c.parents[0].phone) + '">' + ico('i-phone') + ' Skambinti</button></div>';

    h += '<section class="sect"><h3>' + ico('i-users', '') + 'Tėveliai ir kontaktai</h3>' + c.parents.map(function (p, i) {
      return '<div class="parent"><div><b>' + esc(p.name) + '</b> <span class="chip ' + (i === 0 ? 'yellow' : 'grey') + '">' + esc(p.relation) + (i === 0 ? ' · pagrindinis' : '') + '</span></div>' +
        '<div class="meta"><span>' + ico('i-phone', '') + esc(p.phone) + '</span><span>' + ico('i-mail', '') + (p.email ? esc(p.email) : '<i>el. pašto nėra</i>') + '</span></div>' +
        '<div class="acts"><button type="button" class="icon-btn" data-action="call" data-phone="' + esc(p.phone) + '" aria-label="Skambinti ' + esc(p.name) + '">' + ico('i-phone', '') + '</button></div></div>';
    }).join('') + '</section>';

    h += '<section class="sect"><h3>' + ico('i-note', '') + 'Informacija</h3><dl class="info">' +
      '<dt>Gimimo data</dt><dd>' + Z.fmtDateLong(c.birthDate) + '</dd>' +
      '<dt>Grupė</dt><dd>' + esc(g.name) + ' – ' + esc(g.type.toLowerCase()) + '<br><span class="muted small">' + esc(g.days) + ', <span class="nowrap">' + esc(g.time) + '</span></span></dd>' +
      '<dt>Lanko nuo</dt><dd>' + Z.fmtDateLong(c.since) + '</dd>' +
      (att.total ? '<dt>Lankomumas (lapkritis)</dt><dd>' + att.attended + ' iš ' + att.total + ' užsiėmimų<div class="bar" style="margin-top:6px;max-width:220px;--gc:var(--green)"><i style="width:' + Math.round(att.attended / att.total * 100) + '%"></i></div></dd>' : '') +
      '</dl></section>';

    h += '<section class="sect"><h3>' + ico('i-alert', '') + 'Sveikata ir pastabos</h3><dl class="info">' +
      '<dt>Alergijos</dt><dd>' + (c.allergies ? '<span class="chip red">' + esc(c.allergies) + '</span>' : '<span class="muted">Nėra</span>') + '</dd>' +
      '<dt>Pastabos</dt><dd style="font-weight:600">' + (c.notes ? esc(c.notes) : '<span class="muted">—</span>') + '</dd>' +
      '<dt>Gali pasiimti</dt><dd><span style="display:flex;flex-wrap:wrap;gap:6px">' + c.pickup.map(function (p) { return '<span class="chip">' + esc(p) + '</span>'; }).join('') + '</span></dd>' +
      '</dl></section>';

    h += '<section class="sect"><h3>' + ico('i-check', '') + 'Sutikimai ir mokėjimai</h3><dl class="info">' +
      '<dt>Fotografuoti ir skelbti</dt><dd>' + (c.photoConsent ? '<span class="yes">' + ico('i-check', '') + 'Sutinka</span>' : '<span class="no">' + ico('i-x', '') + 'Nesutinka – nefotografuoti</span>') + '</dd>' +
      '<dt>' + esc(D.feeMonth.name) + ' (' + D.feeMonth.amount + ' €)</dt><dd>' + (c.paid ? '<span class="yes">' + ico('i-check', '') + 'Sumokėta</span>'
        : '<span class="no">' + ico('i-x', '') + 'Nesumokėta</span> <button type="button" class="btn btn-sm btn-ghost" style="margin-left:6px" data-action="msg-fee-family" data-child="' + c.id + '">Priminti</button>') + '</dd>' +
      '</dl></section>';
    h += '</div>';
    drawer.innerHTML = h;
    if (!drawer.open) drawer.showModal();
  }
  drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.close(); });

  /* ==========================================================
     ŽINUTĖS
     ========================================================== */
  function renderMessages() {
    view.innerHTML = '<header class="view-head"><div><h1>Žinutės</h1><p>Rašykite visiems tėveliams, vienai grupei ar vienai šeimai – SMS ir el. paštu.</p></div></header>' +
      '<div class="msg-layout"><section class="panel compose" id="compose"></section>' +
      '<section><h2 class="block-title" style="margin-top:0">' + art('notes') + 'Išsiųstos žinutės</h2><div class="history" id="history"></div></section></div>';
    renderCompose();
    renderHistory();
  }

  function renderCompose() {
    var cp = ui.compose, t = cp.target, r = recipients(t);
    var tbtn = function (type, label, extra, gid) {
      var on = t.type === type && (!gid || t.groupId === gid);
      return '<button type="button" class="filter" data-action="target" data-type="' + type + '"' + (gid ? ' data-group="' + gid + '"' : '') +
        ' aria-pressed="' + on + '">' + label + (extra != null ? ' <small>' + extra + '</small>' : '') + '</button>';
    };
    var all = Z.children();
    var h = '<div class="step"><div class="step-title"><i>1</i> Kam siųsti?</div><div class="filters">' +
      tbtn('all', 'Visiems tėveliams', all.length) +
      D.groups.map(function (g) { return tbtn('group', esc(g.name), all.filter(function (c) { return c.groupId === g.id; }).length, g.id); }).join('') +
      tbtn('unpaid', 'Neapmokėjusiems', all.filter(function (c) { return !c.paid; }).length) +
      tbtn('family', ico('i-search', '') + 'Vienai šeimai') + '</div>';

    if (t.type === 'family') {
      var picked = t.childId && Z.child(t.childId);
      if (picked) {
        h += '<div class="picked">' + avatar(picked) + '<div class="grow"><b>' + esc(fullName(picked)) + '</b><div class="muted small">' +
          esc(picked.parents.map(function (p) { return p.name; }).join(', ')) + '</div></div>' +
          '<button type="button" class="icon-btn" data-action="unpick" aria-label="Pasirinkti kitą">' + ico('i-x', '') + '</button></div>';
      } else {
        h += '<div class="picker"><label class="search" style="max-width:none"><span class="sr-only">Ieškoti vaiko</span>' + ico('i-search', '') +
          '<input id="pickInput" type="search" placeholder="Įrašykite vaiko ar tėvelio vardą…" value="' + esc(cp.pickQuery) + '" autocomplete="off"></label>' +
          '<div class="picker-list" id="pickList"></div></div>';
      }
    }

    if (r.kids.length) {
      h += '<div class="recip"><span class="big">Gaus ' + familyWord(r.kids.length) + '</span><div class="row">' +
        (cp.channels.sms ? '<span class="chip">' + ico('i-sms', '') + 'SMS: ' + r.sms + ' tel. nr.</span>' : '') +
        (cp.channels.email ? '<span class="chip">' + ico('i-mail', '') + 'El. paštu: ' + r.email + '</span>' : '') + '</div>' +
        (cp.channels.email && r.email < r.contacts.length ? '<span class="small muted">' + (r.contacts.length - r.email) + ' kontaktai neturi el. pašto' + (cp.channels.sms ? ' – jiems nueis tik SMS.' : '.') + '</span>' : '') +
        '<details><summary>Rodyti gavėjus</summary><ul>' + r.contacts.map(function (x) {
          return '<li><span>' + esc(x.p.name) + ' <span class="muted">(' + esc(x.child.firstName) + ')</span></span><span class="muted">' + esc(x.p.phone) + '</span></li>';
        }).join('') + '</ul></details></div>';
    }
    h += '</div>';

    h += '<div class="step"><div class="step-title"><i>2</i> Kaip siųsti?</div><div class="filters">' +
      '<button type="button" class="filter" data-action="channel" data-ch="sms" aria-pressed="' + cp.channels.sms + '">' + ico('i-sms', '') + 'SMS</button>' +
      '<button type="button" class="filter" data-action="channel" data-ch="email" aria-pressed="' + cp.channels.email + '">' + ico('i-mail', '') + 'El. paštas</button></div></div>';

    h += '<div class="step"><div class="step-title"><i>3</i> Žinutė</div>' +
      '<label class="sr-only" for="tplSelect">Šablonas</label><select id="tplSelect"><option value="">Pasirinkti šabloną (nebūtina)…</option>' +
      D.templates.map(function (tp) { return '<option value="' + tp.id + '">' + esc(tp.title) + '</option>'; }).join('') + '</select>' +
      '<label class="sr-only" for="msgText">Žinutės tekstas</label><textarea id="msgText" placeholder="Mieli tėveliai, …">' + esc(cp.text) + '</textarea>' +
      '<div class="counter"><span id="msgCount"></span><span>Laukus [skliaustuose] pakeiskite savo tekstu</span></div>' +
      '<div class="send-row"><button type="button" class="btn" data-action="send">' + ico('i-send') + ' Siųsti žinutę</button>' +
      '<span class="small muted">Demo – niekas nebus išsiųsta</span></div></div>';

    $('#compose').innerHTML = h;
    $('#msgText').addEventListener('input', function () { cp.text = this.value; updateCounter(); });
    $('#tplSelect').addEventListener('change', function () {
      var tp = D.templates.filter(function (x) { return x.id === this.value; }, this)[0];
      if (!tp) return;
      var child = t.type === 'family' && t.childId && Z.child(t.childId);
      cp.text = tp.text.replace('{vaikas}', child ? child.firstName : 'jūsų vaikutis');
      $('#msgText').value = cp.text;
      updateCounter();
      this.value = '';
      $('#msgText').focus();
    });
    var pick = $('#pickInput');
    if (pick) {
      pick.addEventListener('input', function () { cp.pickQuery = this.value; updatePicker(); });
      updatePicker();
    }
    updateCounter();
  }

  function updatePicker() {
    var q = ui.compose.pickQuery.trim().toLowerCase();
    var list = Z.children().filter(function (c) {
      return !q || (fullName(c) + ' ' + c.parents.map(function (p) { return p.name; }).join(' ')).toLowerCase().indexOf(q) >= 0;
    }).sort(byName).slice(0, 8);
    $('#pickList').innerHTML = list.length ? list.map(function (c) {
      return '<button type="button" data-action="pick" data-child="' + c.id + '">' + avatar(c) + '<span><b>' + esc(fullName(c)) + '</b><small>' +
        esc(Z.group(c.groupId).name) + ' · ' + esc(c.parents.map(function (p) { return p.name; }).join(', ')) + '</small></span></button>';
    }).join('') : '<div class="empty" style="padding:14px">Nieko neradome</div>';
  }

  function updateCounter() {
    var txt = ui.compose.text, chars = Array.from(txt).length;
    var unicode = /[^\x00-\x7F]/.test(txt);
    var single = unicode ? 70 : 160, multi = unicode ? 67 : 153;
    var parts = chars === 0 ? 0 : chars <= single ? 1 : Math.ceil(chars / multi);
    $('#msgCount').textContent = Z.plural(chars, ['simbolis', 'simboliai', 'simbolių']) + (ui.compose.channels.sms && chars ? ' · SMS dalių: ' + parts : '');
  }

  function historyCount(m) {
    if (m.count) return m.count;
    if (m.countOverride) return m.countOverride;
    return targetChildren(m.to).length;
  }
  function renderHistory() {
    $('#history').innerHTML = Z.messages().map(function (m) {
      var n = historyCount(m);
      return '<article class="hmsg' + (ui.freshMsg === m.id ? ' fresh' : '') + '"><div class="hmsg-top"><span class="when">' + Z.fmtDateTime(m.sent) + '</span>' +
        '<span class="chip ' + (m.to.type === 'group' ? Z.group(m.to.groupId).color : m.to.type === 'unpaid' ? 'orange' : m.to.type === 'family' ? 'yellow' : '') + '">' +
        esc(m.toLabel || targetLabel(m.to)) + '</span>' +
        m.channels.map(function (ch) { return '<span class="chip grey">' + ico(ch === 'sms' ? 'i-sms' : 'i-mail', '') + (ch === 'sms' ? 'SMS' : 'El. paštas') + '</span>'; }).join('') +
        '</div><p>' + esc(m.text) + '</p><div class="delivered">' + ico('i-check', '') + 'Pristatyta: ' + familyWord(n) + '</div></article>';
    }).join('');
  }

  function sendMessage() {
    var cp = ui.compose, t = cp.target, r = recipients(t);
    var text = cp.text.trim();
    if (t.type === 'family' && !t.childId) { toast('Pirmiausia pasirinkite šeimą 🙂'); $('#pickInput') && $('#pickInput').focus(); return; }
    if (!cp.channels.sms && !cp.channels.email) { toast('Pasirinkite bent vieną būdą – SMS arba el. paštą'); return; }
    if (!text) { toast('Parašykite žinutės tekstą arba pasirinkite šabloną'); $('#msgText').focus(); return; }
    if (/\[[^\]]+\]/.test(text)) { toast('Žinutėje liko neužpildytų laukų [ … ] – pakeiskite juos savo tekstu'); $('#msgText').focus(); return; }
    var how = cp.channels.sms && cp.channels.email ? 'SMS ir el. paštu' : cp.channels.sms ? 'SMS' : 'el. paštu';
    confirmBox('Siųsti žinutę?', '<b>' + esc(targetLabel(t)) + '</b> – ' + familyWord(r.kids.length) + ', ' + how + '.', ico('i-send') + ' Taip, siųsti', function () {
      var channels = ['sms', 'email'].filter(function (c) { return cp.channels[c]; });
      var m = Z.addMessage({ to: JSON.parse(JSON.stringify(t)), channels: channels, text: text, count: r.kids.length });
      ui.freshMsg = m.id;
      cp.text = '';
      renderCompose();
      renderHistory();
      toast('Žinutė išsiųsta – ją gaus ' + familyWord(r.kids.length) + ' (demo)');
    });
  }

  function startCompose(target, text) {
    ui.compose.target = target;
    ui.compose.pickQuery = '';
    if (text != null) ui.compose.text = text;
    if (drawer.open) drawer.close();
    go('zinutes');
    setTimeout(function () { var ta = $('#msgText'); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } }, 60);
  }
  function tpl(id) { return D.templates.filter(function (t) { return t.id === id; })[0].text; }

  /* ==========================================================
     PARAIŠKOS
     ========================================================== */
  function renderApps() {
    var apps = Z.applications();
    var count = function (s) { return apps.filter(function (a) { return a.status === s; }).length; };
    var list = apps.filter(function (a) { return ui.appsFilter === 'all' || a.status === ui.appsFilter; });
    var fbtn = function (key, label, n) {
      return '<button type="button" class="filter" data-action="afilter" data-f="' + key + '" aria-pressed="' + (ui.appsFilter === key) + '">' + label + ' <small>' + n + '</small></button>';
    };
    var h = '<header class="view-head"><div><h1>Paraiškos</h1><p>Registracijos iš svetainės. Naujausios – viršuje.</p></div>' +
      '<a class="btn btn-ghost" href="../vietos.html#registracija" target="_blank" rel="noopener">' + ico('i-external') + ' Išbandyti registraciją</a></header>' +
      '<div class="filters" style="margin-bottom:18px">' + fbtn('all', 'Visos', apps.length) +
      Object.keys(STATUS).map(function (k) { return fbtn(k, STATUS[k].label, count(k)); }).join('') + '</div>';

    if (!list.length) {
      h += '<div class="panel empty">' + art('rosette', '--ear:#f2c94c') + 'Šioje kategorijoje paraiškų nėra.</div>';
    } else {
      h += '<div class="apps">' + list.map(appCard).join('') + '</div>';
    }
    view.innerHTML = h;
  }

  function appCard(a) {
    var g = Z.group(a.groupId), y = Z.year(a.year), s = Z.seats(a.year, a.groupId), st = STATUS[a.status];
    var c = { firstName: a.child.firstName, lastName: a.child.lastName, groupId: a.groupId };
    var acts;
    if (a.status === 'priimta') {
      acts = '<span class="yes">' + ico('i-check', '') + 'Priimta į „' + esc(g.name) + '“</span>' +
        '<button type="button" class="btn btn-sm btn-ghost" style="margin-left:auto" data-action="app-status" data-id="' + a.id + '" data-status="susisiekta">Atšaukti</button>';
    } else {
      acts = (s.free > 0
        ? '<button type="button" class="btn btn-sm btn-green" data-action="accept" data-id="' + a.id + '">' + ico('i-check') + ' Priimti</button>'
        : '<button type="button" class="btn btn-sm btn-green" disabled title="Grupėje vietų nėra">Vietų nėra</button>') +
        (a.status === 'nauja' ? '<button type="button" class="btn btn-sm btn-ghost" data-action="app-status" data-id="' + a.id + '" data-status="susisiekta">Susisiekta</button>' : '') +
        (a.status !== 'laukia' ? '<button type="button" class="btn btn-sm btn-ghost" data-action="app-status" data-id="' + a.id + '" data-status="laukia">Į laukiančiuosius</button>' : '') +
        '<button type="button" class="icon-btn" data-action="call" data-phone="' + esc(a.parent.phone) + '" aria-label="Skambinti">' + ico('i-phone', '') + '</button>';
    }
    return '<article class="app-card' + (a.isNew && a.status === 'nauja' ? ' just-in' : '') + '">' +
      '<div class="top"><span class="chip ' + st.cls + '">' + st.label + '</span><span>' + (a.isNew ? '🌟 Iš svetainės · ' : '') + 'Gauta ' + Z.fmtDateTime(a.created) + '</span></div>' +
      '<div style="display:flex;gap:12px;align-items:center">' + avatar(c) + '<div><h3>' + esc(a.child.firstName + ' ' + a.child.lastName) + '</h3>' +
      '<span class="muted small" style="font-weight:700">gim. ' + esc(a.child.birthDate) + ' · ' + Z.age(a.child.birthDate) + ' m.</span></div></div>' +
      '<div class="want"><span class="chip grey">' + esc(y.label) + '</span>' + groupChip(g) +
      '<span class="small muted">' + (s.free > 0 ? 'Laisvų vietų: ' + s.free : 'Grupė pilna') + '</span></div>' +
      '<div class="contact-line"><span>' + ico('i-users', '') + esc(a.parent.name) + '</span><span>' + ico('i-phone', '') + esc(a.parent.phone) + '</span>' +
      (a.parent.email ? '<span>' + ico('i-mail', '') + esc(a.parent.email) + '</span>' : '') + '</div>' +
      (a.comment ? '<blockquote>„' + esc(a.comment) + '“</blockquote>' : '') +
      '<div class="acts">' + acts + '</div></article>';
  }

  /* ==========================================================
     Veiksmai
     ========================================================== */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var act = el.dataset.action, d = el.dataset;
    switch (act) {
      case 'goto': go(d.view); break;
      case 'logout':
        try { sessionStorage.removeItem(SESSION); } catch (err) { /* nieko */ }
        showLogin(); break;
      case 'reset':
        confirmBox('Atstatyti demo duomenis?', 'Bus ištrintos per demonstraciją gautos paraiškos, pakeistos būsenos ir išsiųstos žinutės.', 'Atstatyti', function () {
          Z.reset(); ui = freshUi(); route(); toast('Demo duomenys atstatyti');
        }); break;
      case 'kids-group': ui.kidsGroup = d.group; ui.kidsFlag = 'all'; ui.kidsQuery = ''; go('vaikai'); break;
      case 'kfilter-group': ui.kidsGroup = d.group; updateKids(); break;
      case 'kfilter-flag': ui.kidsFlag = ui.kidsFlag === d.flag ? 'all' : d.flag; updateKids(); break;
      case 'open-child': openChild(d.child); break;
      case 'close-drawer': drawer.close(); break;
      case 'call': toast('Demo: čia būtų skambinama numeriu ' + esc(d.phone)); break;

      case 'msg-all': startCompose({ type: 'all' }); break;
      case 'msg-group': startCompose({ type: 'group', groupId: d.group }); break;
      case 'msg-family': startCompose({ type: 'family', childId: d.child }); break;
      case 'msg-birthday': {
        var bc = Z.child(d.child);
        startCompose({ type: 'family', childId: d.child }, tpl('birthday').replace('{vaikas}', bc.firstName));
        break;
      }
      case 'msg-fee-family': startCompose({ type: 'family', childId: d.child }, tpl('fee')); break;
      case 'remind-unpaid': startCompose({ type: 'unpaid' }, tpl('fee')); break;
      case 'msg-event': {
        var ev = D.events.filter(function (x) { return x.date === d.date; })[0];
        startCompose({ type: 'all' }, 'Mieli tėveliai, primename: ' + Z.fmtDate(ev.date) + ' (' + accusativeWeekday(ev.date) + ') ' + ev.time +
          ' val. – ' + ev.title + '! 🎉 Lauksime jūsų ir senelių! Zuikutis 🐰');
        break;
      }
      case 'target': {
        var t = { type: d.type };
        if (d.type === 'group') t.groupId = d.group;
        if (d.type === 'family') t.childId = null;
        ui.compose.target = t; ui.compose.pickQuery = '';
        renderCompose();
        if (d.type === 'family') $('#pickInput').focus();
        break;
      }
      case 'pick': ui.compose.target = { type: 'family', childId: d.child }; renderCompose(); $('#msgText').focus(); break;
      case 'unpick': ui.compose.target = { type: 'family', childId: null }; renderCompose(); $('#pickInput').focus(); break;
      case 'channel': ui.compose.channels[d.ch] = !ui.compose.channels[d.ch]; renderCompose(); break;
      case 'send': sendMessage(); break;

      case 'afilter': ui.appsFilter = d.f; renderApps(); break;
      case 'app-status': {
        Z.setStatus(d.id, d.status); rerender();
        toast(d.status === 'laukia' ? 'Įrašyta į laukiančiųjų sąrašą' : 'Pažymėta: ' + STATUS[d.status].label.toLowerCase());
        break;
      }
      case 'accept': {
        var a = Z.applications().filter(function (x) { return x.id === d.id; })[0], g = Z.group(a.groupId);
        Z.setStatus(a.id, 'priimta'); rerender();
        var left = Z.seats(a.year, a.groupId).free;
        toast('Paraiška priimta: ' + esc(a.child.firstName) + ' → „' + esc(g.name) + '“ (' + esc(Z.year(a.year).label) + '). Laisvų vietų liko: ' + left +
          (a.year === D.currentYear ? ' · matoma skiltyje „Vaikai“' : ''));
        break;
      }
    }
  });

  /* ---------- Paleidimas ---------- */
  if (loggedIn()) showApp(); else showLogin();
})();
