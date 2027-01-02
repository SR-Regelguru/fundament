/* Fundament – zentrales Zahlenwerk
   Jede Zahl mit Stand und Quelle. Jährliches Update: nur diese Datei anpassen.
   status: 'gilt' | 'beschlossen' | 'geplant' | 'prognose' */
window.F_ZAHLEN = {
  stand: '02.01.2027',
  gruppen: [
    {
      titel: 'Rentenversicherung',
      werte: [
        { k: 'BBG Renten- und Arbeitslosenversicherung 2027', v: '8.850 €/Monat · 106.200 €/Jahr', alt: 'Vorjahr: 8.450 € · 101.400 €', status: 'gilt', q: 'drvpm' },
        { k: 'BBG Knappschaft 2027', v: '10.900 €/Monat · 130.800 €/Jahr', alt: 'Vorjahr: 10.400 € · 124.800 €', status: 'gilt', q: 'breg' },
        { k: 'Beitragssatz Rentenversicherung', v: '18,6 % (2027 unverändert)', alt: 'Prognose 2028: 19,8 %', status: 'gilt', q: 'rvb' },
        { k: 'Aktueller Rentenwert', v: '42,52 € je Entgeltpunkt (seit 01.07.2026)', alt: 'vorher 40,79 €; +4,24 %', status: 'gilt', q: 'drv' },
        { k: 'Rentenanpassung 01.07.2027', v: 'ca. +4,1 % (Prognose)', alt: 'wird im Frühjahr 2027 festgelegt', status: 'prognose', q: 'rvb' },
        { k: 'Standardrente (45 EP)', v: '1.913,40 € brutto/Monat', alt: 'seit 01.07.2026', status: 'gilt', q: 'drv' },
        { k: 'Vorläufiges Durchschnittsentgelt 2027', v: '53.452 €', alt: 'Vorjahr: 51.944 €', status: 'gilt', q: 'drvpm' },
        { k: 'Haltelinie Rentenniveau', v: 'mind. 48 % bis 2031', alt: 'Rentenpaket 2025', status: 'gilt', q: 'breg' },
        { k: 'Besteuerungsanteil Rentenbeginn 2027', v: '84,5 %', alt: 'Rentenbeginn 2026: 84 %; +0,5 Punkte je Jahrgang bis 100 % (2058)', status: 'gilt', q: 'drvpm' },
        { k: 'Freibetrag Hinterbliebenenrente', v: '1.122,53 € netto/Monat (+238,11 € je Kind)', alt: 'gilt 01.07.2026–30.06.2027', status: 'gilt', q: 'drv' },
        { k: 'Altersgrenze große Witwenrente', v: '46 J. 8 Mon. (Todesfall 2027)', alt: 'steigt bis 2029 auf 47 J.; ohne Altersgrenze bei Kindererziehung oder Erwerbsminderung', status: 'gilt', q: 'sgb6w' },
        { k: 'Hinzuverdienst EM-Rente 2027', v: 'volle EM: 21.682,50 €/Jahr · teilweise EM: mind. 43.365 €/Jahr', alt: 'berechnet aus der Bezugsgröße (§ 96a SGB VI); DRV nennt gerundet 21.700 € / 43.400 €. Vorjahr: 20.763,75 €', status: 'gilt', q: 'drvpm' },
        { k: 'Freiwillige Rentenbeiträge 2027', v: '117,74 € bis 1.646,10 €/Monat', alt: 'Beiträge für 2026 noch bis 31.03.2027 nachzahlbar', status: 'gilt', q: 'drvpm' },
        { k: 'Zurechnungszeit EM-Rente', v: 'Rentenbeginn 2027: bis 66 J. 4 Mon.', alt: 'Rentenbeginn 2026: 66 J. 3 Mon.; ab 2031: 67 J.', status: 'gilt', q: 'sgb6' },
        { k: 'Aktivrente', v: 'bis 2.000 €/Monat Arbeitslohn steuerfrei nach Regelaltersgrenze', alt: 'seit 01.01.2026; nicht für Selbstständige/Beamte', status: 'gilt', q: 'breg' },
        { k: 'Mütterrente III', v: '+0,5 EP je vor 1992 geborenem Kind (3 Jahre Erziehungszeit)', alt: 'seit 01.01.2027; Auszahlung ab 2028 rückwirkend', status: 'gilt', q: 'drvpm' }
      ]
    },
    {
      titel: 'Kranken- und Pflegeversicherung',
      werte: [
        { k: 'BBG Kranken-/Pflegeversicherung 2027', v: '6.375 €/Monat · 76.500 €/Jahr', alt: 'Vorjahr: 5.812,50 €; enthält eine Sonderanhebung von 300 €/Monat', status: 'gilt', q: 'svr' },
        { k: 'Versicherungspflichtgrenze (JAEG) 2027', v: '84.150 €/Jahr', alt: 'Bestandsgrenzen: 80.550 € für am 31.12.2026 wegen Überschreitens der Grenze privat Versicherte; 72.900 € für am 31.12.2002 privat Versicherte. Vorjahr: 77.400 €', status: 'gilt', q: 'svr' },
        { k: 'KV-Beitragssatz', v: '14,6 % + kassenindividueller Zusatzbeitrag', alt: 'Ø Zusatzbeitrag 2027: 2,9 %', status: 'gilt', q: 'bmg' },
        { k: 'Arbeitslosenversicherung', v: '2,6 % (je zur Hälfte)', alt: '2027 unverändert', status: 'gilt', q: 'spa' },
        { k: 'Pflegeversicherung', v: '3,6 %; Kinderlose ab 23: 4,5 %', alt: 'Vorjahr kinderlos: 4,2 %; ab dem 2. Kind unter 25 Jahren 0,25 Punkte Abschlag je Kind (bis zum 5.)', status: 'gilt', q: 'pnog' },
        { k: 'Zuschlag für mitversicherte Ehepartner ab 2028', v: '2,5 % (KV) + 0,52 % (Pflege)', alt: 'zahlt das Mitglied auf seine beitragspflichtigen Einnahmen; Ausnahmen u. a. bei kleineren Kindern, Pflege von Angehörigen und Partnern ab der Regelaltersgrenze', status: 'beschlossen', q: 'gkvst' },
        { k: 'Bezugsgröße 2027', v: '4.130 €/Monat · 49.560 €/Jahr', alt: 'Vorjahr: 3.955 €', status: 'gilt', q: 'drvpm' },
        { k: 'Freibetrag Betriebsrente (KV) 2027', v: '206,50 €/Monat (1/20 Bezugsgröße)', alt: 'in der PV nur Freigrenze; Vorjahr: 197,75 €', status: 'gilt', q: 'svr' },
        { k: 'Pflegegeld (PG 2–5)', v: '347 / 599 / 800 / 990 €', alt: 'ab 01.01.2028: 356 / 608 / 809 / 999 €', status: 'gilt', q: 'pnog' },
        { k: 'Pflegesachleistung (PG 2–5)', v: '796 / 1.497 / 1.859 / 2.299 €', alt: '2027 unverändert', status: 'gilt', q: 'pnog' },
        { k: 'Punktschwellen Pflegegrade (neue Anträge)', v: 'PG 1 ab 15 · PG 2 ab 30 · PG 3 ab 50 · PG 4 ab 70 · PG 5 ab 90', alt: 'bis 31.12.2026: PG 1 ab 12,5, PG 2 ab 27, PG 3 ab 47,5; bestehende Pflegegrade sind geschützt', status: 'gilt', q: 'pnog' },
        { k: 'Entlastungsbetrag', v: '131 €/Monat ab Pflegegrad 2', alt: 'Pflegegrad 1 nur noch bis 30.06.2028 und nur, wenn der Anspruch schon 2026 bestand', status: 'gilt', q: 'brat' },
        { k: 'Vollstationär (PG 2–5)', v: '805 / 1.319 / 1.855 / 2.096 €', alt: 'zzgl. Leistungszuschlag 15/30/50/75 %', status: 'gilt', q: 'bmg' },
        { k: 'Eigenanteil Pflegeheim (Bund, 1. Jahr)', v: 'Ø 3.364 €/Monat', alt: 'Stand 01.07.2026 (vdek), weiterhin der neueste Wert; Zahlen zum 01.01.2027 werden im Laufe des Januars erwartet', status: 'gilt', q: 'vdek' }
      ]
    },
    {
      titel: 'Steuer',
      werte: [
        { k: 'Grundfreibetrag', v: '12.348 €', alt: 'gilt Anfang 2027 unverändert; geplant 12.564 €, Reform vertagt, Rückwirkung offen', status: 'gilt', q: 'bt' },
        { k: 'Kindergeld', v: '259 €/Monat', alt: 'gilt Anfang 2027 unverändert; geplant 267 €, Reform vertagt, Rückwirkung offen', status: 'gilt', q: 'bt' },
        { k: 'Höchstbetrag Basisversorgung 2027', v: '32.308 € (Paare 64.616 €)', alt: '24,7 % von 130.800 €; für die Steuererklärung 2026: 30.826 €', status: 'gilt', q: 'dstv' },
        { k: 'Sonstige Vorsorgeaufwendungen', v: '1.900 € (Arbeitnehmer, Beamte) / 2.800 € (Selbstzahler)', alt: 'Basis-KV/PV immer voll abziehbar', status: 'gilt', q: 'estg' },
        { k: 'Sparer-Pauschbetrag', v: '1.000 € (Paare 2.000 €)', alt: '', status: 'gilt', q: 'estg' },
        { k: 'Abgeltungsteuer', v: '25 % + 5,5 % Soli (+ ggf. KiSt)', alt: 'max. 26,375 % ohne KiSt', status: 'gilt', q: 'estg' },
        { k: 'Versorgungsfreibetrag (Pension, Beginn 2027)', v: '12,4 %, max. 930 € + Zuschlag 279 €', alt: '§ 19 Abs. 2 EStG; Beginn 2026: 12,8 %, 960 € + 288 €; Beginn 2028: 12,0 %, 900 € + 270 €', status: 'gilt', q: 'estg19' },
        { k: 'bAV steuerfrei 2027 (§ 3 Nr. 63)', v: '8 % BBG = 8.496 €/Jahr (708 €/Monat)', alt: 'Vorjahr: 8.112 €', status: 'gilt', q: 'estg' },
        { k: 'bAV sozialabgabenfrei 2027', v: '4 % BBG = 4.248 €/Jahr (354 €/Monat)', alt: 'Vorjahr: 4.056 €', status: 'gilt', q: 'estg' },
        { k: 'bAV-Förderbetrag (§ 100 EStG)', v: '30 % von max. 1.200 € AG-Beitrag = max. 360 €', alt: 'Einkommensgrenze 3 % der jährl. BBG = 3.186 €/Monat (bisher 2.575 €); bisher max. 960 € / 288 €', status: 'gilt', q: 'p100' }
      ]
    },
    {
      titel: 'Geförderte Vorsorge seit 2027',
      werte: [
        { k: 'Altersvorsorgedepot: Grundzulage', v: '50 % auf die ersten 360 € + 25 % bis 1.800 € = max. 540 €', alt: 'Mindesteigenbeitrag 120 €/Jahr', status: 'gilt', q: 'bmf' },
        { k: 'Altersvorsorgedepot: Kinderzulage', v: '1 € je Euro, max. 300 € je Kind', alt: 'voll ab 25 €/Monat Eigenbeitrag', status: 'gilt', q: 'bmf' },
        { k: 'Berufseinsteigerbonus', v: 'einmalig 200 € unter 25', alt: '', status: 'gilt', q: 'bmf' },
        { k: 'Einzahlungsgrenze', v: '6.840 €/Jahr je Vertrag (gefördert bis 1.800 €)', alt: 'höchstens zwei geförderte Verträge', status: 'gilt', q: 'bmf' },
        { k: 'Standarddepot', v: 'Effektivkosten max. 1,0 %/Jahr', alt: 'jeder Anbieter muss es anbieten', status: 'gilt', q: 'bmf' },
        { k: 'Auszahlung', v: 'frühestens 65 (oder früher mit Altersrente), spätestens 70', alt: 'Rente oder Auszahlplan bis mind. 85; bis 30 % Einmalbetrag', status: 'gilt', q: 'bmf' },
        { k: 'Frühstart-Rente', v: '10 €/Monat vom Staat, Kinder 6–18 (ab Jahrgang 2020)', alt: 'seit 01.01.2027 für die Jahrgänge 2020 und 2021 (2020 rückwirkend ab 2026); max. 1.440 € je Kind', status: 'gilt', q: 'bmffs' },
        { k: 'Riester', v: 'seit 01.01.2027 keine Neuabschlüsse mehr', alt: 'Bestand läuft weiter; Übertrag ins AVD förderunschädlich', status: 'gilt', q: 'bmf' }
      ]
    },
    {
      titel: 'Öffentlicher Dienst (Bayern)',
      werte: [
        { k: 'Anpassung Besoldung und Versorgung Bayern', v: '+2,82 % seit 01.10.2026 · +2,0 % ab 01.09.2027 · +1,0 % ab 01.01.2028', alt: 'Gesetz zur Anpassung der Bezüge 2026/2027/2028 vom 09.11.2026; Versorgungsbezüge steigen entsprechend', status: 'beschlossen', q: 'baybez' },
        { k: 'Ruhegehaltssatz je Dienstjahr', v: '1,79375 %', alt: 'Art. 26 BayBeamtVG', status: 'gilt', q: 'bay' },
        { k: 'Höchstruhegehaltssatz', v: '71,75 % (nach 40 Jahren)', alt: 'Art. 26 Abs. 1 BayBeamtVG', status: 'gilt', q: 'bayvg' },
        { k: 'Mindestversorgung Bayern', v: '35 % der ruhegehaltfähigen Bezüge', alt: 'oder, wenn günstiger, 66,5 % der Endstufe A 3; erst ab 5 Dienstjahren (außer bei Dienstbeschädigung)', status: 'gilt', q: 'bayvg' },
        { k: 'Versorgungsabschlag', v: '3,6 % je Jahr vorzeitig, max. 10,8 %', alt: 'dauerhaft; entfällt ab 64 mit 45 Dienstjahren (40 bei Dienstunfähigkeit oder Schwerbehinderung)', status: 'gilt', q: 'bayvg' },
        { k: 'Versorgungsaufschlag Bayern', v: '3,6 % je vollem Jahr über der Altersgrenze', alt: 'Art. 26 Abs. 4 BayBeamtVG', status: 'gilt', q: 'bayvg' },
        { k: 'Altersgrenze / Antragsruhestand', v: '67 / auf Antrag ab 64 (schwerbehindert ab 60)', alt: 'Art. 62, 64 BayBG', status: 'gilt', q: 'bay' },
        { k: 'Beihilfe Bayern', v: 'aktiv 50 %, ab 2 Kindern 70 %, Pension 70 %, Partner 70 %, Kinder 80 %', alt: 'Art. 96 BayBG; in Elternzeit 70 %; keine pauschale Beihilfe', status: 'gilt', q: 'baybg' },
        { k: 'Beihilfe: Einkommensgrenze für Ehepartner', v: '22.648 € Gesamtbetrag der Einkünfte (Bayern)', alt: 'maßgeblich ist das zweite Jahr vor dem Antrag; der Bund hat zum 01.01.2027 auf 23.608 € erhöht – ein neuer Wert für Bayern war am 02.01.2027 nicht auffindbar, vor Gesprächen prüfen', status: 'gilt', q: 'lff' },
        { k: 'PKV-Beiträge in Beihilfetarifen 2027', v: 'im Schnitt +11,4 % bei betroffenen Tarifen', alt: 'vorläufige Angabe des PKV-Verbands zum 01.01.2027; übrige Tarife +15,3 %. Insgesamt sind rund 53 % der Privatversicherten betroffen', status: 'gilt', q: 'pkv' },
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
        { k: 'Mindestlohn 2027', v: '14,60 €/Stunde', alt: 'Vorjahr: 13,90 €', status: 'gilt', q: 'mlv' },
        { k: 'Minijob-Grenze 2027', v: '633 €/Monat', alt: 'Midijob: 633,01 € bis 2.000 €; Vorjahr: 603 €', status: 'gilt', q: 'mlv' },
        { k: 'Krankengeld', v: '70 % brutto, max. 90 % netto, bis 78 Wochen', alt: 'max. 148,75 € brutto am Tag; endet der Job während der Krankheit: nur noch 60 % des Nettos (mit Kind 67 %)', status: 'gilt', q: 'krg' },
        { k: 'Höchstrechnungszins für Neuverträge', v: '1,0 %', alt: '§ 2 DeckRV; seit 2025, 2027 unverändert (Empfehlung der Aktuarvereinigung)', status: 'gilt', q: 'deckrv' },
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
    drvpm: { t: 'Deutsche Rentenversicherung – Änderungen zum 1. Januar 2027', u: 'https://www.presseportal.de/pm/50838/6409636' },
    sgb6w: { t: '§ 242a SGB VI', u: 'https://www.gesetze-im-internet.de/sgb_6/__242a.html' },
    pnog: { t: 'Pflegeneuordnungsgesetz, BGBl. 2026 I Nr. 438 (Überblick cash.)', u: 'https://www.cash-online.de/a/pflegereform-2027-diese-aenderungen-bringt-das-neue-pflegegesetz-734466/' },
    brat: { t: 'Bundesrat – Pflegereform (18.12.2026)', u: 'https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/50.html' },
    gkvst: { t: 'GKV-Beitragssatzstabilisierungsgesetz (Überblick R+V) / Bundesrat', u: 'https://www.ruv.de/gesundheit/gesundheitsreform' },
    krg: { t: '§ 47 SGB V, Abs. 2a neu seit 01.01.2027', u: 'https://rente-rentenberater.de/krankenversicherung/krankengeld/779-neuregelungen-beim-krankengeld-ab-2027.html' },
    spa: { t: 'Sozialpolitik aktuell – Beitragssätze 1. Halbjahr 2027', u: 'https://www.sozialpolitik-aktuell.de/2027-1-hj.html' },
    p100: { t: 'Haufe – bAV-Förderbetrag ab 2027', u: 'https://www.haufe.de/id/beitrag/jahreswechsel-20262027-lohnsteuerliche-aenderungen-21-erhoehung-bav-foerderbetrag-HI17368678.html' },
    bmffs: { t: 'BMF – Die Frühstartrente', u: 'https://www.bundesfinanzministerium.de/neue-altersvorsorge/fruehstartrente/start.html' },
    estg19: { t: '§ 19 EStG', u: 'https://www.gesetze-im-internet.de/estg/__19.html' },
    bayvg: { t: 'Art. 26 BayBeamtVG', u: 'https://www.gesetze-bayern.de/Content/Document/BayBeamtVG-26' },
    baybg: { t: 'Art. 96 BayBG', u: 'https://www.gesetze-bayern.de/Content/Document/BayBG-96' },
    lff: { t: 'Landesamt für Finanzen – Beihilfeantrag; BVA für den Bund', u: 'https://www.bva.bund.de/DE/Services/Bundesbedienstete/Gesundheit-Vorsorge/Beihilfe/_documents/Einkommensgrenze_2025.html' },
    pkv: { t: 'PKV-Verband, Auswertung zum 01.01.2027 (Überblick)', u: 'https://kvoptimal.de/blog/beitragsanpassung/pkv-beitragserhoehung-2027/' },
    deckrv: { t: '§ 2 Deckungsrückstellungsverordnung', u: 'https://www.gesetze-im-internet.de/deckrv_2016/__2.html' },
    gewo: { t: '§ 34d Abs. 9 GewO', u: 'https://www.gesetze-im-internet.de/gewo/__34d.html' },
    baybez: { t: 'GVBl. Bayern 2026 S. 642 – Anpassung der Bezüge 2026/2027/2028', u: 'https://www.verkuendung-bayern.de/gvbl/2026-642/' }
  }
};
