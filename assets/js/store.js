/* Bendra demo logika: pavyzdiniai duomenys + naršyklės atmintis (localStorage). */
(function () {
  var D = window.ZUIKUTIS_DATA;
  var KEY = 'zuikutis-demo-v1';

  var MONTHS_GEN = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'];
  var MONTHS_NOM = ['Sausis', 'Vasaris', 'Kovas', 'Balandis', 'Gegužė', 'Birželis', 'Liepa', 'Rugpjūtis', 'Rugsėjis', 'Spalis', 'Lapkritis', 'Gruodis'];
  var WEEKDAYS = ['sekmadienis', 'pirmadienis', 'antradienis', 'trečiadienis', 'ketvirtadienis', 'penktadienis', 'šeštadienis'];

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* privatus režimas – nieko */ }
  }
  var state = load();
  state.newApplications = state.newApplications || [];
  state.statuses = state.statuses || {};
  state.sent = state.sent || [];

  function localStamp() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function parseDate(s) {
    var p = s.slice(0, 10).split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (s.length > 10) { var t = s.slice(11).split(':'); d.setHours(+t[0], +t[1]); }
    return d;
  }

  var Z = {
    data: D,
    today: function () { var t = new Date(); t.setHours(0, 0, 0, 0); return t; },

    /* ---------- tekstas ---------- */
    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    /* Lietuviškos daugiskaitos formos: [1 vieta, 2 vietos, 10 vietų] */
    plural: function (n, forms) {
      var a = Math.abs(n) % 100, b = a % 10;
      var f = (b === 1 && a !== 11) ? forms[0] : (b >= 2 && b <= 9 && (a < 11 || a > 19)) ? forms[1] : forms[2];
      return n + ' ' + f;
    },
    parseDate: parseDate,
    fmtDate: function (s) { var d = typeof s === 'string' ? parseDate(s) : s; return MONTHS_GEN[d.getMonth()] + ' ' + d.getDate() + ' d.'; },
    fmtDateLong: function (s) { var d = typeof s === 'string' ? parseDate(s) : s; return d.getFullYear() + ' m. ' + MONTHS_GEN[d.getMonth()] + ' ' + d.getDate() + ' d.'; },
    fmtDateTime: function (s) {
      var d = parseDate(s);
      return Z.fmtDate(d) + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    },
    fmtStamp: function (s) { return s.slice(0, 10).replace(/-/g, ' '); },
    weekday: function (s) { var d = typeof s === 'string' ? parseDate(s) : s; return WEEKDAYS[d.getDay()]; },
    monthName: function (i) { return MONTHS_NOM[i]; },
    monthGen: function (i) { return MONTHS_GEN[i]; },
    age: function (birth, at) {
      var b = parseDate(birth), t = at || Z.today();
      var a = t.getFullYear() - b.getFullYear();
      if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--;
      return a;
    },

    /* ---------- grupės ---------- */
    group: function (id) { return D.groups.filter(function (g) { return g.id === id; })[0]; },
    year: function (id) { return D.years.filter(function (y) { return y.id === id; })[0]; },
    groupsForBirthYear: function (yearId, birthYear) {
      return D.groups.filter(function (g) { return g.years[yearId] && g.years[yearId].birthYear === birthYear; });
    },

    /* ---------- paraiškos ---------- */
    applications: function () {
      return D.applications.concat(state.newApplications).map(function (a) {
        var c = Object.assign({}, a);
        if (state.statuses[a.id]) c.status = state.statuses[a.id];
        return c;
      }).sort(function (a, b) { return a.created < b.created ? 1 : -1; });
    },
    addApplication: function (app) {
      app.id = 'n' + Date.now();
      app.created = localStamp();
      app.isNew = true;
      state.newApplications.push(app);
      save(state);
      return app;
    },
    setStatus: function (id, status) { state.statuses[id] = status; save(state); },

    /* ---------- vaikai (įskaitant priimtus per demo) ---------- */
    children: function () {
      var accepted = Z.applications().filter(function (a) { return a.status === 'priimta' && a.year === D.currentYear; });
      var extra = accepted.map(function (a) {
        return {
          id: 'x-' + a.id, firstName: a.child.firstName, lastName: a.child.lastName, birthDate: a.child.birthDate,
          gender: '', groupId: a.groupId, since: a.created.slice(0, 10), isNew: true,
          parents: [{ name: a.parent.name, relation: 'Tėvelis', phone: a.parent.phone, email: a.parent.email || '' }],
          pickup: ['Tėveliai'], allergies: '', notes: a.comment || '', photoConsent: true, paid: true,
          attendance: { attended: 0, total: 0 },
        };
      });
      return D.children.concat(extra);
    },
    child: function (id) { return Z.children().filter(function (c) { return c.id === id; })[0]; },

    /* Užimtos / laisvos vietos */
    seats: function (yearId, groupId) {
      var g = Z.group(groupId), y = g.years[yearId];
      var taken;
      if (yearId === D.currentYear) {
        taken = Z.children().filter(function (c) { return c.groupId === groupId; }).length;
      } else {
        taken = (y.reserved || 0) + Z.applications().filter(function (a) {
          return a.status === 'priimta' && a.year === yearId && a.groupId === groupId;
        }).length;
      }
      taken = Math.min(taken, y.capacity);
      return { capacity: y.capacity, taken: taken, free: y.capacity - taken };
    },

    /* ---------- žinutės ---------- */
    messages: function () {
      return state.sent.concat(D.messages).sort(function (a, b) { return a.sent < b.sent ? 1 : -1; });
    },
    addMessage: function (m) {
      m.id = 's' + Date.now();
      m.sent = localStamp();
      state.sent.unshift(m);
      save(state);
      return m;
    },

    reset: function () { localStorage.removeItem(KEY); state = { newApplications: [], statuses: {}, sent: [] }; },
  };

  window.Z = Z;
})();
