/* Fundament – App */
(function () {
  'use strict';
  var S = window.Store, Z = window.F_ZAHLEN, P = window.F_PRAXIS, W = window.F_WISSEN, RE = window.F_RECHNER;
  var view = document.getElementById('view');
  var START_JOB = '2027-01-04';
  var VERSION = '1.3.0';

  // ---------- Daten ----------
  var CARDS = (window.F_KARTEN || []).map(function (k) { return { id: k[0], l: k[1], lv: k[2], q: k[3], a: k[4], x: k[5], d: k[6] }; });
  var CARD = {}; CARDS.forEach(function (c) { CARD[c.id] = c; });
  var LES = window.F_LEKTIONEN || [];
  var LESN = {}; LES.forEach(function (l) { LESN[l.nr] = l; });
  function cardsOf(nr) { return CARDS.filter(function (c) { return c.l === nr; }); }
  var MODULE = []; LES.forEach(function (l) { if (cardsOf(l.nr).length && MODULE.indexOf(l.modul) < 0) MODULE.push(l.modul); });
  function cardsOfModul(m) { var nrs = LES.filter(function (l) { return l.modul === m; }).map(function (l) { return l.nr; }); return CARDS.filter(function (c) { return nrs.indexOf(c.l) >= 0; }); }

  // ---------- Hilfen ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function today() { return S.today(); }
  function addDays(ds, n) { var p = ds.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2] + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function daysBetween(a, b) { var pa = a.split('-'), pb = b.split('-'); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 864e5); }
  var WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function dayOf(ds) { var p = ds.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getDay(); }
  function dateDE(ds, wd) { var p = ds.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); return (wd ? WT[d.getDay()] + ', ' : '') + p[2] + '.' + p[1] + '.'; }
  function hhmm(ts) { var d = new Date(ts); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function toast(msg, ms) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, ms || 2200); }
  function st() { return S.state; }
  function minsToday() { return Math.floor(((st().time[today()] || 0) + timer.pending) / 60); }
  function back(href, label) { return '<a class="back" href="' + href + '">‹ ' + esc(label) + '</a>'; }
  function nb(t) { return esc(t).replace(/ (%|€)/g, '\u00a0$1'); }
  function badge(status) { var t = { gilt: 'gilt', beschlossen: 'beschlossen', geplant: 'geplant', prognose: 'Prognose', entwurf: 'Entwurf', vorschlag: 'Vorschlag' }[status] || status; return '<span class="badge b-' + status + '">' + t + '</span>'; }

  // ---------- Verzögerte Texteingaben (sicher gespeichert) ----------
  var pending = {};
  function deferEdit(key, fn) {
    if (pending[key]) clearTimeout(pending[key].h);
    pending[key] = { fn: fn, h: setTimeout(function () { flushEdit(key); }, 500) };
    setChip();
  }
  function flushEdit(key) { var p = pending[key]; if (!p) return; clearTimeout(p.h); delete pending[key]; S.change(p.fn); }
  function flushAll() { Object.keys(pending).forEach(flushEdit); timer.commit(); }

  // ---------- Lernzeit ----------
  var timer = {
    pending: 0, last: Date.now(),
    tick: function () {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - timer.last > 90000) return;
      timer.pending += 5;
      if (timer.pending >= 30) timer.commit();
      var r = document.getElementById('ringMin'); if (r) updateRing();
    },
    commit: function () {
      if (!timer.pending) return;
      var add = timer.pending, d = today(); timer.pending = 0;
      S.change(function (s) { s.time[d] = (s.time[d] || 0) + add; }, { delay: 15000 });
    }
  };
  ['touchstart', 'click', 'keydown', 'scroll', 'input'].forEach(function (ev) { window.addEventListener(ev, function () { timer.last = Date.now(); }, { passive: true, capture: true }); });
  // vor Store.init registrieren, damit beim Verlassen zuerst alles lokal geschrieben ist
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushAll(); else timer.last = Date.now(); });
  window.addEventListener('pagehide', flushAll);
  window.addEventListener('beforeunload', flushAll);

  // ---------- Speicher-Anzeige ----------
  var chip = document.getElementById('saveChip'), chipTxt = document.getElementById('saveTxt');
  function setChip() {
    var m = S.meta, c = m.cloud, cls = '', txt;
    var t = st().updatedAt ? hhmm(st().updatedAt) : '–';
    if (Object.keys(pending).length) { cls = 'pending'; txt = 'Speichert …'; }
    else if (c === 'aktuell') txt = t + ' · Cloud ✓';
    else if (c === 'speichert …') { cls = 'pending'; txt = t + ' · Cloud …'; }
    else if (c === 'nicht eingerichtet' || c === 'unbekannt') txt = t + ' · Gerät ✓';
    else if (c === 'offline' || c === 'ausstehend' || c === 'nicht erreichbar') { cls = 'pending'; txt = t + ' · Cloud wartet'; }
    else if (c === 'Anmeldung nötig') { cls = 'err'; txt = 'Anmelden!'; }
    else { cls = 'err'; txt = t + ' · Cloud ✗'; }
    if (m.lastError === 'Lokaler Speicher voll oder gesperrt') { cls = 'err'; txt = 'Speicherproblem!'; }
    chip.className = 'savechip ' + cls; chipTxt.textContent = txt;
  }
  S.on(function (what) {
    setChip();
    if (what && what.indexOf('restored:') === 0) { sess = {}; render(); if (what === 'restored:cloud') toast('Neuerer Stand aus der Cloud übernommen'); }
  });
  function doSave() {
    flushAll();
    var btn = document.getElementById('saveBtn'); btn.disabled = true; btn.textContent = '…';
    return S.saveNow().then(function (r) {
      btn.disabled = false; btn.textContent = 'Speichern';
      var parts = [(r.local ? '✓' : '✗') + ' Gerät', (r.idb ? '✓' : '✗') + ' Zweitkopie'];
      if (r.cloud !== null) parts.push((r.cloud ? '✓' : '…') + ' Cloud');
      toast((r.local && r.idb ? 'Gespeichert ' : 'Achtung: ') + hhmm(r.at) + ' · ' + parts.join(' · '), 3200);
      setChip();
      if (document.getElementById('saveStatus')) renderSaveStatus();
      return r;
    }).catch(function (e) { btn.disabled = false; btn.textContent = 'Speichern'; toast('Speichern fehlgeschlagen: ' + e.message, 4000); });
  }
  document.getElementById('saveBtn').addEventListener('click', doSave);
  chip.addEventListener('click', function () { openSheet('<h2>Speicherstatus</h2><div id="saveStatus"></div><div class="sp"></div><button class="btn primary block" id="shSave">Jetzt speichern</button><div class="sp"></div><button class="btn block" id="shClose">Schließen</button>', function (el) { renderSaveStatus(); el.querySelector('#shSave').onclick = doSave; el.querySelector('#shClose').onclick = closeSheet; }); });

  function renderSaveStatus() {
    var el = document.getElementById('saveStatus'); if (!el) return;
    var m = S.meta, u = st().updatedAt;
    function line(ok, label, detail) { return '<div class="statusline"><span class="ic ' + (ok === true ? 'ok-t' : ok === false ? 'bad-t' : 'warn-t') + '">' + (ok === true ? '✓' : ok === false ? '✗' : '•') + '</span><span class="grow"><b>' + label + '</b><br><small>' + detail + '</small></span></div>'; }
    var cloudOk = m.cloud === 'aktuell' ? true : (m.cloud === 'Anmeldung nötig' || m.cloud === 'Fehler') ? false : null;
    var cloudTxt = { 'aktuell': 'Synchron · Stand ' + (m.cloudAt ? new Date(m.cloudAt).toLocaleString('de-DE') : '–'), 'nicht eingerichtet': 'Nicht eingerichtet – Daten liegen nur auf diesem Gerät', 'unbekannt': 'Wird geprüft …', 'speichert …': 'Wird übertragen …', 'offline': 'Offline – wird automatisch nachgeholt', 'ausstehend': 'Ausstehend – wird automatisch nachgeholt', 'nicht erreichbar': 'Nicht erreichbar – wird automatisch nachgeholt', 'Anmeldung nötig': 'Anmeldung abgelaufen – App neu öffnen und mit E-Mail-Code anmelden', 'Fehler': 'Fehler: ' + esc(m.lastError) }[m.cloud] || esc(m.cloud);
    el.innerHTML = line(!!u && m.localAt === u, 'Auf diesem Gerät', u ? 'Letzte Änderung ' + new Date(u).toLocaleString('de-DE') : 'Noch keine Daten') +
      line(m.idbAt === u ? true : null, 'Zweitkopie (IndexedDB)', m.idbAt ? 'Stand ' + new Date(m.idbAt).toLocaleString('de-DE') : 'wird angelegt') +
      line(cloudOk, 'Cloud (Cloudflare D1)', cloudTxt);
  }

  // ---------- Bottom-Sheet ----------
  function openSheet(html, init) {
    closeSheet();
    var d = document.createElement('div'); d.className = 'sheet'; d.id = 'sheet';
    d.innerHTML = '<div class="panel">' + html + '</div>';
    d.addEventListener('click', function (e) { if (e.target === d) closeSheet(); });
    document.body.appendChild(d); if (init) init(d);
  }
  function closeSheet() { var d = document.getElementById('sheet'); if (d) d.remove(); }

  // ---------- Lernlogik ----------
  var BOX = [0, 1, 3, 7, 14, 30];
  function rate(id, q, fehlerMode) {
    S.change(function (s) {
      var c = s.cards[id] || { b: 0, r: 0, w: 0 };
      if (q === 2) { c.b = Math.min(5, (c.b || 0) + 1); c.r = (c.r || 0) + 1; c.d = addDays(today(), BOX[c.b]); if (fehlerMode) delete s.mistakes[id]; }
      else if (q === 1) { c.b = Math.max(1, c.b || 0); c.d = addDays(today(), 1); }
      else { c.b = 1; c.w = (c.w || 0) + 1; c.d = addDays(today(), 1); s.mistakes[id] = Date.now(); }
      c.t = Date.now(); s.cards[id] = c;
    });
  }
  function dueCards() { var t = today(), c = st().cards; return CARDS.filter(function (k) { return c[k.id] && c[k.id].d && c[k.id].d <= t; }); }
  function seenCount() { var c = st().cards; return CARDS.filter(function (k) { return c[k.id]; }).length; }
  function lesState(nr) { return st().lessons[nr] || {}; }
  function lesDone(nr) { return !!lesState(nr).done; }
  function todaysLesson() {
    var t = today();
    var exact = LES.filter(function (l) { return l.datum === t; })[0];
    if (exact) return exact;
    var open = LES.filter(function (l) { return !lesDone(l.nr); });
    return open[0] || null;
  }
  function lateLessons() { var t = today(); return LES.filter(function (l) { return l.datum < t && !lesDone(l.nr); }); }
  function setLes(nr, patch) { S.change(function (s) { var l = s.lessons[nr] || {}; for (var k in patch) l[k] = patch[k]; s.lessons[nr] = l; }); }
  function setResume(route, label) { if (st().resume && st().resume.route === route) return; S.change(function (s) { s.resume = { route: route, label: label, ts: Date.now() }; }, { delay: 20000 }); }
  function streak() {
    var n = 0, d = today(); var t = st().time;
    if ((t[d] || 0) < 300) d = addDays(d, -1);
    while ((t[d] || 0) >= 300) { n++; d = addDays(d, -1); }
    return n;
  }

  // ---------- Briefing ----------
  function briefings() {
    var now = Date.now();
    return (window.F_BRIEFING || []).filter(function (b) { return !b.ab || Date.parse(b.ab) <= now; })
      .sort(function (a, b) { return Date.parse(b.ab || 0) - Date.parse(a.ab || 0); });
  }
  function briefRead(id) { return !!(st().briefRead || {})[id]; }
  var THEMA = { 'Rente': '#1f3a5f', 'Pflege': '#2f7d5b', 'Altersvorsorgedepot': '#a8834a', 'Steuer': '#6b4f8a', 'Öffentlicher Dienst': '#2c5282', 'Erbschaftsteuer': '#7a4a2a', 'Württembergische': '#b3412e' };
  function renderBriefing(id) {
    var list = briefings(), b = list.filter(function (x) { return x.id === id; })[0];
    if (!b) { location.hash = '#/wissen/briefing'; return; }
    if (!briefRead(b.id)) S.change(function (s) { s.briefRead = s.briefRead || {}; s.briefRead[b.id] = Date.now(); });
    setResume('#/briefing/' + b.id, 'Briefing KW ' + b.kw);
    var html = back('#/wissen/briefing', 'Alle Briefings') + '<div class="eyebrow">Wochenbriefing · KW ' + b.kw + ' · ' + esc(b.zeitraum) + '</div><h1>' + esc(b.titel) + '</h1><p class="muted2">' + nb(b.intro) + '</p>';
    html += b.meldungen.map(function (m) {
      return '<div class="card"><div class="row" style="margin-bottom:4px"><span class="eyebrow grow" style="margin:0;color:' + (THEMA[m.thema] || 'var(--ink3)') + '">' + esc(m.thema) + '</span>' + (m.status && m.status !== 'info' ? badge(m.status) : '') + '</div><h3>' + esc(m.titel) + '</h3><p>' + nb(m.text) + '</p>' +
        (m.beratung ? '<div class="card tint flat" style="margin:8px 0;padding:10px 12px"><div class="eyebrow">Für die Beratung</div><div>' + nb(m.beratung) + '</div></div>' : '') +
        (m.quellen && m.quellen.length ? '<div class="note">Quelle: ' + m.quellen.map(function (q) { return '<a href="' + esc(q.u) + '" target="_blank" rel="noopener">' + esc(q.t) + '</a>'; }).join(' · ') + '</div>' : '') + '</div>';
    }).join('');
    if (b.zahlen && b.zahlen.length) html += '<div class="card gold"><div class="eyebrow">Vorschläge für den Spickzettel</div>' + b.zahlen.map(function (z) { return '<p><b>' + esc(z.k) + ':</b> ' + nb(z.vorschlag) + (z.grund ? ' <small class="muted">(' + esc(z.grund) + ')</small>' : '') + '</p>'; }).join('') + (b.zahlenErledigt ? '<p class="ok-t"><b>✓ Am ' + esc(b.zahlenErledigt) + ' in den Spickzettel übernommen.</b></p>' : '<p class="note">Übernommen wird erst nach deiner Bestätigung im Chat.</p>') + '</div>';
    view.innerHTML = html;
  }

  // ---------- Router ----------
  var sess = {};
  function parts() { return (location.hash || '#/heute').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent); }
  function render() {
    var p = parts(), tab = p[0] || 'heute';
    document.querySelectorAll('#tabs a').forEach(function (a) {
      var t = a.getAttribute('data-tab');
      a.classList.toggle('on', t === tab || (t === 'lernen' && (tab === 'lektion' || tab === 'karten' || tab === 'quiz')) || (t === 'wissen' && (tab === 'briefing' || tab === 'bibliothek')));
    });
    var fn = ROUTES[tab] || ROUTES.heute;
    try { fn(p); } catch (e) { console.error(e); view.innerHTML = '<div class="card"><h2>Hoppla</h2><p>Diese Ansicht konnte nicht geladen werden.</p><p class="note">' + esc(e.message) + '</p><a class="btn" href="#/heute">Zur Startseite</a></div>'; }
  }
  window.addEventListener('hashchange', function () { flushAll(); closeSheet(); render(); window.scrollTo(0, 0); });

  var ROUTES = {};
  ROUTES.briefing = function (p) { renderBriefing(p[1]); };
  ROUTES.bibliothek = function (p) {
    var nr = +p[1], l = LESN[nr], f = FACH[nr]; if (!l || !f) { location.hash = '#/wissen/bibliothek'; return; }
    var q = (p[2] || '').toLowerCase();
    setResume('#/bibliothek/' + nr, 'Bibliothek: ' + l.titel);
    var html = back('#/wissen/bibliothek', 'Bibliothek') + '<div class="eyebrow">' + esc(l.modul) + ' · Lektion ' + nr + ' · ca. ' + fachMin(nr) + ' Min.</div><h1>' + esc(l.titel) + '</h1>';
    html += fachTeile(nr).map(function (t) {
      var hit = q && (t.t + ' ' + t.h.replace(/<[^>]+>/g, ' ')).toLowerCase().indexOf(q) >= 0;
      return '<details class="fach"' + (hit || !q ? '' : '') + (hit ? ' open' : '') + '><summary>' + esc(t.t) + '</summary><div class="inner fachtext">' + t.h + '</div></details>';
    }).join('');
    html += '<div class="card gold"><div class="eyebrow">Fallstudie</div><h3>' + esc(f.fall.t) + '</h3>' + f.fall.s + '<details class="fach"><summary>Musterlösung anzeigen</summary><div class="inner fachtext">' + f.fall.l + '</div></details></div>';
    if (f.quellen && f.quellen.length) html += '<div class="card flat"><div class="eyebrow">Quellen</div>' + f.quellen.map(function (qq) { return '<div class="note"><a href="' + esc(qq[1]) + '" target="_blank" rel="noopener">' + esc(qq[0]) + '</a></div>'; }).join('') + '</div>';
    html += '<a class="btn ghost block" href="#/lektion/' + nr + '">Zur Lektion ›</a>';
    view.innerHTML = html;
  };

  // ---------- HEUTE ----------
  function ringSvg(pct) {
    var r = 42, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, pct));
    return '<svg width="96" height="96" viewBox="0 0 96 96"><circle cx="48" cy="48" r="' + r + '" fill="none" stroke="#e4e0d6" stroke-width="8"/><circle cx="48" cy="48" r="' + r + '" fill="none" stroke="' + (pct >= 1 ? '#2f7d5b' : '#1f3a5f') + '" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>';
  }
  function updateRing() {
    var el = document.getElementById('ringBox'); if (!el) return;
    var g = st().settings.goalMin || 30, m = minsToday();
    el.innerHTML = ringSvg(m / g) + '<div class="lbl"><b id="ringMin">' + m + '</b>von ' + g + ' Min.</div>';
  }
  ROUTES.heute = function () {
    var t = today(), s = st(), h = new Date().getHours();
    var gruss = h < 11 ? 'Guten Morgen' : h < 18 ? 'Guten Tag' : 'Guten Abend';
    var bis = daysBetween(t, START_JOB), phase;
    if (bis > 1) phase = 'Noch <b>' + bis + ' Tage</b> bis zum Start am 04.01.2027';
    else if (bis === 1) phase = '<b>Morgen</b> ist dein erster Tag.';
    else if (bis === 0) phase = '<b>Heute</b> ist dein erster Tag. Viel Erfolg!';
    else if (t <= '2027-01-15') phase = 'Einarbeitung · Tag ' + (LES.filter(function (l) { return l.phase === 'Einarbeitung' && l.datum <= t; }).length || 1) + ' von 9';
    else phase = 'Einarbeitung abgeschlossen – jetzt zählt die Praxis.';
    var les = todaysLesson(), late = lateLessons(), due = dueCards();
    var html = '<div class="eyebrow">' + dateDE(t, true) + '</div><h1>' + gruss + (s.settings.name ? ', ' + esc(s.settings.name) : '') + '</h1><p class="muted2">' + phase + '</p>';
    html += '<div class="card"><div class="hero"><div class="ring" id="ringBox"></div><div class="grow"><div class="row"><div class="grow"><div class="stat">' + streak() + '</div><div class="statl">Tage in Folge</div></div><div class="grow"><div class="stat">' + due.length + '</div><div class="statl">Karten fällig</div></div></div><div class="sp"></div>' + weekBars() + '</div></div></div>';
    var bl = briefings();
    if (bl.length) {
      var nb = bl[0], unread = !briefRead(nb.id);
      html += '<a class="card ' + (unread ? 'gold' : 'flat') + '" style="display:block;text-decoration:none;color:inherit" href="#/briefing/' + nb.id + '"><div class="eyebrow">' + (unread ? '● Neu · ' : '') + 'Wochenbriefing KW ' + nb.kw + ' · ca. 5 Min.</div><b>' + esc(nb.titel) + '</b></a>';
    }
    if (s.resume && s.resume.route && ('#' + parts().join('/')) !== s.resume.route && (Date.now() - s.resume.ts) < 3 * 864e5) {
      html += '<a class="card tint" style="display:block;text-decoration:none;color:inherit" href="' + esc(s.resume.route) + '"><div class="eyebrow">Weiter, wo du warst</div><b>' + esc(s.resume.label) + '</b></a>';
    }
    if (les) {
      var ls = lesState(les.nr), cnt = cardsOf(les.nr).length;
      var stepsDone = [ls.read, FACH[les.nr] ? ls.lt : true, ls.cards, ls.check].filter(Boolean).length;
      html += '<div class="card"><div class="eyebrow">' + (les.datum === t ? 'Heute' : les.datum < t ? 'Nachholen' : 'Als Nächstes') + ' · Lektion ' + les.nr + ' · ca. ' + lesMin(les) + ' Min.</div><h2>' + esc(les.titel) + '</h2><p class="muted">' + esc(les.modul) + (cnt ? ' · ' + cnt + ' Karten' : '') + ' · ' + stepsDone + ' von 4 Schritten</p><a class="btn primary block" href="#/lektion/' + les.nr + '">' + (lesDone(les.nr) ? 'Ansehen' : stepsDone ? 'Fortsetzen' : 'Starten') + '</a></div>';
    } else {
      html += '<div class="card ok-t"><b>Alle Lektionen abgeschlossen.</b><p class="muted2">Halte dein Wissen mit den fälligen Wiederholungen frisch.</p></div>';
    }
    html += '<div class="grid2">' +
      '<a class="tile" href="#/karten/due"><b>Wiederholen</b><span>' + (due.length ? due.length + ' Karten fällig' : 'Nichts fällig') + '</span></a>' +
      '<a class="tile" href="#/quiz/mix"><b>Schnell-Quiz</b><span>10 Fragen aus deinem Stoff</span></a>' +
      '<a class="tile" href="#/wissen/zahlen"><b>Zahlen 2027</b><span>Spickzettel</span></a>' +
      '<a class="tile" href="#/praxis/antritt"><b>Antritt</b><span>Vorstellung üben</span></a></div>';
    if (late.length > 1 || (late.length === 1 && (!les || late[0].nr !== les.nr))) {
      html += '<div class="sp"></div><div class="card gold"><div class="eyebrow">Offen aus den letzten Tagen</div>' + late.slice(0, 4).map(function (l) { return '<a class="item" href="#/lektion/' + l.nr + '"><span class="num late">' + l.nr + '</span><span class="grow"><span class="t">' + esc(l.titel) + '</span><br><span class="s">' + dateDE(l.datum, true) + '</span></span><span class="chev">›</span></a>'; }).join('') + '</div>';
    }
    view.innerHTML = html; updateRing();
  };
  function weekBars() {
    var t = st().time, out = '<div class="row" style="gap:4px;align-items:flex-end;height:44px">', g = (st().settings.goalMin || 30) * 60;
    for (var i = 6; i >= 0; i--) {
      var d = addDays(today(), -i), v = (t[d] || 0) + (i === 0 ? timer.pending : 0), hgt = Math.max(3, Math.min(1, v / g) * 34);
      out += '<div style="flex:1;text-align:center"><div style="height:' + hgt + 'px;border-radius:3px;background:' + (v >= g ? '#2f7d5b' : '#c9d4e3') + '"></div><div style="font-size:.62rem;color:#7a8494">' + WT[dayOf(d)] + '</div></div>';
    }
    return out + '</div>';
  }

  // ---------- LERNEN ----------
  ROUTES.lernen = function (p) {
    if (p[1] === 'test') return ROUTES.quiz(['quiz', p[2] === 'gesamt' ? 'gesamt' : 'modul', p[3]]);
    if (p[1] === 'fehlerheft') return renderFehlerheft();
    var tab = p[1] === 'training' ? 'training' : 'plan', t = today();
    var html = '<h1>Lernen</h1><div class="seg" style="margin-bottom:12px"><button data-h="#/lernen" class="' + (tab === 'plan' ? 'on' : '') + '">Lernplan</button><button data-h="#/lernen/training" class="' + (tab === 'training' ? 'on' : '') + '">Training</button></div>';
    if (tab === 'plan') {
      var done = LES.filter(function (l) { return lesDone(l.nr); }).length;
      html += '<div class="card flat"><div class="row"><div class="grow"><b>' + done + ' von ' + LES.length + ' Lektionen</b><div class="progress"><i style="width:' + (done / LES.length * 100) + '%"></i></div></div></div></div>';
      ['Vorbereitung', 'Einarbeitung'].forEach(function (ph) {
        html += '<h2 style="margin-top:14px">' + (ph === 'Vorbereitung' ? 'Vorbereitung · 14.12. – 03.01.' : 'Einarbeitung · ab 04.01. (abgespeckt)') + '</h2><div class="card">';
        LES.filter(function (l) { return l.phase === ph; }).forEach(function (l) {
          var cls = lesDone(l.nr) ? 'done' : l.datum === t ? 'today' : l.datum < t ? 'late' : '';
          html += '<a class="item" href="#/lektion/' + l.nr + '"><span class="num ' + cls + '">' + (lesDone(l.nr) ? '✓' : l.nr) + '</span><span class="grow"><span class="t">' + esc(l.titel) + '</span><br><span class="s">' + dateDE(l.datum, true) + ' · ' + esc(l.modul) + ' · ca. ' + lesMin(l) + ' Min.</span></span><span class="chev">›</span></a>';
        });
        html += '</div>';
      });
    } else {
      var due = dueCards().length, fehler = Object.keys(st().mistakes).filter(function (id) { return CARD[id]; }).length;
      html += '<div class="grid2"><a class="tile" href="#/karten/due"><b>Wiederholen</b><span>' + due + ' fällig</span></a><a class="tile" href="#/lernen/fehlerheft"><b>Fehlerheft</b><span>' + fehler + ' Karten</span></a><a class="tile" href="#/quiz/mix"><b>Schnell-Quiz</b><span>10 Fragen</span></a><a class="tile" href="#/quiz/gesamt"><b>Gesamtprüfung</b><span>30 Fragen · Ziel 80 %</span></a></div><div class="sp"></div>';
      html += '<h2>Nach Modul</h2><div class="card">';
      MODULE.forEach(function (m) {
        var cs = cardsOfModul(m), seen = cs.filter(function (c) { return st().cards[c.id]; }).length, best = (st().tests['modul:' + m] || {}).best;
        html += '<div class="item"><span class="grow"><span class="t">' + esc(m) + '</span><br><span class="s">' + seen + '/' + cs.length + ' gelernt' + (best != null ? ' · Test bestes Ergebnis ' + best + ' %' : '') + '</span></span><a class="btn sm" href="#/karten/modul/' + encodeURIComponent(m) + '">Karten</a><a class="btn sm" href="#/quiz/modul/' + encodeURIComponent(m) + '">Test</a></div>';
      });
      html += '</div><h2>Nach Stufe</h2><div class="btns three">' + [1, 2, 3].map(function (lv) { return '<a class="btn" href="#/karten/stufe/' + lv + '">Stufe ' + lv + '<br><small>' + ['', 'Grundlagen', 'Vertiefung', 'Experte'][lv] + '</small></a>'; }).join('') + '</div>';
      var tg = st().tests['gesamt'];
      if (tg) html += '<p class="note">Gesamtprüfung: zuletzt ' + tg.last + ' %, bestes Ergebnis ' + tg.best + ' %.</p>';
    }
    view.innerHTML = html;
    view.querySelectorAll('.seg button').forEach(function (b) { b.onclick = function () { location.hash = b.getAttribute('data-h'); }; });
  };

  function renderFehlerheft() {
    var ids = Object.keys(st().mistakes).filter(function (id) { return CARD[id]; });
    var html = back('#/lernen/training', 'Training') + '<h1>Fehlerheft</h1><p class="muted2">Karten, die du falsch beantwortet hast. Eine Karte verlässt das Fehlerheft, wenn du sie hier mit „Gewusst“ beantwortest.</p>';
    if (!ids.length) html += '<div class="card empty">Dein Fehlerheft ist leer. Stark!</div>';
    else {
      html += '<a class="btn primary block" href="#/karten/fehler">' + ids.length + ' Karten wiederholen</a><div class="sp"></div><div class="card">' +
        ids.map(function (id) { var c = CARD[id]; return '<div class="item"><span class="grow"><span class="t">' + esc(c.q) + '</span><br><span class="s">' + esc(c.a) + '</span></span></div>'; }).join('') + '</div>';
    }
    view.innerHTML = html;
  }

  // ---------- LEKTION ----------
  // ---------- Fachtexte ----------
  var FACH = window.F_FACH || {}, FACHX = window.F_FACHX || {};
  function fachTeile(nr) {
    var f = FACH[nr]; if (!f) return [];
    var t = f.teile.slice(), x = FACHX[nr] || [], last = t[t.length - 1];
    if (last && /^Praxisbezug/.test(last.t)) { t.pop(); return t.concat(x, [last]); }
    return t.concat(x);
  }
  function wordsOf(html) { return String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; }
  function fachMin(nr) {
    var f = FACH[nr]; if (!f) return 0;
    var w = fachTeile(nr).reduce(function (a, t) { return a + wordsOf(t.h); }, 0) + wordsOf(f.fall.s + f.fall.l) + wordsOf(f.lt.text);
    return Math.max(1, Math.round(w / 120));
  }
  function lesMin(l) { return l.min + fachMin(l.nr); }
  function fachHtml(nr, opts) {
    opts = opts || {};
    var teile = fachTeile(nr), sec = (lesState(nr).sec || {});
    return teile.map(function (t, i) {
      var done = !!sec[i];
      return '<details class="fach"' + (opts.open ? ' open' : '') + ' data-sec="' + i + '"><summary>' + (opts.open ? '' : '<span class="secdot' + (done ? ' on' : '') + '">' + (done ? '✓' : (i + 1)) + '</span>') + esc(t.t) + ' <small class="muted">· ' + Math.max(1, Math.round(wordsOf(t.h) / 120)) + ' Min.</small></summary><div class="inner fachtext">' + t.h + '</div></details>';
    }).join('');
  }
  function ltOptions(g) { return g.slice().sort(function (a, b) { return a.localeCompare(b, 'de'); }); }
  function ltHtml(nr) {
    var f = FACH[nr], lt = f.lt, i = 0;
    var txt = esc(lt.text).replace(/\{(\d+)\}/g, function (m, k) {
      k = +k; var g = lt.g[k];
      return '<select class="gap" data-g="' + k + '"><option value="">…</option>' + ltOptions(g).map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select><span class="gapsol" data-sol="' + k + '"></span>';
    });
    return '<p class="lt">' + txt + '</p>';
  }
  function bindLt(nr, el) {
    var f = FACH[nr], lt = f.lt;
    var btn = el.querySelector('#ltCheck'), res = el.querySelector('#ltRes');
    btn.onclick = function () {
      var sels = el.querySelectorAll('select.gap'), ok = 0, empty = 0;
      sels.forEach(function (sel) {
        var k = +sel.getAttribute('data-g'), right = lt.g[k][0], sol = el.querySelector('[data-sol="' + k + '"]');
        sel.classList.remove('ok', 'bad');
        if (!sel.value) { empty++; sol.textContent = ''; return; }
        if (sel.value === right) { ok++; sel.classList.add('ok'); sol.textContent = ''; }
        else { sel.classList.add('bad'); sol.textContent = ' → ' + right; }
      });
      if (empty) { res.innerHTML = '<span class="warn-t">Bitte alle ' + sels.length + ' Lücken füllen (' + empty + ' offen).</span>'; return; }
      var score = Math.round(ok / sels.length * 100);
      res.innerHTML = '<b class="' + (score >= 80 ? 'ok-t' : 'warn-t') + '">' + ok + ' von ' + sels.length + ' richtig (' + score + ' %)</b>' + (score < 100 ? ' – die richtigen Begriffe stehen neben den Lücken.' : '');
      setLes(nr, { lt: true, ltScore: score });
      var dot = document.getElementById('stepLt'); if (dot) dot.className = 'done';
    };
  }

  ROUTES.lektion = function (p) {
    var nr = +p[1], l = LESN[nr]; if (!l) { location.hash = '#/lernen'; return; }
    var ls = lesState(nr), cs = cardsOf(nr), f = FACH[nr];
    setResume('#/lektion/' + nr, 'Lektion ' + nr + ': ' + l.titel);
    var steps = [['stepRead', ls.read], ['stepLt', f ? ls.lt : true], ['stepCards', ls.cards], ['stepCheck', ls.check], ['stepPrax', ls.practice]];
    var html = back('#/lernen', 'Lernplan') + '<div class="eyebrow">Lektion ' + nr + ' · ' + dateDE(l.datum, true) + ' · ' + esc(l.modul) + ' · ca. ' + lesMin(l) + ' Min.</div><h1>' + esc(l.titel) + '</h1>' +
      '<div class="steps">' + steps.map(function (x) { return '<i id="' + x[0] + '" class="' + (x[1] ? 'done' : '') + '"></i>'; }).join('') + '</div>';
    // 1 Impuls
    html += '<div class="card"><div class="eyebrow">1 · Impuls</div><div class="impuls">' + l.impuls + '</div></div>';
    // 2 Fachtext
    if (f) {
      var n = fachTeile(nr).length, readSec = Object.keys(ls.sec || {}).length;
      html += '<div class="card"><div class="row"><div class="eyebrow grow" style="margin:0">2 · Fachtext · ca. ' + fachMin(nr) + ' Min.</div><small class="muted" id="secCount">' + Math.min(readSec, n) + '/' + n + ' gelesen</small></div><p class="note" style="margin-top:4px">Abschnitte zum Aufklappen. Dein Lesefortschritt wird gespeichert.</p>' + fachHtml(nr) + (f.quellen && f.quellen.length ? '<p class="note">Quellen: ' + f.quellen.map(function (q) { return '<a href="' + esc(q[1]) + '" target="_blank" rel="noopener">' + esc(q[0]) + '</a>'; }).join(' · ') + '</p>' : '') + '</div>';
    }
    html += (ls.read ? '<p class="ok-t" style="text-align:center"><b>✓ Gelesen und verstanden</b></p>' : '<button class="btn primary block" id="bRead">Gelesen und verstanden</button>') + '<div class="sp"></div>';
    // 3 Lückentext + Fall
    if (f) {
      html += '<div class="card"><div class="eyebrow">3 · Lückentext</div><p class="note">Wähle für jede Lücke den passenden Begriff.</p>' + ltHtml(nr) + '<button class="btn primary block" id="ltCheck">Auswerten</button><p id="ltRes" class="note">' + (ls.lt ? 'Zuletzt: ' + ls.ltScore + ' %' : '') + '</p></div>';
      html += '<div class="card gold"><div class="eyebrow">Fallstudie</div><h3>' + esc(f.fall.t) + '</h3>' + f.fall.s + '<details class="fach"><summary>Musterlösung anzeigen</summary><div class="inner fachtext">' + f.fall.l + '</div></details></div>';
    }
    // 4 Karten
    if (cs.length) {
      var seen = cs.filter(function (c) { return st().cards[c.id]; }).length;
      html += '<div class="card"><div class="eyebrow">4 · Karteikarten</div><p>' + cs.length + ' Karten zu dieser Lektion · ' + seen + ' bereits gelernt.</p>' +
        '<a class="btn ' + (ls.cards && seen === cs.length ? '' : 'primary') + ' block" href="#/karten/l/' + nr + '">' + (seen === cs.length ? 'Karten noch einmal' : seen ? 'Karten fortsetzen (' + (cs.length - seen) + ' neu)' : 'Karten lernen') + '</a>' + (ls.cards ? '<p class="ok-t"><b>✓ Erledigt</b></p>' : '') + '</div>';
    }
    // 5 Mini-Check
    html += '<div class="card"><div class="eyebrow">5 · Mini-Check</div><p>5 Fragen, Ziel: mindestens 80 %.</p><a class="btn ' + (ls.check ? '' : 'primary') + ' block" href="#/quiz/l/' + nr + '">' + (ls.check ? 'Noch einmal' : 'Mini-Check starten') + '</a>' + (ls.checkScore != null ? '<p class="' + (ls.check ? 'ok-t' : 'warn-t') + '"><b>Letztes Ergebnis: ' + ls.checkScore + ' %</b></p>' : '') + '</div>';
    // 6 Praxis
    if (l.praxis) {
      html += '<div class="card"><div class="eyebrow">6 · Praxis</div><p><b>' + esc(l.praxis.label) + '</b></p><a class="btn block" href="' + esc(l.praxis.route) + '">Öffnen</a><label class="chk" style="margin-top:8px"><input type="checkbox" id="bPrax"' + (ls.practice ? ' checked' : '') + '><span>Erledigt</span></label></div>';
    }
    var ready = ls.read && ls.cards && ls.check && (!f || ls.lt);
    if (ls.done) html += '<div class="card tint"><b class="ok-t">✓ Lektion abgeschlossen am ' + new Date(ls.done).toLocaleDateString('de-DE') + '</b></div>';
    else html += '<button class="btn ok block" id="bDone"' + (ready ? '' : ' disabled') + '>Lektion abschließen</button>' + (ready ? '' : '<p class="note" style="text-align:center">Erst Fachtext, Lückentext, Karten und Mini-Check erledigen.</p>');
    var next = LESN[nr + 1];
    if (next) html += '<div class="sp"></div><a class="btn ghost block" href="#/lektion/' + next.nr + '">Nächste Lektion: ' + esc(next.titel) + ' ›</a>';
    view.innerHTML = html;
    var b;
    view.querySelectorAll('details[data-sec]').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        var i = d.getAttribute('data-sec');
        if ((lesState(nr).sec || {})[i]) return;
        S.change(function (s) { var o = s.lessons[nr] || {}; o.sec = o.sec || {}; o.sec[i] = Date.now(); s.lessons[nr] = o; });
        var dot = d.querySelector('.secdot'); if (dot) { dot.className = 'secdot on'; dot.textContent = '✓'; }
        var c = view.querySelector('#secCount'); if (c) c.textContent = Math.min(Object.keys(lesState(nr).sec || {}).length, fachTeile(nr).length) + '/' + fachTeile(nr).length + ' gelesen';
      });
    });
    if ((b = view.querySelector('#bRead'))) b.onclick = function () { setLes(nr, { read: true }); var y = window.scrollY; render(); window.scrollTo(0, y); toast('Gelesen ✓'); };
    if (f) bindLt(nr, view);
    if ((b = view.querySelector('#bPrax'))) b.onchange = function () { setLes(nr, { practice: this.checked }); var d = document.getElementById('stepPrax'); if (d) d.className = this.checked ? 'done' : ''; };
    if ((b = view.querySelector('#bDone'))) b.onclick = function () { setLes(nr, { done: Date.now() }); toast('Lektion ' + nr + ' abgeschlossen ✓'); render(); window.scrollTo(0, 0); };
  };

  // ---------- KARTEIKARTEN ----------
  ROUTES.karten = function (p) {
    var mode = p[1] || 'due', arg = p[2], key = p.join('/');
    var s = sess.karten && sess.karten.key === key ? sess.karten : null;
    if (!s) {
      var q, title, backH = '#/lernen/training', backL = 'Training';
      if (mode === 'l') {
        var all = cardsOf(+arg), unseen = all.filter(function (c) { return !st().cards[c.id]; });
        q = unseen.length ? unseen : all; title = 'Lektion ' + arg; backH = '#/lektion/' + arg; backL = 'Lektion ' + arg;
      } else if (mode === 'modul') { q = shuffle(cardsOfModul(arg)); title = arg; }
      else if (mode === 'stufe') { q = shuffle(CARDS.filter(function (c) { return c.lv === +arg; })); title = 'Stufe ' + arg; }
      else if (mode === 'fehler') { q = shuffle(Object.keys(st().mistakes).map(function (id) { return CARD[id]; }).filter(Boolean)); title = 'Fehlerheft'; backH = '#/lernen/fehlerheft'; backL = 'Fehlerheft'; }
      else { q = shuffle(dueCards()); title = 'Wiederholung'; backH = '#/heute'; backL = 'Heute'; }
      s = sess.karten = { key: key, mode: mode, arg: arg, queue: q.map(function (c) { return c.id; }), i: 0, show: false, again: {}, right: 0, total: q.length, title: title, backH: backH, backL: backL };
    }
    if (mode !== 'due') setResume('#/' + key, 'Karten: ' + s.title);
    drawCard();
  };
  function drawCard() {
    var s = sess.karten;
    var head = back(s.backH, s.backL) + '<div class="row"><h1 class="grow">' + esc(s.title) + '</h1><small>' + Math.min(s.i + 1, s.queue.length) + ' / ' + s.queue.length + '</small></div><div class="progress"><i style="width:' + (s.queue.length ? s.i / s.queue.length * 100 : 100) + '%"></i></div>';
    if (!s.queue.length) { view.innerHTML = head + '<div class="card empty">Keine Karten in dieser Auswahl.' + (s.mode === 'due' ? '<br>Für heute ist alles wiederholt.' : '') + '</div><a class="btn block" href="' + s.backH + '">Zurück</a>'; return; }
    if (s.i >= s.queue.length) {
      if (s.mode === 'l') setLes(+s.arg, { cards: true });
      view.innerHTML = head + '<div class="card tint" style="text-align:center"><h2>Durchgang geschafft</h2><p>' + s.right + ' von ' + s.total + ' auf Anhieb gewusst.</p></div><a class="btn primary block" href="' + s.backH + '">' + (s.mode === 'l' ? 'Zurück zur Lektion' : 'Fertig') + '</a>';
      sess.karten = null; return;
    }
    var c = CARD[s.queue[s.i]];
    var lv = '<span class="badge b-lv">Stufe ' + c.lv + '</span>';
    view.innerHTML = head + '<div class="card flash" id="flash"><div class="eyebrow">' + lv + ' · Lektion ' + c.l + '</div><div class="q">' + esc(c.q) + '</div>' +
      (s.show ? '<div class="a">' + esc(c.a) + '</div>' + (c.x ? '<div class="x">' + esc(c.x) + '</div>' : '') : '<div class="hint">Tippen zum Aufdecken</div>') + '</div>' +
      (s.show ? '<div class="btns three"><button class="btn bad" data-q="0">Nicht gewusst</button><button class="btn warn" data-q="1">Unsicher</button><button class="btn ok" data-q="2">Gewusst</button></div>' : '<button class="btn primary block" id="reveal">Antwort zeigen</button>');
    var f = view.querySelector('#flash'); if (!s.show) { f.onclick = reveal; view.querySelector('#reveal').onclick = reveal; }
    view.querySelectorAll('[data-q]').forEach(function (b) { b.onclick = function () { answer(+b.getAttribute('data-q')); }; });
    function reveal() { s.show = true; drawCard(); }
  }
  function answer(q) {
    var s = sess.karten, id = s.queue[s.i];
    rate(id, q, s.mode === 'fehler');
    if (q === 2 && !s.again[id]) s.right++;
    if (q === 0 && !s.again[id]) { s.again[id] = 1; s.queue.push(id); }
    s.i++; s.show = false; drawCard(); window.scrollTo(0, 0);
  }

  // ---------- QUIZ ----------
  ROUTES.quiz = function (p) {
    var mode = p[1] || 'mix', arg = p[2], key = p.slice(0, 3).join('/');
    var s = sess.quiz && sess.quiz.key === key ? sess.quiz : null;
    if (!s) {
      var pool, n = 10, title, backH = '#/lernen/training', backL = 'Training', tkey;
      var withD = function (c) { return c.d && c.d.length === 3; };
      if (mode === 'l') {
        pool = cardsOf(+arg).filter(withD);
        if (!pool.length) { var prev = LES.filter(function (l) { return l.nr < +arg; }).map(function (l) { return l.nr; }); pool = CARDS.filter(function (c) { return prev.indexOf(c.l) >= 0 && withD(c); }); }
        n = 5; title = 'Mini-Check Lektion ' + arg; backH = '#/lektion/' + arg; backL = 'Lektion ' + arg;
      } else if (mode === 'modul') { pool = cardsOfModul(arg).filter(withD); n = Math.min(10, pool.length); title = 'Test: ' + arg; tkey = 'modul:' + arg; }
      else if (mode === 'gesamt') { pool = CARDS.filter(withD); n = 30; title = 'Gesamtprüfung'; tkey = 'gesamt'; }
      else {
        var learned = CARDS.filter(function (c) { return st().cards[c.id] && withD(c); });
        pool = learned.length >= 10 ? learned : CARDS.filter(function (c) { return withD(c) && c.l <= 3; });
        title = 'Schnell-Quiz';
      }
      var qs = shuffle(pool).slice(0, n).map(function (c) { return { id: c.id, opts: shuffle([c.a].concat(c.d)) }; });
      s = sess.quiz = { key: key, mode: mode, arg: arg, qs: qs, i: 0, picked: null, right: 0, wrong: [], title: title, backH: backH, backL: backL, tkey: tkey };
    }
    drawQuiz();
  };
  function drawQuiz() {
    var s = sess.quiz;
    var head = back(s.backH, s.backL) + '<div class="row"><h1 class="grow">' + esc(s.title) + '</h1><small>' + Math.min(s.i + 1, s.qs.length) + ' / ' + s.qs.length + '</small></div><div class="progress"><i style="width:' + (s.qs.length ? s.i / s.qs.length * 100 : 0) + '%"></i></div>';
    if (!s.qs.length) { view.innerHTML = head + '<div class="card empty">Für diese Auswahl gibt es keine Quizfragen.</div>'; return; }
    if (s.i >= s.qs.length) {
      var score = Math.round(s.right / s.qs.length * 100), pass = score >= 80;
      if (!s.saved) {
        s.saved = true;
        if (s.mode === 'l') { var prevOk = lesState(+s.arg).check; setLes(+s.arg, { checkScore: score, check: prevOk || pass }); }
        if (s.tkey) S.change(function (st_) { var t = st_.tests[s.tkey] || {}; t.last = score; t.best = Math.max(t.best || 0, score); t.ts = Date.now(); t.n = (t.n || 0) + 1; st_.tests[s.tkey] = t; });
      }
      view.innerHTML = head + '<div class="card ' + (pass ? 'tint' : 'gold') + '" style="text-align:center"><div class="res">' + score + ' %</div><p>' + s.right + ' von ' + s.qs.length + ' richtig. ' + (pass ? 'Bestanden.' : 'Ziel sind 80 % – die falschen Fragen stehen jetzt im Fehlerheft.') + '</p></div>' +
        (s.wrong.length ? '<h2>Zum Nacharbeiten</h2><div class="card">' + s.wrong.map(function (id) { var c = CARD[id]; return '<div class="item"><span class="grow"><span class="t">' + esc(c.q) + '</span><br><span class="s">' + esc(c.a) + '</span></span></div>'; }).join('') + '</div>' : '') +
        '<div class="btns"><button class="btn" id="qAgain">Neuer Durchgang</button><a class="btn primary grow" href="' + s.backH + '">' + (s.mode === 'l' ? 'Zurück zur Lektion' : 'Fertig') + '</a></div>';
      view.querySelector('#qAgain').onclick = function () { sess.quiz = null; render(); };
      return;
    }
    var q = s.qs[s.i], c = CARD[q.id];
    var html = head + '<div class="card"><div class="eyebrow"><span class="badge b-lv">Stufe ' + c.lv + '</span> · Lektion ' + c.l + '</div><h3 style="font-size:1.1rem">' + esc(c.q) + '</h3></div>';
    html += q.opts.map(function (o, k) {
      var cls = '';
      if (s.picked !== null) { if (o === c.a) cls = 'right'; else if (k === s.picked) cls = 'wrong'; }
      return '<button class="opt ' + cls + '" data-k="' + k + '"' + (s.picked !== null ? ' disabled' : '') + '>' + esc(o) + '</button>';
    }).join('');
    if (s.picked !== null) html += (c.x ? '<div class="card flat"><small>' + esc(c.x) + '</small></div>' : '') + '<button class="btn primary block" id="qNext">' + (s.i + 1 < s.qs.length ? 'Weiter' : 'Auswertung') + '</button>';
    view.innerHTML = html;
    view.querySelectorAll('.opt').forEach(function (b) {
      b.onclick = function () {
        if (s.picked !== null) return;
        s.picked = +b.getAttribute('data-k');
        var ok = q.opts[s.picked] === c.a;
        if (ok) { s.right++; S.change(function (st_) { var cc = st_.cards[c.id]; if (cc) { cc.r = (cc.r || 0) + 1; } }); }
        else { s.wrong.push(c.id); rate(c.id, 0); }
        drawQuiz();
      };
    });
    var n = view.querySelector('#qNext'); if (n) n.onclick = function () { s.i++; s.picked = null; drawQuiz(); window.scrollTo(0, 0); };
  }

  // ---------- PRAXIS ----------
  ROUTES.praxis = function (p) {
    var sub = p[1];
    if (sub === 'einwaende') return p[2] ? praxEinwand(p[2]) : praxEinwaende();
    if (sub === 'schulungen') return p[2] ? praxSchulung(p[2]) : praxSchulungen();
    if (sub === 'antritt') return praxAntritt();
    if (sub === 'anlass') return praxAnlass();
    if (sub === 'begleitung') return praxBegleitung();
    if (sub === 'vergleich') return praxVergleich();
    if (sub === 'einarbeitung') return praxEinarbeitung(p[2]);
    view.innerHTML = '<h1>Praxis</h1><p class="muted2">Werkzeuge für deinen Auftritt bei Bankpartnern und Beratern.</p><div class="grid2">' +
      tile('#/praxis/antritt', 'Antritt', 'Erster Eindruck, Vorstellung, Stoppuhr') +
      tile('#/praxis/einwaende', 'Einwände', P.einwaende.length + ' Kunden- und Berater-Einwände') +
      tile('#/praxis/anlass', 'Anlass-Matrix', 'Bankanlass → Vorsorgethema') +
      tile('#/praxis/begleitung', 'Gesprächsbegleitung', 'Vorher · im Gespräch · danach') +
      tile('#/praxis/schulungen', 'Kurzschulungen', P.schulungen.length + ' Impulse à 15 Minuten') +
      tile('#/praxis/vergleich', 'Fair vergleichen', 'Union vs. Württembergische, Depot vs. RV') +
      tile('#/praxis/einarbeitung', 'Einarbeitung', 'Plan, Fragen, Journal, Selbstcheck') + '</div>';
  };
  function tile(h, b, s) { return '<a class="tile" href="' + h + '"><b>' + esc(b) + '</b><span>' + esc(s) + '</span></a>'; }

  function praxEinwaende() {
    var e = st().einwaende;
    var html = back('#/praxis', 'Praxis') + '<h1>Einwände</h1><p class="muted2">Kern lesen, Musterantwort aufklappen und ehrlich einschätzen, wie sicher sie sitzt.</p>';
    ['Kunde', 'Bankberater'].forEach(function (w) {
      html += '<h2>' + (w === 'Kunde' ? 'Von Kunden' : 'Von Bankberatern') + '</h2><div class="card">';
      P.einwaende.filter(function (x) { return x.wer === w; }).forEach(function (x) {
        var r = (e[x.id] || {}).rating;
        html += '<a class="item" href="#/praxis/einwaende/' + x.id + '"><span class="num ' + (r === 3 ? 'done' : r ? 'late' : '') + '">' + (r === 3 ? '✓' : r || '·') + '</span><span class="grow"><span class="t">' + esc(x.titel) + '</span><br><span class="s">' + esc(x.kern) + '</span></span><span class="chev">›</span></a>';
      });
      html += '</div>';
    });
    view.innerHTML = html;
  }
  function praxEinwand(id) {
    var x = P.einwaende.filter(function (e) { return e.id === id; })[0]; if (!x) { location.hash = '#/praxis/einwaende'; return; }
    setResume('#/praxis/einwaende/' + id, 'Einwand: ' + x.titel);
    var e = st().einwaende[id] || {};
    var html = back('#/praxis/einwaende', 'Einwände') + '<div class="eyebrow">' + esc(x.wer) + '</div><h1>' + esc(x.titel) + '</h1>' +
      '<div class="card"><div class="eyebrow">Kern</div><p><b>' + esc(x.kern) + '</b></p>' +
      '<details class="fach"' + (sess.ewShown === id ? ' open' : '') + ' id="ewD"><summary>Musterantwort anzeigen</summary><div class="inner fachtext"><p>' + esc(x.antwort) + '</p><div class="eyebrow">Warum es wirkt</div><p class="muted2">' + esc(x.warum) + '</p></div></details></div>' +
      '<div class="card"><div class="eyebrow">Wie sicher bist du?</div><div class="seg" id="rate">' + [[1, 'Noch unsicher'], [2, 'Geht'], [3, 'Sitzt']].map(function (r) { return '<button data-r="' + r[0] + '" class="' + (e.rating === r[0] ? 'on' : '') + '">' + r[1] + '</button>'; }).join('') + '</div></div>';
    var idx = P.einwaende.indexOf(x), nx = P.einwaende[idx + 1];
    if (nx) html += '<a class="btn ghost block" href="#/praxis/einwaende/' + nx.id + '">Nächster Einwand ›</a>';
    view.innerHTML = html;
    view.querySelector('#ewD').addEventListener('toggle', function () { if (this.open) sess.ewShown = id; });
    view.querySelectorAll('#rate button').forEach(function (bt) { bt.onclick = function () { var r = +bt.getAttribute('data-r'); sess.ewShown = id; S.change(function (s) { var o = s.einwaende[id] || {}; o.rating = r; o.ts = Date.now(); s.einwaende[id] = o; }); praxEinwand(id); toast('Bewertung gespeichert'); }; });
  }

  function praxSchulungen() {
    view.innerHTML = back('#/praxis', 'Praxis') + '<h1>Kurzschulungen</h1><p class="muted2">Aufbau: ein Ziel, drei Kernbotschaften, eine Übung, ein Merksatz – in 15 Minuten.</p><div class="card">' +
      P.schulungen.map(function (x) { return '<a class="item" href="#/praxis/schulungen/' + x.id + '"><span class="grow"><span class="t">' + esc(x.titel) + '</span><br><span class="s">' + esc(x.ziel) + '</span></span><span class="chev">›</span></a>'; }).join('') + '</div>';
  }
  function praxSchulung(id) {
    var x = P.schulungen.filter(function (e) { return e.id === id; })[0]; if (!x) { location.hash = '#/praxis/schulungen'; return; }
    setResume('#/praxis/schulungen/' + id, 'Kurzschulung: ' + x.titel);
    view.innerHTML = back('#/praxis/schulungen', 'Kurzschulungen') + '<h1>' + esc(x.titel) + '</h1><div class="card tint"><div class="eyebrow">Ziel</div><p>' + esc(x.ziel) + '</p></div>' +
      '<div class="card"><div class="eyebrow">Ablauf</div><table class="tbl"><tbody>' + x.ablauf.map(function (a) { return '<tr><td style="white-space:nowrap"><b>' + esc(a[0]) + '</b></td><td><b>' + esc(a[1]) + '</b><br>' + esc(a[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="card"><div class="eyebrow">Kernbotschaften</div><ol>' + x.kern.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ol></div>' + stopwatchHtml() ;
    bindStopwatch();
  }

  // Stoppuhr
  var sw = { t0: 0, acc: 0, h: null };
  function stopwatchHtml() { return '<div class="card"><div class="eyebrow">Stoppuhr</div><div class="timer" id="swT">0:00</div><div class="btns three"><button class="btn primary" id="swGo">Start</button><button class="btn" id="swReset">Zurücksetzen</button></div></div>'; }
  function bindStopwatch() {
    var T = view.querySelector('#swT'), go = view.querySelector('#swGo');
    function fmt() { var ms = sw.acc + (sw.h ? Date.now() - sw.t0 : 0), s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
    function upd() { if (!document.body.contains(T)) { clearInterval(sw.h); sw.acc += Date.now() - sw.t0; sw.h = null; return; } T.textContent = fmt(); }
    T.textContent = fmt(); go.textContent = sw.h ? 'Stopp' : 'Start';
    if (sw.h) { clearInterval(sw.h); sw.h = setInterval(upd, 250); }
    go.onclick = function () { if (sw.h) { clearInterval(sw.h); sw.acc += Date.now() - sw.t0; sw.h = null; go.textContent = 'Start'; } else { sw.t0 = Date.now(); sw.h = setInterval(upd, 250); go.textContent = 'Stopp'; } };
    view.querySelector('#swReset').onclick = function () { clearInterval(sw.h); sw.h = null; sw.acc = 0; T.textContent = '0:00'; go.textContent = 'Start'; };
  }

  function praxAntritt() {
    setResume('#/praxis/antritt', 'Antritt: Vorstellung');
    var A = P.antritt;
    var html = back('#/praxis', 'Praxis') + '<h1>Antritt: Der erste Eindruck</h1><p class="muted2">Wie stelle ich mich gut und richtig vor? Muster-Vorstellungen zum Lesen und laut Sprechen – mit Stoppuhr und Aufnahme. Bei Du-Kultur in der Bank die Anrede anpassen.</p>' +
      '<div class="card"><div class="eyebrow">Sechs Prinzipien</div><ol>' + A.prinzipien.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>';
    A.pitches.forEach(function (x, i) {
      html += '<details class="fach"' + (i === 0 ? ' open' : '') + '><summary>' + esc(x.titel) + ' <small class="muted">· ' + wc(x.muster) + '</small></summary><div class="inner fachtext">' + esc(x.muster).split('\n\n').map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></details>';
    });
    html += stopwatchHtml() + '<div class="card"><div class="eyebrow">Aufnahme (wird nicht gespeichert)</div><p class="muted2">Hör dir an, wie du wirkst: Tempo, Pausen, Füllwörter.</p><div class="btns"><button class="btn" id="recBtn">● Aufnahme starten</button></div><audio id="recAudio" controls style="width:100%;margin-top:10px;display:none"></audio><p class="note" id="recNote"></p></div>' +
      '<div class="card"><div class="eyebrow">Fragen für dein Erwartungsgespräch</div><ul>' + A.fragen.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="grid2"><div class="card"><div class="eyebrow ok-t">Do</div><ul>' + A.dos.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div class="card"><div class="eyebrow bad-t">Don\'t</div><ul>' + A.donts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>';
    view.innerHTML = html;
    bindStopwatch(); bindRecorder();
  }
  function wc(t) { var n = (t.trim().match(/\S+/g) || []).length; var sec = Math.round(n / 130 * 60); return 'ca. ' + (sec >= 60 ? Math.floor(sec / 60) + ' Min. ' : '') + (sec % 60) + ' Sek. gesprochen'; }
  var rec = { mr: null, chunks: [] };
  function bindRecorder() {
    var b = view.querySelector('#recBtn'), au = view.querySelector('#recAudio'), note = view.querySelector('#recNote');
    if (!window.MediaRecorder || !navigator.mediaDevices) { b.disabled = true; note.textContent = 'Aufnahme wird von diesem Browser nicht unterstützt.'; return; }
    b.onclick = function () {
      if (rec.mr && rec.mr.state === 'recording') { rec.mr.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        rec.chunks = []; var mr = rec.mr = new MediaRecorder(stream);
        mr.ondataavailable = function (e) { if (e.data && e.data.size) rec.chunks.push(e.data); };
        mr.onstop = function () { stream.getTracks().forEach(function (t) { t.stop(); }); var blob = new Blob(rec.chunks, { type: mr.mimeType || 'audio/mp4' }); au.src = URL.createObjectURL(blob); au.style.display = 'block'; b.textContent = '● Neue Aufnahme'; b.classList.remove('rec'); };
        mr.start(); b.textContent = '■ Aufnahme stoppen'; b.classList.add('rec');
      }).catch(function () { note.textContent = 'Kein Zugriff auf das Mikrofon. In den iPhone-Einstellungen freigeben.'; });
    };
  }

  function praxAnlass() {
    var f = sess.anlassF || 'alle';
    var list = P.anlass.filter(function (a) { return f === 'alle' || a.bbbank; });
    view.innerHTML = back('#/praxis', 'Praxis') + '<h1>Anlass-Matrix</h1><p class="muted2">Jeder Bankanlass ist ein Vorsorgeanlass. Die Einstiegsfrage muss so einfach sein, dass der Berater sie wirklich stellt.</p>' +
      '<div class="seg" style="margin-bottom:12px"><button data-f="alle" class="' + (f === 'alle' ? 'on' : '') + '">Alle (' + P.anlass.length + ')</button><button data-f="top" class="' + (f === 'top' ? 'on' : '') + '">Top für BBBank</button></div>' +
      list.map(function (a) { return '<details><summary>' + esc(a.anlass) + (a.bbbank ? ' <span class="badge b-beschlossen">BBBank</span>' : '') + '</summary><div class="inner"><div class="kv"><span>Thema</span><b>' + esc(a.thema) + '</b></div><p style="margin-top:8px"><b>Einstiegsfrage:</b> ' + esc(a.frage) + '</p><p><b>Lösung:</b> ' + esc(a.loesung) + '</p><p class="warn-t"><b>Achtung:</b> ' + esc(a.achtung) + '</p></div></details>'; }).join('');
    view.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { sess.anlassF = b.getAttribute('data-f'); praxAnlass(); }; });
  }

  function checklist(prefix, items) {
    var c = st().checks[prefix] || {};
    return items.map(function (t, i) { return '<label class="chk"><input type="checkbox" data-ck="' + prefix + '" data-i="' + i + '"' + (c[i] ? ' checked' : '') + '><span>' + esc(t) + '</span></label>'; }).join('');
  }
  function bindChecks() {
    view.querySelectorAll('[data-ck]').forEach(function (cb) {
      cb.onchange = function () { var p = cb.getAttribute('data-ck'), i = cb.getAttribute('data-i'), v = cb.checked; S.change(function (s) { var o = s.checks[p] || {}; if (v) o[i] = true; else delete o[i]; s.checks[p] = o; }); };
    });
  }
  function praxBegleitung() {
    view.innerHTML = back('#/praxis', 'Praxis') + '<h1>Gesprächsbegleitung</h1><p class="muted2">Der Kunde gehört dem Berater. Du machst ihn stark.</p>' +
      P.begleitung.map(function (b, i) { return '<div class="card"><div class="eyebrow">' + esc(b.phase) + '</div>' + checklist('begl' + i, b.punkte) + '</div>'; }).join('') +
      '<button class="btn block" id="reset">Haken zurücksetzen (nächste Begleitung)</button>';
    bindChecks();
    view.querySelector('#reset').onclick = function () { if (!confirm('Alle Haken der Gesprächsbegleitung zurücksetzen?')) return; S.change(function (s) { P.begleitung.forEach(function (b, i) { delete s.checks['begl' + i]; }); }); praxBegleitung(); };
  }

  function praxVergleich() {
    var V = P.vergleich;
    var dvr = [
      ['Kosten', 'meist niedriger (ETF ab ca. 0,2 % p. a.)', 'höher (Abschluss-, Verwaltungs-, Fondskosten)'],
      ['Flexibilität', 'jederzeit verfügbar', 'eingeschränkt; Kündigung oft mit Verlust'],
      ['Garantien', 'keine', 'wählbar, mit Sicherungsvermögen'],
      ['Lebenslange Zahlung', 'nein – Kapital kann aufgebraucht werden', 'ja, garantierter Rentenfaktor'],
      ['Steuer Ansparphase', 'laufend (Vorabpauschale, Erträge)', 'keine laufende Besteuerung'],
      ['Steuer Auszahlung', 'Abgeltungsteuer auf Gewinne', 'Rente: Ertragsanteil (17 % mit 67); Kapital: Halbeinkünfte nach 12 J./62'],
      ['Hinterbliebene', 'Depot wird vererbt', 'Rentengarantiezeit, Todesfallleistung, Bezugsrecht'],
      ['Geeignet für', 'Vermögensaufbau, Rendite, Flexibilität', 'Sicherheit, Langlebigkeit, planbares Einkommen']];
    view.innerHTML = back('#/praxis', 'Praxis') + '<h1>Fair vergleichen</h1><p class="note">' + esc(V.stand) + '</p>' +
      '<h2>Altersvorsorgedepot: Union Investment und Württembergische</h2>' +
      V.zeilen.map(function (z) { return '<div class="card"><div class="eyebrow">' + esc(z[0]) + '</div><div class="kv" style="display:block"><small class="muted">' + esc(V.spalten[0]) + '</small><br>' + esc(z[1]) + '</div><div class="kv" style="display:block;border:0"><small class="muted">' + esc(V.spalten[1]) + '</small><br>' + esc(z[2]) + '</div></div>'; }).join('') +
      '<div class="card tint"><div class="eyebrow">Faire Positionierung</div><ul>' + V.fair.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<h2>Depot oder Rentenversicherung (Schicht 3)</h2><div class="card"><table class="tbl"><thead><tr><th></th><th>Depot</th><th>Rentenvers.</th></tr></thead><tbody>' + dvr.map(function (r) { return '<tr><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table><p class="note">Die ehrliche Antwort: Es kommt auf den Zweck an – oft ist die Kombination am besten.</p></div>';
  }

  function praxEinarbeitung(sub) {
    var E = P.einarbeitung, tab = sub || 'plan';
    var html = back('#/praxis', 'Praxis') + '<h1>Einarbeitung</h1><div class="seg" style="margin-bottom:12px">' + [['plan', 'Plan'], ['fragen', 'Fragen'], ['journal', 'Journal'], ['glossar', 'Glossar'], ['check', 'Selbstcheck']].map(function (t) { return '<button data-t="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (tab === 'plan') {
      html += '<p class="muted2">Orientierung für zwei Wochen Innendienst ab 04.01.2027 – passe ihn an deinen echten Plan an.</p><div class="card">' + E.plan.map(function (d) { return '<div class="item"><span class="num">' + esc(d.tag.slice(0, 2)) + '</span><span class="grow"><span class="t">' + esc(d.tag) + '</span><br><span class="s">' + esc(d.fokus) + '</span></span></div>'; }).join('') + '</div>';
    } else if (tab === 'fragen') {
      html += '<p class="muted2">Hake ab, was geklärt ist.</p>' + E.fragen.map(function (g, i) { return '<div class="card"><div class="eyebrow">An: ' + esc(g.an) + '</div>' + checklist('fragen' + i, g.fragen) + '</div>'; }).join('');
    } else if (tab === 'journal') {
      html += '<div class="card"><div class="eyebrow">Heute gelernt</div><input type="date" id="jd" value="' + today() + '"><div class="sp"></div><textarea id="jt" placeholder="Drei Erkenntnisse, offene Fragen, nächste Schritte … (keine Kundendaten)">' + esc(st().notes.journalDraft || '') + '</textarea><div class="sp"></div><button class="btn primary block" id="jsave">Eintrag speichern</button></div>' +
        (st().journal.length ? st().journal.map(function (j, i) { return '<div class="card"><div class="row"><b class="grow">' + dateDE(j.d, true) + '</b><button class="btn sm ghost" data-jdel="' + i + '">Löschen</button></div><p style="white-space:pre-wrap">' + esc(j.text) + '</p></div>'; }).join('') : '<div class="empty">Noch keine Einträge.</div>');
    } else if (tab === 'glossar') {
      html += '<div class="card"><div class="eyebrow">Eigener Begriff</div><input type="text" id="gt" placeholder="Begriff, z. B. interne Abkürzung"><div class="sp"></div><textarea id="ge" style="min-height:70px" placeholder="Erklärung"></textarea><div class="sp"></div><button class="btn primary block" id="gsave">Hinzufügen</button></div>' +
        (st().glossarEigen.length ? '<div class="card">' + st().glossarEigen.map(function (g, i) { return '<div class="item"><span class="grow"><span class="t">' + esc(g.t) + '</span><br><span class="s">' + esc(g.e) + '</span></span><button class="btn sm ghost" data-gdel="' + i + '">✕</button></div>'; }).join('') + '</div>' : '<div class="empty">Noch keine eigenen Begriffe.</div>');
    } else {
      var sc = st().checks.selbst || {};
      html += '<p class="muted2">Ehrliche Einschätzung: 1 = noch unsicher, 2 = geht, 3 = sitzt.</p><div class="card">' + E.selbstcheck.map(function (t, i) { return '<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div style="margin-bottom:6px">' + esc(t) + '</div><div class="seg">' + [1, 2, 3].map(function (v) { return '<button data-sc="' + i + '" data-v="' + v + '" class="' + (sc[i] === v ? 'on' : '') + '">' + v + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>';
      var vals = Object.keys(sc).map(function (k) { return sc[k]; });
      if (vals.length) html += '<p class="note">Durchschnitt: ' + (vals.reduce(function (a, b) { return a + b; }, 0) / vals.length).toFixed(1).replace('.', ',') + ' von 3 · ' + vals.length + ' von ' + E.selbstcheck.length + ' bewertet.</p>';
    }
    view.innerHTML = html;
    view.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { location.hash = '#/praxis/einarbeitung/' + b.getAttribute('data-t'); }; });
    bindChecks();
    var jt = view.querySelector('#jt');
    if (jt) {
      jt.addEventListener('input', function () { var v = jt.value; deferEdit('jdraft', function (s) { s.notes.journalDraft = v; }); });
      view.querySelector('#jsave').onclick = function () {
        var v = jt.value.trim(), d = view.querySelector('#jd').value || today(); if (!v) { toast('Bitte erst etwas schreiben'); return; }
        if (pending.jdraft) { clearTimeout(pending.jdraft.h); delete pending.jdraft; }
        S.change(function (s) { s.journal.unshift({ d: d, text: v, ts: Date.now() }); s.journal.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; }); s.notes.journalDraft = ''; });
        toast('Eintrag gespeichert'); praxEinarbeitung('journal');
      };
    }
    view.querySelectorAll('[data-jdel]').forEach(function (b) { b.onclick = function () { if (!confirm('Eintrag löschen?')) return; var i = +b.getAttribute('data-jdel'); S.change(function (s) { s.journal.splice(i, 1); }); praxEinarbeitung('journal'); }; });
    var gs = view.querySelector('#gsave');
    if (gs) gs.onclick = function () { var t = view.querySelector('#gt').value.trim(), e = view.querySelector('#ge').value.trim(); if (!t) { toast('Bitte einen Begriff eingeben'); return; } S.change(function (s) { s.glossarEigen.push({ t: t, e: e }); s.glossarEigen.sort(function (a, b) { return a.t.localeCompare(b.t, 'de'); }); }); toast('Begriff gespeichert'); praxEinarbeitung('glossar'); };
    view.querySelectorAll('[data-gdel]').forEach(function (b) { b.onclick = function () { if (!confirm('Begriff löschen?')) return; var i = +b.getAttribute('data-gdel'); S.change(function (s) { s.glossarEigen.splice(i, 1); }); praxEinarbeitung('glossar'); }; });
    view.querySelectorAll('[data-sc]').forEach(function (b) { b.onclick = function () { var i = b.getAttribute('data-sc'), v = +b.getAttribute('data-v'); S.change(function (s) { var o = s.checks.selbst || {}; o[i] = v; s.checks.selbst = o; }); praxEinarbeitung('check'); }; });
  }

  // ---------- WISSEN ----------
  ROUTES.wissen = function (p) {
    var tab = p[1] || 'zahlen';
    if (tab === 'rechner' && p[2] && RE.has(p[2])) {
      var item = RE.list.filter(function (r) { return r.id === p[2]; })[0];
      setResume('#/wissen/rechner/' + p[2], 'Rechner: ' + item.titel);
      view.innerHTML = back('#/wissen/rechner', 'Rechner') + '<div id="rc"></div>';
      RE.render(p[2], view.querySelector('#rc')); return;
    }
    var html = '<h1>Wissen</h1><div class="seg" style="margin-bottom:12px">' + [['zahlen', 'Zahlen'], ['briefing', 'Briefing'], ['bibliothek', 'Bibliothek'], ['rechner', 'Rechner'], ['glossar', 'Glossar'], ['radar', 'Radar'], ['quellen', 'Quellen']].map(function (t) { return '<button data-t="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (tab === 'zahlen') {
      html += '<p class="muted2">Spickzettel Zahlen 2027 · Stand ' + esc(Z.stand) + '. Jede Zahl mit Status und Quelle.</p><p class="note">' + ['gilt', 'beschlossen', 'geplant', 'prognose'].map(badge).join(' ') + '</p>';
      if (W.neu) html += '<details class="neu"><summary>' + esc(W.neu.titel) + ' <small class="muted">(' + W.neu.punkte.length + ')</small></summary><div class="inner">' + W.neu.punkte.map(function (n) { return '<a class="item" href="#/bibliothek/' + n[2] + '"><span class="grow"><span class="t">' + esc(n[0]) + '</span><br><span class="s">' + esc(n[1]) + '</span></span><span class="chev">›</span></a>'; }).join('') + '</div></details>';
      Z.gruppen.forEach(function (g, gi) {
        html += '<details' + (gi === 0 ? ' open' : '') + '><summary>' + esc(g.titel) + ' <small class="muted">(' + g.werte.length + ')</small></summary><div class="inner">' + g.werte.map(function (w) {
          var q = Z.quellen[w.q];
          return '<div class="zahl"><div class="k">' + esc(w.k) + ' ' + badge(w.status) + '</div><div class="v">' + esc(w.v) + '</div>' + (w.alt ? '<div class="alt">' + esc(w.alt) + '</div>' : '') + (q ? '<div class="alt">Quelle: <a href="' + esc(q.u) + '" target="_blank" rel="noopener">' + esc(q.t) + '</a></div>' : '') + '</div>';
        }).join('') + '</div></details>';
      });
    } else if (tab === 'bibliothek') {
      html += '<p class="muted2">Alle Fachtexte nach Thema – als Nachschlagewerk, auch nach dem Lernplan.</p><div class="search"><input type="text" id="bq" placeholder="Suchen, z. B. Pflichtteil, Beihilfe, Ertragsanteil …" value="' + esc(sess.bq || '') + '"></div><div id="bl"></div>';
    } else if (tab === 'briefing') {
      var bl2 = briefings();
      html += '<p class="muted2">Jeden Montag ab 6 Uhr: die Woche in Vorsorge, Absicherung und Steuern – ca. 5 Minuten.</p>' + (bl2.length ? '<div class="card">' + bl2.map(function (b) { var u = !briefRead(b.id); return '<a class="item" href="#/briefing/' + b.id + '"><span class="num ' + (u ? 'today' : 'done') + '">' + b.kw + '</span><span class="grow"><span class="t">' + esc(b.titel) + '</span><br><span class="s">KW ' + b.kw + ' · ' + esc(b.zeitraum) + (u ? ' · neu' : '') + '</span></span><span class="chev">›</span></a>'; }).join('') + '</div>' : '<div class="empty">Das erste Briefing erscheint am Montag um 6 Uhr.</div>');
    } else if (tab === 'rechner') {
      html += '<p class="muted2">Für Gespräche und zum Verstehen. Alle Rechner sind Näherungen.</p><div class="card">' + RE.list.map(function (r) { return '<a class="item" href="#/wissen/rechner/' + r.id + '"><span class="grow"><span class="t">' + esc(r.titel) + '</span><br><span class="s">' + esc(r.sub) + '</span></span><span class="chev">›</span></a>'; }).join('') + '</div>';
    } else if (tab === 'glossar') {
      html += '<div class="search"><input type="text" id="gq" placeholder="Begriff suchen …" value="' + esc(sess.gq || '') + '"></div><div class="card" id="gl"></div>';
    } else if (tab === 'radar') {
      html += '<p class="muted2">Was ist beschlossen, was nur geplant? Stand ' + esc(Z.stand) + '.</p>' + W.radar.map(function (r) { return '<div class="card"><div class="row"><b class="grow">' + esc(r.titel) + '</b>' + badge(r.status) + '</div><div class="note" style="margin-top:2px">' + esc(r.datum) + '</div><p>' + esc(r.text) + '</p></div>'; }).join('');
    } else {
      html += '<p class="muted2">Primärquellen zuerst. Inhalte der App sind eigene Zusammenfassungen.</p><div class="card">' + W.quellen.map(function (q) { return '<a class="item" href="' + esc(q[1]) + '" target="_blank" rel="noopener"><span class="grow"><span class="t">' + esc(q[0]) + '</span><br><span class="s">' + esc(q[1].replace('https://', '')) + '</span></span><span class="chev">↗</span></a>'; }).join('') + '</div><h2>Einzelquellen der Zahlen</h2><div class="card">' +
        Object.keys(Z.quellen).map(function (k) { var q = Z.quellen[k]; return '<a class="item" href="' + esc(q.u) + '" target="_blank" rel="noopener"><span class="grow"><span class="t">' + esc(q.t) + '</span></span><span class="chev">↗</span></a>'; }).join('') + '</div>';
    }
    view.innerHTML = html;
    view.querySelectorAll('.seg [data-t]').forEach(function (b) { b.onclick = function () { location.hash = '#/wissen/' + b.getAttribute('data-t'); }; });
    if (tab === 'bibliothek') {
      var bq = view.querySelector('#bq'), bl = view.querySelector('#bl');
      var drawB = function () {
        var q = bq.value.trim().toLowerCase(); sess.bq = bq.value; var out = '';
        if (!q) {
          var mods = []; LES.forEach(function (l) { if (FACH[l.nr] && mods.indexOf(l.modul) < 0) mods.push(l.modul); });
          mods.forEach(function (m) {
            out += '<h3 style="margin-top:12px">' + esc(m) + '</h3><div class="card">' + LES.filter(function (l) { return l.modul === m && FACH[l.nr]; }).map(function (l) { return '<a class="item" href="#/bibliothek/' + l.nr + '"><span class="grow"><span class="t">' + esc(l.titel) + '</span><br><span class="s">Lektion ' + l.nr + ' · ca. ' + fachMin(l.nr) + ' Min.</span></span><span class="chev">›</span></a>'; }).join('') + '</div>';
          });
        } else {
          var hits = [];
          LES.forEach(function (l) {
            if (!FACH[l.nr]) return;
            var secs = fachTeile(l.nr).filter(function (t) { return (t.t + ' ' + t.h.replace(/<[^>]+>/g, ' ')).toLowerCase().indexOf(q) >= 0; });
            var inFall = (FACH[l.nr].fall.s + FACH[l.nr].fall.l).toLowerCase().indexOf(q) >= 0;
            if (secs.length || inFall || l.titel.toLowerCase().indexOf(q) >= 0) hits.push({ l: l, secs: secs, fall: inFall });
          });
          out = hits.length ? '<div class="card">' + hits.map(function (h) { return '<a class="item" href="#/bibliothek/' + h.l.nr + '/' + encodeURIComponent(q) + '"><span class="grow"><span class="t">' + esc(h.l.titel) + '</span><br><span class="s">' + (h.secs.map(function (t) { return esc(t.t); }).join(' · ') || '') + (h.fall ? (h.secs.length ? ' · ' : '') + 'Fallstudie' : '') + '</span></span><span class="chev">›</span></a>'; }).join('') + '</div>' : '<div class="empty">Kein Treffer.</div>';
        }
        bl.innerHTML = out;
      };
      bq.addEventListener('input', drawB); drawB();
    }
    if (tab === 'glossar') {
      var gq = view.querySelector('#gq'), gl = view.querySelector('#gl');
      var all = W.glossar.map(function (g) { return { t: g[0], e: g[1] }; }).concat(st().glossarEigen.map(function (g) { return { t: g.t, e: g.e, own: true }; })).sort(function (a, b) { return a.t.localeCompare(b.t, 'de'); });
      var draw = function () { var q = gq.value.trim().toLowerCase(); sess.gq = gq.value; var f = all.filter(function (g) { return !q || g.t.toLowerCase().indexOf(q) >= 0 || g.e.toLowerCase().indexOf(q) >= 0; }); gl.innerHTML = f.length ? f.map(function (g) { return '<div class="item" style="display:block"><span class="t">' + esc(g.t) + '</span>' + (g.own ? ' <span class="badge b-lv">eigen</span>' : '') + '<br><span class="s" style="color:var(--ink2)">' + esc(g.e) + '</span></div>'; }).join('') : '<div class="empty">Kein Treffer.</div>'; };
      gq.addEventListener('input', draw); draw();
    }
  };

  // ---------- MEHR ----------
  ROUTES.mehr = function () {
    var s = st(), secs = Object.keys(s.time).reduce(function (a, k) { return a + s.time[k]; }, 0) + timer.pending;
    var boxes = [0, 0, 0, 0, 0, 0]; Object.keys(s.cards).forEach(function (id) { if (CARD[id]) boxes[s.cards[id].b || 0]++; });
    var html = '<h1>Mehr</h1>' +
      '<div class="card"><h2>Speichern und Sicherung</h2><p class="muted2">Jede Änderung wird sofort auf dem iPhone gespeichert (doppelt) und – wenn eingerichtet – nach wenigen Sekunden in die Cloud übertragen.</p><div id="saveStatus"></div><div class="sp"></div>' +
      '<button class="btn primary block" id="mSave">Jetzt speichern und prüfen</button><div class="sp"></div><div class="grid2"><button class="btn" id="mExp">Sicherung exportieren</button><button class="btn" id="mImp">Sicherung importieren</button></div><input type="file" id="mFile" accept="application/json,.json" style="display:none">' +
      '<details style="margin-top:10px"><summary>Wiederherstellungspunkte (14 Tage)</summary><div class="inner" id="snaps">wird geladen …</div></details>' +
      (S.previous() ? '<button class="btn ghost block" id="mUndo">Letzte Wiederherstellung rückgängig machen</button>' : '') + '</div>' +
      '<div class="card"><h2>Einstellungen</h2><label class="f" for="sName">Dein Vorname (für die Begrüßung)</label><input type="text" id="sName" value="' + esc(s.settings.name || '') + '">' +
      '<label class="f" for="sGoal">Tagesziel in Minuten</label><input type="text" inputmode="numeric" id="sGoal" value="' + (s.settings.goalMin || 30) + '"><div class="note">Die Lernzeit wird nur gezählt, solange die App sichtbar ist und du sie benutzt – über den Tag verteilt.</div></div>' +
      '<div class="card"><h2>Statistik</h2>' +
      '<div class="kv"><span>Lernzeit gesamt</span><b>' + Math.floor(secs / 3600) + ' Std. ' + Math.floor(secs % 3600 / 60) + ' Min.</b></div>' +
      '<div class="kv"><span>Lektionen abgeschlossen</span><b>' + LES.filter(function (l) { return lesDone(l.nr); }).length + ' / ' + LES.length + '</b></div>' +
      '<div class="kv"><span>Karten gelernt</span><b>' + seenCount() + ' / ' + CARDS.length + '</b></div>' +
      '<div class="kv"><span>Karten nach Fach (1 → 5)</span><b>' + boxes.slice(1).join(' · ') + '</b></div>' +
      '<div class="kv"><span>Einwände geübt</span><b>' + Object.keys(s.einwaende).length + ' / ' + P.einwaende.length + '</b></div>' +
      '<div class="kv"><span>Gesamtprüfung bestes Ergebnis</span><b>' + ((s.tests.gesamt || {}).best != null ? s.tests.gesamt.best + ' %' : '–') + '</b></div></div>' +
      '<div class="card"><h2>Auf dem iPhone installieren</h2><ol><li>Fundament in <b>Safari</b> öffnen und mit dem E-Mail-Code anmelden.</li><li>Teilen-Symbol → <b>Zum Home-Bildschirm</b>.</li><li>Ab jetzt nur noch über das Symbol öffnen. Beim ersten Start dort einmal neu anmelden – danach synchronisiert die App mit der Cloud.</li></ol><p class="note">Ohne Installation kann iOS die lokalen Daten einer Webseite nach einigen Tagen ohne Besuch löschen. Die Cloud-Sicherung schützt davor.</p></div>' +
      '<div class="card"><h2>Hinweise</h2><p class="muted2">Fundament ist eine private Lernhilfe. Bitte keine Kunden-, Personal- oder internen Unternehmensdaten eintragen – die Daten liegen bei Cloudflare (Anbieter mit Sitz in den USA). Alle Inhalte sind eigene Zusammenfassungen aus Gesetzen und öffentlichen Quellen, ohne Gewähr; maßgeblich sind Gesetzestext, Bedingungen und interne Vorgaben.</p><p class="note">Version ' + VERSION + ' · Zahlenstand ' + esc(Z.stand) + ' · ' + CARDS.length + ' Karten · ' + LES.length + ' Lektionen</p></div>';
    view.innerHTML = html;
    renderSaveStatus();
    view.querySelector('#mSave').onclick = function () { doSave(); };
    view.querySelector('#mExp').onclick = function () {
      flushAll();
      var blob = new Blob([S.exportJSON()], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'Fundament-Sicherung-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove();
      toast('Sicherung erstellt');
    };
    var file = view.querySelector('#mFile');
    view.querySelector('#mImp').onclick = function () { file.click(); };
    file.onchange = function () {
      var f = file.files[0]; if (!f) return;
      var r = new FileReader(); r.onload = function () {
        try { if (!confirm('Aktuellen Stand durch die Sicherung ersetzen? (Rückgängig ist möglich.)')) return; S.importJSON(r.result); toast('Sicherung importiert'); }
        catch (e) { toast(e.message, 3500); }
      }; r.readAsText(f);
    };
    var u = view.querySelector('#mUndo'); if (u) u.onclick = function () { if (confirm('Den Stand vor der letzten Wiederherstellung zurückholen?')) { S.restore(S.previous(), 'undo'); toast('Wiederhergestellt'); } };
    var nm = view.querySelector('#sName'), gl = view.querySelector('#sGoal');
    nm.addEventListener('input', function () { var v = nm.value.trim(); deferEdit('name', function (s) { s.settings.name = v; }); });
    gl.addEventListener('change', function () { var v = Math.max(5, Math.min(240, Math.round(+gl.value.replace(',', '.')) || 30)); gl.value = v; S.change(function (s) { s.settings.goalMin = v; }); toast('Tagesziel: ' + v + ' Minuten'); });
    S.listSnapshots().then(function (list) {
      var el = view.querySelector('#snaps'); if (!el) return;
      if (!list.length) { el.innerHTML = '<p class="muted">Noch keine Wiederherstellungspunkte.</p>'; return; }
      el.innerHTML = list.map(function (x, i) { var r = x.rec || {}; return '<div class="item"><span class="grow"><span class="t">' + dateDE(x.day, true) + x.day.slice(0, 4) + '</span><br><span class="s">Tagesbeginn ' + (r.first ? hhmm(r.first.updatedAt || 0) : '–') + ' · Tagesende ' + (r.last ? hhmm(r.last.updatedAt || 0) : '–') + '</span></span><button class="btn sm" data-sn="' + i + '" data-w="first">Anfang</button><button class="btn sm" data-sn="' + i + '" data-w="last">Ende</button></div>'; }).join('');
      el.querySelectorAll('[data-sn]').forEach(function (b) { b.onclick = function () { var rec = list[+b.getAttribute('data-sn')].rec[b.getAttribute('data-w')]; if (rec && confirm('Diesen Stand wiederherstellen? Der aktuelle Stand kann danach zurückgeholt werden.')) { S.restore(rec, 'snapshot'); toast('Stand wiederhergestellt'); } }; });
    });
  };

  // ---------- Start ----------
  setInterval(timer.tick, 5000);
  S.init().then(function () {
    setChip(); render();
    S.pull().then(function () { setChip(); if (document.getElementById('saveStatus')) renderSaveStatus(); });
  });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  window.__fundament = { CARDS: CARDS, LES: LES, flushAll: flushAll, sess: function () { return sess; }, timer: timer };
})();
