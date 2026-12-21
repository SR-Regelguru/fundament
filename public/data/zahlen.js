/* Fundament – zentrales Zahlenwerk
   Jede Zahl mit Stand und Quelle. Jährliches Update: nur diese Datei anpassen.
   status: 'gilt' | 'beschlossen' | 'geplant' | 'prognose' */
window.F_ZAHLEN = {
  stand: '21.12.2026',
  gruppen: [
    {
      titel: 'Rentenversicherung',
      werte: [
        { k: 'BBG Rentenversicherung 2027', v: '8.850 €/Monat · 106.200 €/Jahr', alt: '2026: 8.450 € · 101.400 €', status: 'beschlossen', q: 'drv' },
        { k: 'BBG Knappschaft 2027', v: '10.900 €/Monat · 130.800 €/Jahr', alt: '2026: 10.400 € · 124.800 €', status: 'beschlossen', q: 'breg' },
        { k: 'Beitragssatz Rentenversicherung', v: '18,6 % (2027 unverändert)', alt: 'Prognose 2028: 19,8 %', status: 'gilt', q: 'rvb' },
        { k: 'Aktueller Rentenwert', v: '42,52 € je Entgeltpunkt (seit 01.07.2026)', alt: 'vorher 40,79 €; +4,24 %', status: 'gilt', q: 'drv' },
        { k: 'Rentenanpassung 01.07.2027', v: 'ca. +4,1 % (Prognose)', alt: 'wird im Frühjahr 2027 festgelegt', status: 'prognose', q: 'rvb' },
        { k: 'Standardrente (45 EP)', v: '1.913,40 € brutto/Monat', alt: 'seit 01.07.2026', status: 'gilt', q: 'drv' },
        { k: 'Vorläufiges Durchschnittsentgelt 2027', v: '53.452 €', alt: '2026: 51.944 €', status: 'beschlossen', q: 'svr' },
        { k: 'Haltelinie Rentenniveau', v: 'mind. 48 % bis 2031', alt: 'Rentenpaket 2025', status: 'gilt', q: 'breg' },
        { k: 'Besteuerungsanteil Rentenbeginn 2027', v: '84,5 %', alt: '2026: 84 %; +0,5 Punkte je Jahrgang bis 100 % (2058)', status: 'gilt', q: 'drv' },
        { k: 'Freibetrag Hinterbliebenenrente', v: '1.122,53 € netto/Monat (+238,11 € je Kind)', alt: 'gilt 01.07.2026–30.06.2027', status: 'gilt', q: 'drv' },
        { k: 'Hinzuverdienst volle EM-Rente 2026', v: '20.763,75 €/Jahr anrechnungsfrei', alt: 'steigt 2027 mit der Bezugsgröße', status: 'gilt', q: 'drv' },
        { k: 'Zurechnungszeit EM-Rente', v: 'Rentenbeginn 2027: bis 66 J. 4 Mon.', alt: '2026: 66 J. 3 Mon.; ab 2031: 67 J.', status: 'gilt', q: 'sgb6' },
        { k: 'Aktivrente', v: 'bis 2.000 €/Monat Arbeitslohn steuerfrei nach Regelaltersgrenze', alt: 'seit 01.01.2026; nicht für Selbstständige/Beamte', status: 'gilt', q: 'breg' },
        { k: 'Mütterrente III', v: '+0,5 EP je vor 1992 geborenem Kind (3 Jahre Erziehungszeit)', alt: 'gilt ab 2027, Auszahlung ab 2028 rückwirkend', status: 'beschlossen', q: 'breg' }
      ]
    },
    {
      titel: 'Kranken- und Pflegeversicherung',
      werte: [
        { k: 'BBG Kranken-/Pflegeversicherung 2027', v: '6.375 €/Monat · 76.500 €/Jahr', alt: '2026: 5.812,50 €; Sonderanhebung +300 €/Monat', status: 'beschlossen', q: 'drv' },
        { k: 'Versicherungspflichtgrenze (JAEG) 2027', v: '84.150 €/Jahr', alt: '2026: 77.400 €', status: 'beschlossen', q: 'drv' },
        { k: 'KV-Beitragssatz', v: '14,6 % + kassenindividueller Zusatzbeitrag', alt: 'Ø Zusatzbeitrag 2027: 2,9 % (wie 2026)', status: 'gilt', q: 'bmg' },
        { k: 'Pflegeversicherung', v: '3,6 %; Kinderlose ab 23: 4,5 % ab 2027', alt: 'Pflegeneuordnungsgesetz, vom Bundesrat am 18.12.2026 gebilligt; 2026: Kinderlose 4,2 %', status: 'beschlossen', q: 'aok' },
        { k: 'Bezugsgröße 2027', v: '4.130 €/Monat · 49.560 €/Jahr', alt: '2026: 3.955 €', status: 'beschlossen', q: 'svr' },
        { k: 'Freibetrag Betriebsrente (KV) 2027', v: '206,50 €/Monat (1/20 Bezugsgröße)', alt: 'in der PV nur Freigrenze; 2026: 197,75 €', status: 'beschlossen', q: 'svr' },
        { k: 'Pflegegeld (PG 2–5)', v: '347 / 599 / 800 / 990 €', alt: '2027 unverändert; ab 2028 je +9 €', status: 'gilt', q: 'bmg' },
        { k: 'Pflegesachleistung (PG 2–5)', v: '796 / 1.497 / 1.859 / 2.299 €', alt: '2027 unverändert', status: 'gilt', q: 'bmg' },
        { k: 'Vollstationär (PG 2–5)', v: '805 / 1.319 / 1.855 / 2.096 €', alt: 'zzgl. Leistungszuschlag 15/30/50/75 %', status: 'gilt', q: 'bmg' },
        { k: 'Eigenanteil Pflegeheim (Bund, 1. Jahr)', v: 'Ø 3.364 €/Monat', alt: 'Stand 01.07.2026 (vdek)', status: 'gilt', q: 'vdek' }
      ]
    },
    {
      titel: 'Steuer',
      werte: [
        { k: 'Grundfreibetrag 2026', v: '12.348 €', alt: 'Reform vertagt – ab 01.01.2027 vorerst weiter 12.348 €; geplant 12.564 €, Rückwirkung möglich, offen', status: 'gilt', q: 'bt' },
        { k: 'Kindergeld', v: '259 €/Monat', alt: 'Reform vertagt – ab 01.01.2027 vorerst weiter 259 €; geplant 267 €, Rückwirkung möglich, offen', status: 'gilt', q: 'bt' },
        { k: 'Höchstbetrag Basisversorgung 2026', v: '30.826 € (Paare 61.652 €)', alt: '2027 rechnerisch: 32.308 € (130.800 × 24,7 %)', status: 'gilt', q: 'dstv' },
        { k: 'Sonstige Vorsorgeaufwendungen', v: '1.900 € (Arbeitnehmer, Beamte) / 2.800 € (Selbstzahler)', alt: 'Basis-KV/PV immer voll abziehbar', status: 'gilt', q: 'estg' },
        { k: 'Sparer-Pauschbetrag', v: '1.000 € (Paare 2.000 €)', alt: '', status: 'gilt', q: 'estg' },
        { k: 'Abgeltungsteuer', v: '25 % + 5,5 % Soli (+ ggf. KiSt)', alt: 'max. 26,375 % ohne KiSt', status: 'gilt', q: 'estg' },
        { k: 'bAV steuerfrei 2027 (§ 3 Nr. 63)', v: '8 % BBG = 8.496 €/Jahr', alt: '2026: 8.112 €', status: 'beschlossen', q: 'estg' },
        { k: 'bAV sozialabgabenfrei 2027', v: '4 % BBG = 4.248 €/Jahr', alt: '2026: 4.056 €', status: 'beschlossen', q: 'estg' },
        { k: 'bAV-Förderbetrag (§ 100 EStG) ab 2027', v: '30 % von max. 1.200 € AG-Beitrag = max. 360 €', alt: 'bisher 960 € / 288 €', status: 'gilt', q: 'brsg' }
      ]
    },
    {
      titel: 'Geförderte Vorsorge ab 2027',
      werte: [
        { k: 'Altersvorsorgedepot: Grundzulage', v: '50 % auf die ersten 360 € + 25 % bis 1.800 € = max. 540 €', alt: 'Mindesteigenbeitrag 120 €/Jahr', status: 'gilt', q: 'bmf' },
        { k: 'Altersvorsorgedepot: Kinderzulage', v: '1 € je Euro, max. 300 € je Kind', alt: 'voll ab 25 €/Monat Eigenbeitrag', status: 'gilt', q: 'bmf' },
        { k: 'Berufseinsteigerbonus', v: 'einmalig 200 € unter 25', alt: '', status: 'gilt', q: 'bmf' },
        { k: 'Einzahlungsgrenze', v: '6.840 €/Jahr je Vertrag (gefördert bis 1.800 €)', alt: 'höchstens zwei geförderte Verträge', status: 'gilt', q: 'bmf' },
        { k: 'Standarddepot', v: 'Effektivkosten max. 1,0 %/Jahr', alt: 'jeder Anbieter muss es anbieten', status: 'gilt', q: 'bmf' },
        { k: 'Auszahlung', v: 'frühestens 65 (oder früher mit Altersrente), spätestens 70', alt: 'Rente oder Auszahlplan bis mind. 85; bis 30 % Einmalbetrag', status: 'gilt', q: 'bmf' },
        { k: 'Frühstart-Rente', v: '10 €/Monat vom Staat, Kinder 6–18 (ab Jahrgang 2020)', alt: 'Start 01.01.2027; max. 1.440 € je Kind', status: 'beschlossen', q: 'breg' },
        { k: 'Riester', v: 'Neuabschluss bis 31.12.2026', alt: 'Bestand läuft; Übertrag ins AVD ab 2027 förderunschädlich', status: 'gilt', q: 'bmf' }
      ]
    },
    {
      titel: 'Öffentlicher Dienst (Bayern)',
      werte: [
        { k: 'Anpassung Besoldung und Versorgung Bayern', v: '+2,82 % ab 01.10.2026 · +2,0 % ab 01.09.2027 · +1,0 % ab 01.01.2028', alt: 'Gesetz zur Anpassung der Bezüge 2026/2027/2028 vom 09.11.2026; Versorgungsbezüge steigen entsprechend', status: 'beschlossen', q: 'baybez' },
        { k: 'Ruhegehaltssatz je Dienstjahr', v: '1,79375 %', alt: 'Art. 26 BayBeamtVG', status: 'gilt', q: 'bay' },
        { k: 'Höchstruhegehaltssatz', v: '71,75 % (nach 40 Jahren)', alt: 'Mindestversorgung 35 %', status: 'gilt', q: 'bay' },
        { k: 'Versorgungsabschlag', v: '3,6 % je Jahr vorzeitig, max. 10,8 %', alt: 'dauerhaft', status: 'gilt', q: 'bay' },
        { k: 'Altersgrenze / Antragsruhestand', v: '67 / auf Antrag ab 64 (schwerbehindert ab 60)', alt: 'Art. 62, 64 BayBG', status: 'gilt', q: 'bay' },
        { k: 'Beihilfe Bayern', v: 'aktiv 50 %, ab 2 Kindern 70 %, Pension 70 %, Partner 70 %, Kinder 80 %', alt: 'Bayerische Beihilfeverordnung', status: 'gilt', q: 'bay' },
        { k: 'Zusatzversorgung (VBL/BVK)', v: 'Punktemodell: Messbetrag 4 € je Versorgungspunkt', alt: 'fiktive Beitragsleistung 4 % des Entgelts', status: 'gilt', q: 'bvk' }
      ]
    },
    {
      titel: 'Erbschaft- und Schenkungsteuer',
      werte: [
        { k: 'Freibetrag Ehegatte / Lebenspartner', v: '500.000 €', alt: 'zzgl. Versorgungsfreibetrag 256.000 €', status: 'gilt', q: 'erbstg' },
        { k: 'Freibetrag Kind', v: '400.000 €', alt: 'Versorgungsfreibetrag 52.000–10.300 € nach Alter', status: 'gilt', q: 'erbstg' },
        { k: 'Freibetrag Enkel', v: '200.000 €', alt: '400.000 €, wenn Elternteil vorverstorben', status: 'gilt', q: 'erbstg' },
        { k: 'Freibetrag Steuerklasse II und III', v: '20.000 €', alt: 'z. B. Geschwister, Lebensgefährte', status: 'gilt', q: 'erbstg' },
        { k: 'Steuersätze Klasse I', v: '7 % bis 30 %', alt: 'Klasse II 15–43 %, Klasse III 30–50 %', status: 'gilt', q: 'erbstg' },
        { k: 'Zehn-Jahres-Frist', v: 'Freibeträge alle 10 Jahre neu', alt: '§ 14 ErbStG', status: 'gilt', q: 'erbstg' }
      ]
    },
    {
      titel: 'Sonstiges',
      werte: [
        { k: 'Mindestlohn 2027', v: '14,60 €/Stunde', alt: '2026: 13,90 €', status: 'beschlossen', q: 'mlv' },
        { k: 'Minijob-Grenze 2027', v: '633 €/Monat', alt: '2026: 603 €', status: 'beschlossen', q: 'mlv' },
        { k: 'Krankengeld', v: '70 % brutto, max. 90 % netto, bis 78 Wochen', alt: 'max. Tageswert 2027 rechnerisch 148,75 € brutto', status: 'gilt', q: 'sgb5' },
        { k: 'Weiterbildungspflicht (IDD)', v: '15 Stunden pro Jahr', alt: 'für Vermittler und Beratende', status: 'gilt', q: 'gewo' }
      ]
    }
  ],
  quellen: {
    drv: { t: 'Deutsche Rentenversicherung', u: 'https://www.deutsche-rentenversicherung.de' },
    breg: { t: 'Bundesregierung', u: 'https://www.bundesregierung.de' },
    rvb: { t: 'Rentenversicherungsbericht 2026 (Bundesregierung, 18.11.2026)', u: 'https://www.bundesregierung.de' },
    svr: { t: 'Sozialversicherungsrechengrößen-Verordnung 2027', u: 'https://www.tk.de/firmenkunden/versicherung/jahreswechsel/jw-beitraege-und-rechengroessen/sv-rechengroessen-2027-2227000' },
    bmg: { t: 'Bundesgesundheitsministerium', u: 'https://www.bundesgesundheitsministerium.de' },
    aok: { t: 'AOK – Pflegereform 2027', u: 'https://www.aok.de/pk/news/pflegereform-2027/' },
    vdek: { t: 'vdek – Eigenanteile Juli 2026', u: 'https://www.vdek.com/presse/pressemitteilungen/2026/stationaere-pflege-eigenanteile-juli-2026/' },
    bt: { t: 'Deutscher Bundestag – EStReformG 2027 (Drucksache 21/8235)', u: 'https://www.bundestag.de' },
    dstv: { t: 'Höchstbetrag § 10 Abs. 3 EStG (24,7 % der BBG Knappschaft)', u: 'https://www.gesetze-im-internet.de/estg/__10.html' },
    estg: { t: 'Einkommensteuergesetz', u: 'https://www.gesetze-im-internet.de/estg/' },
    brsg: { t: 'Zweites Betriebsrentenstärkungsgesetz', u: 'https://www.bmas.de' },
    bmf: { t: 'BMF – FAQ Reform der privaten Altersvorsorge', u: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html' },
    bay: { t: 'Bayerisches Finanzministerium / gesetze-bayern.de', u: 'https://www.stmfh.bayern.de/oeffentlicher_dienst/informationen/beamtenversorgung.aspx' },
    bvk: { t: 'BVK Zusatzversorgungskasse der bayerischen Gemeinden', u: 'https://www.bvk-zusatzversorgung.de' },
    erbstg: { t: 'Erbschaftsteuer- und Schenkungsteuergesetz', u: 'https://www.gesetze-im-internet.de/erbstg_1974/' },
    mlv: { t: 'Fünfte Mindestlohnanpassungsverordnung / § 8 SGB IV', u: 'https://www.gesetze-im-internet.de/sgb_4/__8.html' },
    sgb5: { t: '§§ 47, 48 SGB V', u: 'https://www.gesetze-im-internet.de/sgb_5/' },
    sgb6: { t: '§ 253a SGB VI', u: 'https://www.gesetze-im-internet.de/sgb_6/__253a.html' },
    gewo: { t: '§ 34d Abs. 9 GewO', u: 'https://www.gesetze-im-internet.de/gewo/__34d.html' },
    baybez: { t: 'GVBl. Bayern 2026 S. 642 – Anpassung der Bezüge 2026/2027/2028', u: 'https://www.verkuendung-bayern.de/gvbl/2026-642/' }
  }
};
