/* Viešojo puslapio logika: dekoracijos, laisvos vietos, registracija. */
(function () {
  var D = Z.data, esc = Z.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Banguoti / žolės kraštai ---------- */
  function edgePath(kind) {
    var W = 1200, H = 34, d = 'M0 ' + H, x;
    if (kind === 'grass') {
      var s = 7;
      d += ' V22';
      for (x = 0; x < W; x += 14) {
        s = (s * 37 + 11) % 97;
        d += ' L' + (x + 7) + ' ' + (2 + (s % 14)) + ' L' + (x + 14) + ' 22';
      }
    } else {
      d += ' V18';
      for (x = 0; x < W; x += 60) d += ' Q' + (x + 30) + ' -6 ' + (x + 60) + ' 18';
    }
    return d + ' V' + H + ' Z';
  }
  $$('svg[data-edge]').forEach(function (svg) {
    svg.setAttribute('viewBox', '0 0 1200 34');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = '<path fill="currentColor" d="' + edgePath(svg.getAttribute('data-edge')) + '"/>';
    if (svg.hasAttribute('data-flip')) svg.style.transform = 'scaleY(-1)';
  });

  /* ---------- Herojus: servetėlė, boružės, popieriniai zuikučiai ---------- */
  var art = $('#heroArt');
  if (art) {
    var bugs = '';
    for (var i = 0; i < 8; i++) {
      var a = -90 + i * 45 + 22.5, rad = a * Math.PI / 180;
      var x = 50 + 41 * Math.cos(rad), y = 50 + 41 * Math.sin(rad);
      bugs += '<svg class="bug art" viewBox="0 0 100 100" style="left:' + (x - 8.5).toFixed(1) + '%;top:' + (y - 8.5).toFixed(1) +
        '%;transform:rotate(' + (a + 90 + (i % 2 ? 14 : -10)) + 'deg)"><use href="#ladybug-leaf"/></svg>';
    }
    art.insertAdjacentHTML('afterbegin', window.zDoily() + bugs);
  }
  var row = $('#bunnyRow');
  if (row) {
    var bunnies = [
      { l: 2, ear: '#f2c94c', r: -8, s: 1 }, { l: 13, ear: '#e0452b', r: 5, s: .86 }, { l: 24, ear: '#4caf50', r: -3, s: 1.05 },
      { l: 66, ear: '#7cc8f2', r: 6, s: .92 }, { l: 77, ear: '#ff9fb5', r: -6, s: 1.08 }, { l: 89, ear: '#b48ad8', r: 4, s: .9 },
    ];
    var html = bunnies.map(function (b, i) {
      return '<svg class="r art" viewBox="0 0 100 132" style="left:' + b.l + '%;--ear:' + b.ear + ';transform:rotate(' + b.r + 'deg) scale(' + b.s +
        ');transform-origin:bottom center"' + (i === 2 || i === 3 ? ' data-hide-sm' : '') + '><use href="#rosette"/></svg>';
    }).join('');
    html += '<svg class="grass" viewBox="0 0 1200 52" preserveAspectRatio="none">' +
      '<path fill="#9fd66b" d="' + edgePath('grass').replace(/V22/g, 'V26') + '" transform="translate(-7 0) scale(1 1.25)"/>' +
      '<path fill="#2b8a57" d="' + edgePath('grass') + '" transform="translate(0 18)"/>' +
      '<rect y="48" width="1200" height="4" fill="#2b8a57"/></svg>';
    row.innerHTML = html;
  }

  /* ---------- Vietų tekstai ---------- */
  function freeInfo(free) {
    if (free <= 0) return { cls: 'none', text: 'Vietų nėra', sub: 'Įrašome į laukiančiųjų sąrašą' };
    if (free === 1) return { cls: 'few', text: 'Liko 1 laisva vieta!', sub: '' };
    return { cls: free <= 3 ? 'few' : 'ok', text: 'Liko ' + Z.plural(free, ['laisva vieta', 'laisvos vietos', 'laisvų vietų']), sub: '' };
  }
  var GROUP_ICON = { ladybug: 'ladybug', sun: 'sun', butterfly: 'butterfly' };
  function groupIcon(g, cls) {
    var vb = g.icon === 'butterfly' ? '0 0 100 80' : '0 0 100 100';
    return '<svg class="art ' + (cls || '') + '" viewBox="' + vb + '"><use href="#' + GROUP_ICON[g.icon] + '"/></svg>';
  }

  /* ---------- Pagrindinio puslapio grupių santrauka ---------- */
  var teaser = $('#groupsTeaser');
  if (teaser) {
    teaser.innerHTML = D.groups.map(function (g) {
      var y = g.years[D.currentYear], s = Z.seats(D.currentYear, g.id), f = freeInfo(s.free);
      return '<div class="gt">' + groupIcon(g) + '<b>' + esc(g.name) + '</b><small>' + esc(g.short) + ' · ' + y.birthYear +
        ' m. gimimo</small><span class="free ' + f.cls + '">' + f.text + '</span></div>';
    }).join('');
  }

  /* ==========================================================
     Laisvų vietų puslapis
     ========================================================== */
  var slotsEl = $('#slots');
  if (!slotsEl) return;

  var params = new URLSearchParams(location.search);
  var yearId = D.years.some(function (y) { return y.id === params.get('metai'); }) ? params.get('metai') : D.currentYear;
  var selectedGroup = null;

  var tabs = $('#yearTabs');
  function renderTabs() {
    tabs.innerHTML = D.years.map(function (y) {
      return '<button type="button" role="tab" aria-selected="' + (y.id === yearId) + '" data-year="' + y.id + '">' + esc(y.label) +
        '<small>' + esc(y.status) + '</small></button>';
    }).join('');
    $('#yearNote').innerHTML = '<svg class="ico"><use href="#i-calendar"/></svg> ' + esc(Z.year(yearId).note);
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-year]');
    if (!b) return;
    yearId = b.getAttribute('data-year');
    selectedGroup = null;
    history.replaceState(null, '', yearId === D.currentYear ? location.pathname : '?metai=' + yearId);
    renderAll();
  });

  function renderSlots() {
    slotsEl.innerHTML = D.groups.filter(function (g) { return g.years[yearId]; }).map(function (g) {
      var y = g.years[yearId], s = Z.seats(yearId, g.id), f = freeInfo(s.free);
      var seats = '';
      for (var i = 0; i < s.capacity; i++) seats += '<svg class="' + (i < s.taken ? 'taken' : 'free') + '" viewBox="0 0 100 100"><use href="#carrot"/></svg>';
      return '<article class="slot' + (selectedGroup === g.id ? ' selected' : '') + '" data-color="' + g.color + '">' +
        '<div class="slot-top">' + groupIcon(g) + '<div><h3>' + esc(g.name) + '</h3><small>' + esc(g.type) + ' · ' + y.birthYear + ' m. gimimo</small></div></div>' +
        '<div class="slot-body">' +
        '<div class="slot-row"><svg class="ico"><use href="#i-calendar"/></svg>' + esc(g.days) + '</div>' +
        '<div class="slot-row"><svg class="ico"><use href="#i-clock"/></svg>' + esc(g.time) + ' val.</div>' +
        '<div><div class="seats" role="img" aria-label="Užimta ' + s.taken + ' iš ' + s.capacity + ' vietų">' + seats + '</div>' +
        '<div class="seat-legend"><span><svg viewBox="0 0 100 100"><use href="#carrot"/></svg>laisva</span><span class="seats"><svg class="taken" viewBox="0 0 100 100"><use href="#carrot"/></svg>užimta</span></div></div>' +
        '<div class="slot-count free ' + f.cls + '">' + f.text + '</div>' +
        (y.reservedNote ? '<div class="slot-sub">' + esc(y.reservedNote) + '</div>' : (f.sub ? '<div class="slot-sub">' + f.sub + '</div>' : '')) +
        '<button type="button" class="btn ' + (s.free > 0 ? '' : 'btn-ghost') + '" data-register="' + g.id + '">' +
        (s.free > 0 ? 'Registruoti į šią grupę' : 'Įrašyti į laukiančiųjų sąrašą') + '</button>' +
        '</div></article>';
    }).join('');
  }
  slotsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-register]');
    if (!b) return;
    selectedGroup = b.getAttribute('data-register');
    renderSlots();
    showForm();
    $('#fGroup').value = selectedGroup;
    checkEligibility();
    $('#registracija').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { $('#fChildFirst').focus({ preventScroll: true }); }, 450);
  });

  /* ---------- Registracijos forma ---------- */
  var formWrap = $('#registracija');
  var formHTML = formWrap.innerHTML;

  function showForm() {
    if (!$('#regForm')) { formWrap.innerHTML = formHTML; bindForm(); }
    var sel = $('#fGroup'), keep = sel.value || selectedGroup;
    sel.innerHTML = '<option value="">– Pasirinkite grupę –</option>' + D.groups.filter(function (g) { return g.years[yearId]; }).map(function (g) {
      var s = Z.seats(yearId, g.id);
      return '<option value="' + g.id + '">' + esc(g.name) + ' – ' + esc(g.short.toLowerCase()) + ', ' + g.years[yearId].birthYear + ' m. gim.' +
        (s.free > 0 ? '' : ' (laukiančiųjų sąrašas)') + '</option>';
    }).join('');
    if (keep && Z.group(keep).years[yearId]) sel.value = keep;
    $('#fYearLabel').textContent = Z.year(yearId).label;
    var by = D.groups.map(function (g) { return g.years[yearId].birthYear; });
    var min = Math.min.apply(null, by), max = Math.max.apply(null, by);
    $('#fBirth').setAttribute('min', min + '-01-01');
    $('#fBirth').setAttribute('max', max + '-12-31');
    $('#birthHint').textContent = 'Šiais mokslo metais priimame ' + (min === max ? min : min + '–' + max) + ' m. gimimo vaikučius.';
    $('#birthHint').className = 'hint';
  }

  function checkEligibility() {
    var birth = $('#fBirth').value, hint = $('#birthHint'), sel = $('#fGroup');
    if (!birth) return true;
    var by = +birth.slice(0, 4);
    var fits = Z.groupsForBirthYear(yearId, by);
    if (!fits.length) {
      hint.textContent = by + ' m. gimimo vaikučiams ' + Z.year(yearId).label + ' grupės neturime. Paskambinkite – pasitarsime!';
      hint.className = 'hint warn';
      return false;
    }
    var names = fits.map(function (g) { return g.name; }).join(' arba ');
    if (!sel.value || !fits.some(function (g) { return g.id === sel.value; })) {
      var best = fits.slice().sort(function (a, b) { return Z.seats(yearId, b.id).free - Z.seats(yearId, a.id).free; })[0];
      sel.value = best.id;
      selectedGroup = best.id;
      renderSlots();
    }
    hint.textContent = '✓ Tinka grupė: ' + names + '.';
    hint.className = 'hint';
    return true;
  }

  function bindForm() {
    var form = $('#regForm');
    $('#fBirth').addEventListener('change', checkEligibility);
    $('#fGroup').addEventListener('change', function () { selectedGroup = this.value; renderSlots(); checkEligibility(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!checkEligibility()) { $('#fBirth').focus(); return; }
      var gId = $('#fGroup').value, g = Z.group(gId);
      var full = Z.seats(yearId, gId).free <= 0;
      var app = Z.addApplication({
        year: yearId, groupId: gId, status: full ? 'laukia' : 'nauja',
        child: { firstName: $('#fChildFirst').value.trim(), lastName: $('#fChildLast').value.trim(), birthDate: $('#fBirth').value },
        parent: { name: $('#fParent').value.trim(), phone: $('#fPhone').value.trim(), email: $('#fEmail').value.trim() },
        comment: $('#fComment').value.trim(),
      });
      formWrap.innerHTML =
        '<div class="success">' +
        '<svg class="art" viewBox="0 0 100 132" style="--ear:#4caf50"><use href="#rosette"/></svg>' +
        '<h2>Ačiū! Registraciją gavome 🎉</h2>' +
        '<p><b>' + esc(app.child.firstName) + '</b> – grupė „' + esc(g.name) + '“, ' + esc(Z.year(yearId).label) + '.</p>' +
        (full
          ? '<p>Šiuo metu šioje grupėje vietų nėra, todėl įrašėme vaikutį į laukiančiųjų sąrašą. Kai tik atsiras vieta – paskambinsime!</p>'
          : '<p>Susisieksime per 1–2 darbo dienas numeriu <b>' + esc(app.parent.phone) + '</b> ir pakviesime susipažinti su studija.</p>') +
        '<p class="demo-hint">Demo: šią paraišką jau matote <a href="admin/#paraiskos">administratoriaus puslapyje → Paraiškos</a></p>' +
        '<p style="margin-top:18px"><button type="button" class="btn btn-ghost" id="again">Registruoti dar vieną vaikutį</button></p>' +
        '</div>';
      selectedGroup = null;
      renderSlots();
      formWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      $('#again').addEventListener('click', function () { formWrap.innerHTML = formHTML; bindForm(); showForm(); });
    });
  }

  function renderAll() { renderTabs(); renderSlots(); showForm(); }
  bindForm();
  renderAll();
  if (location.hash === '#registracija') setTimeout(function () { formWrap.scrollIntoView(); }, 50);
})();
