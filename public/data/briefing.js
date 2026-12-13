/* Fundament – Wochenbriefing
   Neueste Ausgabe zuerst. Eine Ausgabe wird in der App erst ab "ab" angezeigt.
   status: 'beschlossen' | 'entwurf' | 'vorschlag' | 'info'
   Texte sind eigene Zusammenfassungen; Quellen verlinkt. */
window.F_BRIEFING = [
{
  id: '2026-KW51', kw: 51, jahr: 2026, ab: '2026-12-14T06:00:00+01:00', zeitraum: '07.12. – 13.12.2026',
  titel: 'Pflege beschlossen, Rente vertagt, AVD-Preiskampf',
  intro: 'Drei Wochen vor dem Start des Altersvorsorgedepots: Der Bundestag hat die Pflegereform verabschiedet, die große Rentenreform rutscht ins neue Jahr, und die Anbieter überbieten sich bei den Kosten.',
  meldungen: [
    { thema: 'Pflege', status: 'entwurf', titel: 'Bundestag beschließt Pflegereform – Bundesrat am 18.12.',
      text: 'Der Bundestag hat am 11.12. das Pflegeneuordnungsgesetz verabschiedet. Kinderlose zahlen ab 2027 insgesamt 4,5 % statt 4,2 %, der allgemeine Satz bleibt bei 3,6 %. Neu Eingestufte in Pflegegrad 1 erhalten ab 2027 keinen Entlastungsbetrag mehr; wer Ende 2026 schon Pflegegrad 1 hat, behält ihn bis 30.06.2028. Ab 2029 sollen die Leistungen regelmäßig an die Inflation angepasst werden.',
      beratung: 'Pflege bleibt ein Finanzthema: Die Reform stabilisiert Beiträge, schließt aber keine Versorgungslücke. Guter Aufhänger für Pflegetagegeld bei Kunden ab 50.',
      quellen: [ { t: 'BMG – Bundestag beschließt PNOG', u: 'https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundestag-beschliesst-pflegeneuordnungsgesetz' }, { t: 'AOK – PNOG 2./3. Lesung', u: 'https://www.aok.de/pp/gg/update/pnog-2-3-lesung/' } ] },
    { thema: 'Rente', status: 'vorschlag', titel: 'Rentenreform: Kabinettsbeschluss erst 2027',
      text: 'Die Koalition hat den Kabinettsbeschluss zur Rentenreform ins neue Jahr verschoben. Die Union will die Reform nur als Gesamtpaket mit der neuen Kapitalrente beschließen, deren Start für den 01.01.2028 vorgesehen ist. Der Referentenentwurf vom 27.11. sieht unter anderem höhere Abschläge bei der Frührente nach 35 Jahren und eine langsam steigende Altersgrenze vor – beschlossen ist davon nichts.',
      beratung: 'Bei Fragen zur Frührente: Bis zu einem Beschluss gilt das heutige Recht. Gesprächsanlass für Jahrgänge ab 1965, die früher aufhören wollen – Lücke durch mögliche höhere Abschläge rechnen.',
      quellen: [ { t: 'beck-aktuell – Kein Kabinettsbeschluss vor Weihnachten', u: 'https://www.beck-aktuell.de/heute-im-recht/rechtspolitik-gesetzgebung/rentenreform-kapitalrente-2026-kabinettsbeschluss-weihnachten-2026-12-08' }, { t: 'cash. – Entwurf ohne Rente mit 70', u: 'https://www.cash-online.de/a/rentenreform-warum-der-entwurf-keine-rente-mit-70-vorsieht-733160/' } ] },
    { thema: 'Altersvorsorgedepot', status: 'info', titel: 'AVD: Preiskampf vor dem Start am 01.01.',
      text: 'Anfang Dezember hatten laut einer Marktübersicht 17 von 27 angekündigten Anbietern ihre Konditionen veröffentlicht; die laufenden Kosten reichen von 0 bis etwa 0,8 % pro Jahr. Union Investment startet mit drei Varianten (UniVorsorge Basis, Pro, Garantie), die Deka für die Sparkassen ebenfalls zum Jahresbeginn. Abschließen kann man erst ab 01.01.2027; Vorregistrierungen sind keine Verträge.',
      beratung: 'Wichtiges Argument gegen Hektik: Die Förderung für das ganze Jahr 2027 gibt es auch bei Abschluss im Dezember 2027 noch. Kunden lieber gut beraten als schnell abschließen lassen.',
      quellen: [ { t: 'Stiftung Warentest – Preiskampf ums Altersvorsorgedepot', u: 'https://www.test.de/Neue-gefoerderte-Altersvorsorge-Trade-Republic-Scalable-ING-Co-6335719-0/' }, { t: 'aktiencheck – Anbieterübersicht (Stand 03.12.)', u: 'https://aktiencheck.de/artikel/beste-anbieter-altersvorsorgedepot-2027-vergleich-kosten-trade-republic-scalable' } ] },
    { thema: 'Württembergische', status: 'info', titel: 'Württembergische Leben erhöht Überschussbeteiligung 2027',
      text: 'Die Württembergische Lebensversicherung hebt die Gesamtverzinsung der Sparanteile für 2027 auf durchschnittlich 3,66 % an, die laufende Verzinsung auf 2,9 %.',
      beratung: 'Positives Signal für Bestandskunden und für Gespräche über klassische und hybride Rentenversicherungen. Vor Verwendung im Gespräch die genauen Werte je Tarif im internen Material prüfen.',
      quellen: [ { t: 'cash. – Württembergische erhöht Überschussbeteiligung', u: 'https://www.cash-online.de/a/wuerttembergische-lebensversicherung-erhoeht-ueberschussbeteiligung-fuer-2027-732204/' } ] },
    { thema: 'Steuer', status: 'entwurf', titel: 'Einkommensteuer 2027: Entlastung noch nicht durch',
      text: 'Das Einkommensteuerreformgesetz 2027 ist noch nicht abschließend beschlossen. Geplant sind ein Grundfreibetrag von 12.564 €, Kindergeld von 267 € im Monat und Kinderfreibeträge von insgesamt 10.056 € je Kind; 2028 folgen weitere Schritte.',
      beratung: 'Für Rechnungen mit 2027er-Werten weiterhin „geplant“ sagen. Das Kindergeld entscheidet auch, wer die AVD-Kinderzulage bekommt.',
      quellen: [ { t: 'Bundesregierung – Einkommensteuerreform 2027', u: 'https://www.bundesregierung.de/breg-de/service/fragen-und-antworten/einkommensteuerreform-2027-2451192' }, { t: 'Bundestag – Erste Lesung', u: 'https://www.bundestag.de/dokumente/textarchiv/2026/kw41-de-einkommensteuerreform-1217520' } ] },
    { thema: 'Öffentlicher Dienst', status: 'beschlossen', titel: 'Bayern: Bezüge und Pensionen steigen gestaffelt',
      text: 'Das bayerische Anpassungsgesetz ist beschlossen: Besoldung und Versorgung steigen um 2,82 % ab 01.10.2026, um 2,0 % ab 01.09.2027 und um 1,0 % ab 01.01.2028. Anwärter erhalten stattdessen feste Erhöhungen der Anwärtergrundbeträge.',
      beratung: 'Gehaltsplus ist ein Anlass: BU/DU-Rente per Nachversicherungsgarantie anpassen und den höheren Spielraum für Basisrente oder AVD ansprechen.',
      quellen: [ { t: 'GVBl. Bayern 2026 S. 642', u: 'https://www.verkuendung-bayern.de/gvbl/2026-642/' } ] },
    { thema: 'Erbschaftsteuer', status: 'info', titel: 'Erbschaftsteuer: Urteil aus Karlsruhe erst 2027 erwartet',
      text: 'Nach den Verhandlungen im Oktober hat das Bundesverfassungsgericht noch keinen Verkündungstermin genannt. Beobachter rechnen mit einer Entscheidung im ersten Quartal 2027. Die persönlichen Freibeträge sind davon nicht direkt betroffen; im Kern geht es um die Verschonung von Betriebsvermögen.',
      beratung: 'Für Privatkunden ändert sich vorerst nichts. Generationengespräche nicht aufschieben – Freibeträge gelten alle 10 Jahre und laufen mit der Zeit.',
      quellen: [ { t: 'EY – Eindrücke aus Karlsruhe', u: 'https://www.ey.com/de_de/technical/steuernachrichten/erbschaftsteuer-vor-dem-bundesverfassungsgericht' } ] }
  ],
  zahlen: [
    { k: 'Pflegeversicherung Kinderlose 4,5 %', vorschlag: 'Status von „geplant“ auf „beschlossen“, sobald der Bundesrat am 18.12. zustimmt', grund: 'Bundestag hat am 11.12. beschlossen' }
  ]
}
];
