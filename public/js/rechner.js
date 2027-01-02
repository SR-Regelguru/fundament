/* Fundament – Rechner. Alle Rechner sind Näherungen zu Lernzwecken. */
(function () {
  'use strict';

  // ---------- Hilfen ----------
  function num(v) {
    if (v === null || v === undefined) return 0;
    var s = String(v).replace(/\s/g, '').replace(/€|%/g, '');
    if (s === '') return 0;
    if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  function eur(n, dec) {
    dec = dec === undefined ? 0 : dec;
    return (Math.round(n * Math.pow(10, dec)) / Math.pow(10, dec)).toLocaleString('de-DE', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + ' €';
  }
  function pct(n, dec) { return n.toLocaleString('de-DE', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec === undefined ? 2 : dec }) + ' %'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  // Einkommensteuer Grundtarif § 32a EStG, Veranlagungszeitraum 2026
  function est(zvE) {
    var x = Math.floor(Math.max(0, zvE)), t;
    if (x <= 12348) t = 0;
    else if (x <= 17799) { var y = (x - 12348) / 10000; t = (914.51 * y + 1400) * y; }
    else if (x <= 69878) { var z = (x - 17799) / 10000; t = (173.10 * z + 2397) * z + 1034.87; }
    else if (x <= 277825) t = 0.42 * x - 11135.63;
    else t = 0.45 * x - 19470.38;
    return Math.floor(t);
  }
  function estSplit(zvE) { return 2 * est(zvE / 2); }

  function besteuerungsanteil(jahr) {
    if (jahr <= 2005) return 50;
    if (jahr <= 2020) return 50 + 2 * (jahr - 2005);
    if (jahr === 2021) return 81;
    if (jahr === 2022) return 82;
    if (jahr >= 2058) return 100;
    return 82.5 + 0.5 * (jahr - 2023);
  }

  var K = { // Rechengrößen (Stand 02.01.2027)
    rentenwert: 42.52, kvAllg: 14.6, zusatz: 2.9, pv: 3.6, pvKinderlos: 4.5,
    witweFb: 1122.53, witweFbKind: 238.11, durchschnitt2027: 53452,
    basis2026: 30826, basis2027: 32308, bbgRv2027: 106200, bbgKv2027: 76500, rv: 18.6
  };

  // ---------- Formular-Bausteine ----------
  function field(id, label, val, hint) {
    return '<label class="f" for="r_' + id + '">' + label + '</label><input type="text" inputmode="decimal" id="r_' + id + '" value="' + esc(val) + '">' + (hint ? '<div class="note">' + hint + '</div>' : '');
  }
  function select(id, label, opts, val) {
    return '<label class="f" for="r_' + id + '">' + label + '</label><select id="r_' + id + '">' + opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select>';
  }
  function check(id, label, on) {
    return '<label class="chk"><input type="checkbox" id="r_' + id + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>';
  }
  function kv(k, v) { return '<div class="kv"><span>' + k + '</span><b>' + v + '</b></div>'; }

  // Eingaben merken (nur im Speicher der Sitzung)
  var memo = {};
  function get(el, id) { var e = el.querySelector('#r_' + id); if (!e) return 0; if (e.type === 'checkbox') return e.checked; if (e.tagName === 'SELECT') return e.value; return num(e.value); }
  function remember(el, rid) {
    var m = memo[rid] = memo[rid] || {};
    el.querySelectorAll('[id^=r_]').forEach(function (e) { m[e.id] = e.type === 'checkbox' ? e.checked : e.value; });
  }
  function restore(el, rid) {
    var m = memo[rid]; if (!m) return;
    Object.keys(m).forEach(function (k) { var e = el.querySelector('#' + k); if (!e) return; if (e.type === 'checkbox') e.checked = m[k]; else e.value = m[k]; });
  }

  // ---------- Rechner ----------
  var R = {};

  R.rente = {
    titel: 'Nettorente und Rentenlücke', sub: 'Brutto → netto nach KV, PV und Steuer',
    form: function () {
      return field('brutto', 'Bruttorente laut Renteninformation (€/Monat)', '1.800') +
        select('kv', 'Krankenversicherung im Alter', [['kvdr', 'Gesetzlich (KVdR)'], ['pkv', 'Privat (PKV)']], 'kvdr') +
        field('zusatz', 'Zusatzbeitrag der Krankenkasse (%)', '2,9', 'Ø 2027: 2,9 %') +
        field('pkvb', 'Nur bei PKV: Monatsbeitrag KV + PV (€)', '650') +
        select('kinder', 'Kinder', [['ja', 'Ja (PV 3,6 %)'], ['nein', 'Kinderlos (PV 4,5 %)']], 'ja') +
        field('jahr', 'Jahr des Rentenbeginns', '2027') +
        select('veranl', 'Steuer', [['einzel', 'Einzelveranlagung'], ['split', 'Zusammenveranlagung, Partner ohne Einkünfte']], 'einzel') +
        field('weitere', 'Weitere zu versteuernde Einkünfte im Jahr (z. B. Betriebsrente)', '0') +
        field('wunsch', 'Gewünschtes Nettoeinkommen im Alter (€/Monat)', '2.500') +
        field('bis', 'Lücke decken bis Alter … ab Rentenbeginn mit 67', '90');
    },
    calc: function (el) {
      var b = get(el, 'brutto'), kvArt = get(el, 'kv'), jahr = Math.round(get(el, 'jahr')) || 2027;
      var pvSatz = get(el, 'kinder') === 'ja' ? K.pv : K.pvKinderlos;
      var kvB = 0, pv = 0, pkvNetto = 0, zuschuss = 0;
      if (kvArt === 'kvdr') { kvB = b * (K.kvAllg + get(el, 'zusatz')) / 2 / 100; pv = b * pvSatz / 100; }
      else { var pkv = get(el, 'pkvb'); zuschuss = Math.min(b * (K.kvAllg / 2 + get(el, 'zusatz') / 2) / 100, pkv / 2); pkvNetto = pkv - zuschuss; }
      var anteil = besteuerungsanteil(jahr);
      var split = get(el, 'veranl') === 'split';
      var vorsorge = kvArt === 'kvdr' ? (kvB + pv) * 12 : pkvNetto * 12;
      var zvE = b * 12 * anteil / 100 - 102 - (split ? 72 : 36) - vorsorge + get(el, 'weitere');
      var st = split ? estSplit(zvE) : est(zvE);
      var stMonat = st / 12;
      var netto = b - kvB - pv - pkvNetto - stMonat;
      var wunsch = get(el, 'wunsch'), luecke = Math.max(0, wunsch - netto), jahre = Math.max(0, get(el, 'bis') - 67);
      return '<div class="eyebrow">Ergebnis</div><div class="res">' + eur(netto) + ' netto</div>' +
        kv('Bruttorente', eur(b)) +
        (kvArt === 'kvdr' ? kv('Krankenversicherung (halber Beitrag)', '− ' + eur(kvB, 2)) + kv('Pflegeversicherung (voller Beitrag ' + pct(pvSatz, 1) + ')', '− ' + eur(pv, 2))
          : kv('PKV-Beitrag', '− ' + eur(get(el, 'pkvb'), 2)) + kv('Zuschuss der Rentenversicherung', '+ ' + eur(zuschuss, 2))) +
        kv('Besteuerungsanteil ' + jahr, pct(anteil, 1)) +
        kv('Zu versteuerndes Einkommen (Jahr)', eur(Math.max(0, zvE))) +
        kv('Einkommensteuer (Monat)', '− ' + eur(stMonat, 2)) +
        '<hr>' + kv('Wunsch netto', eur(wunsch)) +
        kv('<b>Monatliche Lücke</b>', '<span class="' + (luecke > 0 ? 'bad-t' : 'ok-t') + '">' + eur(luecke) + '</span>') +
        (luecke > 0 ? kv('Kapitalbedarf bis ' + get(el, 'bis') + ' (ohne Zins, ohne Inflation)', eur(luecke * 12 * jahre)) : '') +
        '<div class="note">Steuer nach § 32a EStG (Tarif 2026, gilt Anfang 2027 vorerst weiter) ohne Soli und Kirchensteuer; Werbungskosten- und Sonderausgabenpauschale berücksichtigt. Der steuerfreie Rentenanteil wird hier vereinfacht auf die volle Rente angewandt. KVdR: halber allgemeiner Beitrag plus halber Zusatzbeitrag, Pflege voll. Bei freiwilliger GKV sind auch andere Einkünfte beitragspflichtig.</div>';
    }
  };

  R.beamte = {
    titel: 'Ruhegehalt Beamte Bayern', sub: 'Ruhegehaltssatz, Abschlag, PKV',
    form: function () {
      return field('bez', 'Ruhegehaltfähige Dienstbezüge (€/Monat brutto)', '4.500') +
        field('jahre', 'Ruhegehaltfähige Dienstjahre (in Vollzeit gerechnet)', '35', 'Teilzeit anteilig, z. B. 10 Jahre 50 % = 5 Jahre') +
        select('alter', 'Ruhestand mit', [['67', '67 (Regelaltersgrenze)'], ['66', '66 auf Antrag'], ['65', '65 auf Antrag'], ['64', '64 auf Antrag']], '67') +
        check('j45', 'Mindestens 45 Dienstjahre (dann ab 64 ohne Abschlag)', false) +
        field('pkv', 'PKV-Beitrag im Ruhestand (€/Monat, Restkosten bei 70 % Beihilfe)', '350');
    },
    calc: function (el) {
      var bez = get(el, 'bez'), jahre = get(el, 'jahre'), alter = Number(get(el, 'alter')), pkv = get(el, 'pkv');
      if (jahre < 5) return '<div class="res bad-t">Keine Versorgung</div><p>Unter 5 Dienstjahren ist die Wartezeit nicht erfüllt (Ausnahme: Dienstunfall). Bei Entlassung erfolgt die Nachversicherung in der gesetzlichen Rentenversicherung.</p>';
      var satz = Math.min(71.75, jahre * 1.79375);
      var abschlag = 0;
      if (alter < 67 && !(get(el, 'j45') && alter >= 64)) abschlag = Math.min(10.8, (67 - alter) * 3.6);
      var mindest = satz < 35;
      var rg = mindest ? bez * 0.35 : bez * satz / 100 * (1 - abschlag / 100);
      return '<div class="eyebrow">Ergebnis</div><div class="res">' + eur(rg) + ' brutto</div>' +
        kv('Ruhegehaltssatz', mindest ? pct(satz, 2) + ' → Mindestversorgung 35 %' : pct(satz, 2)) +
        kv('Versorgungsabschlag', abschlag ? '− ' + pct(abschlag, 1) + ' (dauerhaft)' : 'keiner') +
        kv('PKV-Beitrag', '− ' + eur(pkv)) +
        kv('Nach PKV, vor Steuer', eur(rg - pkv)) +
        kv('Abstand zu den aktiven Bezügen', '<span class="bad-t">' + eur(bez - rg) + '</span>') +
        '<div class="note">1,79375 % je Dienstjahr, höchstens 71,75 %. Abschlag 3,6 % je Jahr vor 67, höchstens 10,8 %. Mindestversorgung hier vereinfacht ohne Abschlag und ohne amtsunabhängige Mindestversorgung. Sonderregeln für Schwerbehinderte, Dienstunfähigkeit und Ruhensregelungen sind nicht abgebildet. Die Pension ist voll steuerpflichtig (abzüglich Versorgungsfreibetrag).</div>';
    }
  };

  R.avd = {
    titel: 'Altersvorsorgedepot: Förderung', sub: 'Grund-, Kinderzulage, Bonus, Förderquote',
    form: function () {
      return field('mon', 'Eigenbeitrag (€/Monat)', '50') +
        field('kinder', 'Kinder mit Kindergeldanspruch', '1') +
        check('jung', 'Unter 25 Jahre (einmaliger Bonus 200 €)', false) +
        field('grenz', 'Grenzsteuersatz für die Günstigerprüfung (%)', '30', 'Grob: 14–24 % bei kleinem, 30–42 % bei höherem Einkommen');
    },
    calc: function (el) {
      var b = get(el, 'mon') * 12, kinder = Math.max(0, Math.round(get(el, 'kinder')));
      if (b < 120) return '<div class="res bad-t">Keine Zulage</div><p>Der Mindesteigenbeitrag beträgt 120 € im Jahr (10 € im Monat).</p>';
      var g = 0.5 * Math.min(b, 360) + 0.25 * Math.max(0, Math.min(b, 1800) - 360);
      var kz = kinder * Math.min(b, 300);
      var bonus = get(el, 'jung') ? 200 : 0;
      var zul = g + kz;
      var abzug = Math.min(b, 1800) + zul;
      var stv = abzug * get(el, 'grenz') / 100;
      var extra = Math.max(0, stv - zul);
      var quote = (zul + bonus + extra) / b * 100;
      return '<div class="eyebrow">Ergebnis pro Jahr</div><div class="res">' + eur(zul + bonus + extra) + ' Förderung</div>' +
        kv('Eigenbeitrag (Jahr)', eur(b)) +
        kv('Grundzulage', eur(g)) +
        kv('Kinderzulage (' + kinder + ' × bis 300 €)', eur(kz)) +
        (bonus ? kv('Berufseinsteigerbonus (einmalig)', eur(bonus)) : '') +
        kv('Zusätzlicher Steuervorteil (Günstigerprüfung)', eur(extra)) +
        kv('Förderquote auf den Eigenbeitrag', pct(quote, 0)) +
        (b > 6840 ? '<p class="bad-t">Höchsteinzahlung je Vertrag: 6.840 € im Jahr.</p>' : '') +
        (b > 1800 ? '<p class="muted2">Gefördert werden Eigenbeiträge bis 1.800 € im Jahr; darüber ungefördert bis 6.840 €.</p>' : '') +
        '<div class="note">Grundzulage 50 % auf die ersten 360 €, 25 % bis 1.800 €. Kinderzulage 1 € je Euro Eigenbeitrag, höchstens 300 € je Kind. Steuervorteil vereinfacht: (Beitrag bis 1.800 € + Zulagen) × Grenzsteuersatz, abzüglich Zulagen. Leistungen sind im Alter voll steuerpflichtig.</div>';
    }
  };

  R.basis = {
    titel: 'Basisrente: Steuerspielraum', sub: 'Höchstbetrag, Kürzung, Steuerersparnis',
    form: function () {
      return select('jahr', 'Jahr', [['2027', '2027 (Höchstbetrag 32.308 €)'], ['2026', '2026 (30.826 €, für die Steuererklärung 2026)']], '2027') +
        select('status', 'Status', [['an', 'Angestellt (rentenversicherungspflichtig)'], ['beamt', 'Beamtin/Beamter'], ['selbst', 'Selbstständig ohne Pflichtversicherung']], 'an') +
        check('verh', 'Verheiratet, Zusammenveranlagung (doppelter Höchstbetrag, hier nur ein Einkommen)', false) +
        field('brutto', 'Bruttojahreseinkommen (€)', '70.000') +
        field('grenz', 'Grenzsteuersatz (%)', '38');
    },
    calc: function (el) {
      var jahr = get(el, 'jahr'), st = get(el, 'status'), brutto = get(el, 'brutto');
      var hb = (jahr === '2026' ? K.basis2026 : K.basis2027) * (get(el, 'verh') ? 2 : 1);
      var bbg = jahr === '2026' ? 101400 : K.bbgRv2027;
      var kuerz = st === 'selbst' ? 0 : Math.min(brutto, bbg) * K.rv / 100;
      var raum = Math.max(0, hb - kuerz);
      var ersp = raum * get(el, 'grenz') / 100;
      return '<div class="eyebrow">Ergebnis</div><div class="res">' + eur(raum) + ' Spielraum</div>' +
        kv('Höchstbetrag', eur(hb)) +
        kv(st === 'an' ? 'minus Rentenbeiträge (AN + AG, 18,6 %)' : st === 'beamt' ? 'minus fiktiver Rentenbeitrag (18,6 %)' : 'Kürzung', '− ' + eur(kuerz)) +
        kv('Steuerersparnis bei vollem Spielraum', eur(ersp)) +
        kv('Nettoaufwand je 1.000 € Beitrag', eur(1000 * (1 - get(el, 'grenz') / 100))) +
        '<div class="note">Seit 2023 sind Beiträge innerhalb des Höchstbetrags zu 100 % abziehbar. Der Höchstbetrag 2027 ergibt sich aus 24,7 % der BBG Knappschaft (130.800 €). Die Rente ist im Alter nach dem Besteuerungsanteil steuerpflichtig.</div>';
    }
  };

  // Regelaltersgrenze in Monaten
  function rag(j) {
    if (j <= 1946) return 65 * 12;
    if (j <= 1958) return 65 * 12 + (j - 1946);
    if (j <= 1963) return 66 * 12 + 2 * (j - 1958);
    return 67 * 12;
  }
  function rag45(j) {
    if (j <= 1952) return 63 * 12;
    if (j <= 1963) return 63 * 12 + 2 * (j - 1952);
    return 65 * 12;
  }
  function beginn(j, m, alterMon) {
    // Rente beginnt am Ersten des Monats nach Erreichen des Alters
    var tot = (j * 12 + (m - 1)) + alterMon + 1;
    var y = Math.floor(tot / 12), mo = tot % 12 + 1;
    return '01.' + String(mo).padStart(2, '0') + '.' + y;
  }
  function jm(mon) { var y = Math.floor(mon / 12), m = mon % 12; return y + (m ? ' J. ' + m + ' M.' : ' Jahre'); }

  R.altersgrenze = {
    titel: 'Altersgrenze und Abschlag', sub: 'Gesetzliche Rente und Beamte Bayern',
    form: function () {
      return select('art', 'Versorgung', [['grv', 'Gesetzliche Rente'], ['beamt', 'Beamtenversorgung Bayern (ab Jahrgang 1964)']], 'grv') +
        '<div class="grid2"><div>' + field('jahr', 'Geburtsjahr', '1964') + '</div><div>' + field('monat', 'Geburtsmonat', '5') + '</div></div>' +
        select('jahre', 'Versicherungs- bzw. Dienstjahre', [['u35', 'unter 35'], ['35', '35 bis 44'], ['45', '45 oder mehr']], '35') +
        '<div class="grid2"><div>' + field('wj', 'Wunschbeginn: Alter (Jahre)', '64') + '</div><div>' + field('wm', '… und Monate', '0') + '</div></div>';
    },
    calc: function (el) {
      var art = get(el, 'art'), j = Math.round(get(el, 'jahr')), m = Math.min(12, Math.max(1, Math.round(get(el, 'monat')))), ja = get(el, 'jahre');
      var wunsch = Math.round(get(el, 'wj')) * 12 + Math.round(get(el, 'wm'));
      var out = '', regel, frueh, frei, satzMon = 0.3, max;
      if (art === 'beamt') {
        regel = 67 * 12; frueh = 64 * 12; frei = ja === '45' ? 64 * 12 : regel; max = 10.8;
        if (j < 1964) out += '<p class="warn-t">Für Jahrgänge vor 1964 gelten Übergangsregeln, die hier nicht abgebildet sind.</p>';
      } else {
        regel = rag(j); frueh = ja === 'u35' ? regel : 63 * 12; frei = ja === '45' ? rag45(j) : regel; max = 14.4;
      }
      var start = Math.max(wunsch, frueh);
      var vorz = start >= frei ? 0 : Math.max(0, regel - start);
      var abschlag = Math.min(max, vorz * satzMon);
      var spaet = art === 'grv' ? Math.max(0, start - regel) * 0.5 : 0;
      out = '<div class="eyebrow">Ergebnis</div><div class="res">' + (abschlag ? '− ' + pct(abschlag, 1) : spaet ? '+ ' + pct(spaet, 1) : 'ohne Abschlag') + '</div>' + out +
        kv('Regelaltersgrenze', jm(regel) + ' → ab ' + beginn(j, m, regel)) +
        (ja === '45' ? kv('Abschlagsfrei mit 45 Jahren', jm(frei) + ' → ab ' + beginn(j, m, frei)) : '') +
        kv('Frühester Beginn', ja === 'u35' && art === 'grv' ? 'erst mit Regelaltersgrenze' : jm(frueh) + ' → ab ' + beginn(j, m, frueh)) +
        kv('Gewählter Beginn', jm(start) + ' → ab ' + beginn(j, m, start)) +
        (wunsch < frueh ? '<p class="warn-t">Der Wunschbeginn liegt vor dem frühestmöglichen Beginn – gerechnet wird mit dem frühesten Zeitpunkt.</p>' : '') +
        kv('Abschlag', abschlag ? pct(abschlag, 1) + ' (' + vorz + ' Monate × 0,3 %), lebenslang' : 'keiner') +
        (spaet ? kv('Zuschlag für späteren Beginn', '+ ' + pct(spaet, 1)) : '') +
        '<div class="note">' + (art === 'grv' ? 'Langjährig Versicherte (35 Jahre) ab 63 mit 0,3 % je Monat, max. 14,4 %. Besonders langjährig Versicherte (45 Jahre) ohne Abschlag zur gestaffelten Altersgrenze. Schwerbehinderte und EM-Renten haben eigene Regeln. Rentenbeginn am Monatsersten nach Erreichen des Alters (Sonderfall Geburtstag am 1. nicht abgebildet).' : 'Bayern: Antragsruhestand ab 64, Abschlag 3,6 % je Jahr (0,3 % je Monat), max. 10,8 %. Mit 45 Dienstjahren ab 64 abschlagsfrei. Ruhestandsbeginn vereinfacht dargestellt.') + '</div>';
      return out;
    }
  };

  R.witwe = {
    titel: 'Witwen-/Witwerrente', sub: 'Mit Einkommensanrechnung',
    form: function () {
      return field('rente', 'Rente des Verstorbenen (€/Monat brutto)', '1.700') +
        select('art', 'Art', [['gross', 'Große Witwenrente (55 %)'], ['alt', 'Große Witwenrente altes Recht (60 %)'], ['klein', 'Kleine Witwenrente (25 %, max. 24 Monate)']], 'gross') +
        field('lohn', 'Eigenes Bruttoarbeitsentgelt (€/Monat)', '2.800') +
        field('eigrente', 'Eigene Bruttorente (€/Monat)', '0') +
        field('kinder', 'Kinder mit Anspruch auf Waisenrente', '0');
    },
    calc: function (el) {
      var r = get(el, 'rente'), art = get(el, 'art');
      var f = art === 'gross' ? 0.55 : art === 'alt' ? 0.6 : 0.25;
      var basis = r * f;
      var eink = get(el, 'lohn') * 0.6 + get(el, 'eigrente') * 0.86;
      var fb = K.witweFb + Math.max(0, Math.round(get(el, 'kinder'))) * K.witweFbKind;
      var anr = Math.max(0, eink - fb) * 0.4;
      var zahl = Math.max(0, basis - anr);
      return '<div class="eyebrow">Ergebnis</div><div class="res">' + eur(zahl, 2) + ' / Monat</div>' +
        kv('Witwenrente vor Anrechnung', eur(basis, 2)) +
        kv('Anrechenbares Nettoeinkommen (pauschal)', eur(eink, 2)) +
        kv('Freibetrag', eur(fb, 2)) +
        kv('Anrechnung (40 % über Freibetrag)', '− ' + eur(anr, 2)) +
        kv('In den ersten 3 Monaten (Sterbevierteljahr)', eur(r, 2) + ' ohne Anrechnung') +
        '<div class="note">Pauschale Nettowerte: Arbeitsentgelt minus 40 %, Renten minus 14 % (vereinfachte Annahme). Freibetrag 26,4 × Rentenwert (1.122,53 €) plus 5,6 × Rentenwert je Kind (238,11 €), gültig bis 30.06.2027. Altes Recht (60 %): Ehe vor 2002 geschlossen und ein Partner vor dem 02.01.1962 geboren. War der Verstorbene noch nicht in Rente, wird eine fiktive EM-Rente mit Zurechnungszeit zugrunde gelegt.</div>';
    }
  };

  R.pflege = {
    titel: 'Pflegelücke im Heim', sub: 'Eigenanteil gegen Einkommen',
    form: function () {
      return field('eigen', 'Eigenanteil im Heim (€/Monat)', '3.364', 'Bundesschnitt 1. Jahr (01.07.2026). Für ein konkretes Heim dessen Preisblatt nutzen.') +
        field('rente', 'Rente/Pension netto (€/Monat)', '1.800') +
        field('sonst', 'Sonstige Einkünfte netto (€/Monat)', '0') +
        field('tg', 'Privates Pflegetagegeld/Pflegerente (€/Monat)', '0') +
        field('dauer', 'Angenommene Dauer im Heim (Jahre)', '2,5') +
        field('verm', 'Verfügbares Vermögen (€)', '40.000');
    },
    calc: function (el) {
      var l = Math.max(0, get(el, 'eigen') - get(el, 'rente') - get(el, 'sonst') - get(el, 'tg'));
      var ges = l * 12 * get(el, 'dauer');
      var reicht = l > 0 ? get(el, 'verm') / (l * 12) : Infinity;
      return '<div class="eyebrow">Ergebnis</div><div class="res">' + eur(l) + ' Lücke / Monat</div>' +
        kv('Lücke über ' + String(get(el, 'dauer')).replace('.', ',') + ' Jahre', eur(ges)) +
        kv('Vermögen reicht für', isFinite(reicht) ? (Math.round(reicht * 10) / 10).toLocaleString('de-DE') + ' Jahre' : 'keine Lücke') +
        kv('Nötiges Pflegetagegeld (rund)', eur(Math.ceil(l / 30) , 0) + ' pro Tag') +
        '<div class="note">Vereinfachte Rechnung ohne Zuschläge der Pflegekasse in den Folgejahren (15 % → 30 % → 50 % → 75 % auf den pflegebedingten Eigenanteil) und ohne Preissteigerung. Unterkunft, Verpflegung und Investitionskosten trägt der Bewohner immer selbst. Kinder werden erst ab 100.000 € Jahreseinkommen zum Elternunterhalt herangezogen.</div>';
    }
  };

  R.bav = {
    titel: 'Entgeltumwandlung (bAV)', sub: 'Nettoaufwand und Rentenminderung',
    form: function () {
      return field('u', 'Umwandlung (€/Monat brutto)', '200') +
        field('grenz', 'Grenzsteuersatz inkl. Soli (%)', '30') +
        select('sv', 'Gehalt im Verhältnis zu den Beitragsbemessungsgrenzen', [['unter', 'Unter BBG KV (6.375 €)'], ['zwischen', 'Zwischen BBG KV und BBG RV'], ['ueber', 'Über BBG RV (8.850 €)']], 'unter') +
        select('kinder', 'Kinder', [['ja', 'Ja'], ['nein', 'Kinderlos']], 'ja') +
        field('zus', 'Arbeitgeberzuschuss (%)', '15', 'Gesetzlich 15 %, soweit der Arbeitgeber SV-Beiträge spart');
    },
    calc: function (el) {
      var u = get(el, 'u'), grenz = get(el, 'grenz') / 100, sv = get(el, 'sv');
      var steuerfrei = Math.min(u, 708), svfrei = Math.min(u, 354);
      var pvAn = get(el, 'kinder') === 'ja' ? 1.8 : 2.7;
      var rvav = 9.3 + 1.3, kvpv = 7.3 + K.zusatz / 2 + pvAn;
      var svSatz = sv === 'unter' ? rvav + kvpv : sv === 'zwischen' ? rvav : 0;
      var stErsp = steuerfrei * grenz, svErsp = svfrei * svSatz / 100;
      var netto = u - stErsp - svErsp;
      var zus = sv === 'ueber' ? 0 : svfrei * get(el, 'zus') / 100;
      var renteMinus = sv === 'ueber' ? 0 : (svfrei * 12 / K.durchschnitt2027) * K.rentenwert;
      return '<div class="eyebrow">Ergebnis</div><div class="res">' + eur(netto, 2) + ' Nettoaufwand</div>' +
        kv('Umwandlung', eur(u, 2)) +
        kv('Steuerersparnis', '− ' + eur(stErsp, 2)) +
        kv('Ersparnis Sozialversicherung (' + pct(svSatz, 2) + ')', '− ' + eur(svErsp, 2)) +
        kv('Arbeitgeberzuschuss', '+ ' + eur(zus, 2)) +
        kv('In den Vertrag fließen', eur(u + zus, 2)) +
        kv('Minderung gesetzliche Rente je Beitragsjahr', eur(renteMinus, 2) + ' / Monat') +
        '<div class="note">2027: steuerfrei bis 8 % der BBG RV (708 €/Monat), sozialabgabenfrei bis 4 % (354 €/Monat). AN-Beitragssätze vereinfacht: RV 9,3 %, AV 1,3 %, KV 7,3 % + halber Ø Zusatzbeitrag, PV 1,8 % bzw. 2,7 % kinderlos. Im Alter ist die Betriebsrente voll steuerpflichtig und in der KV beitragspflichtig (Freibetrag 206,50 €).</div>';
    }
  };

  var LIST = ['rente', 'beamte', 'avd', 'basis', 'altersgrenze', 'witwe', 'pflege', 'bav'];

  window.F_RECHNER = {
    list: LIST.map(function (id) { return { id: id, titel: R[id].titel, sub: R[id].sub }; }),
    has: function (id) { return !!R[id]; },
    render: function (id, el) {
      var r = R[id];
      el.innerHTML = '<h1>' + r.titel + '</h1><div class="card tint" id="rout"></div><div class="eyebrow">Eingaben – das Ergebnis oben rechnet sofort mit</div><div class="card"><form id="rform" onsubmit="return false">' + r.form() + '</form></div>';
      restore(el, id);
      var out = el.querySelector('#rout');
      function upd() { try { out.innerHTML = r.calc(el); } catch (e) { out.innerHTML = '<p class="bad-t">Bitte Eingaben prüfen.</p>'; } remember(el, id); }
      el.querySelector('#rform').addEventListener('input', upd);
      el.querySelector('#rform').addEventListener('change', upd);
      upd();
    },
    _test: { est: est, besteuerungsanteil: besteuerungsanteil, num: num, rag: rag, rag45: rag45, beginn: beginn, R: R, get: get }
  };
})();
