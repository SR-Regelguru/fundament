/* Fundament – Wochenbriefing
   Neueste Ausgabe zuerst. Eine Ausgabe wird in der App erst ab "ab" angezeigt.
   status: 'beschlossen' | 'entwurf' | 'vorschlag' | 'info'
   Texte sind eigene Zusammenfassungen; Quellen verlinkt. */
window.F_BRIEFING = [
{
  id: '2026-KW53', kw: 53, jahr: 2026, ab: '2026-12-28T06:00:00+01:00', zeitraum: '21.12. – 27.12.2026',
  titel: 'Jahreswechsel: Was ab 1. Januar für Vorsorge gilt',
  intro: 'Die Festtagswoche brachte keine neuen Gesetzesbeschlüsse, aber viele Hinweise, was ab 01.01.2027 greift: für pflegende Rentner, für Ruheständler beim Netto, in der bAV – und am Freitag startet das Altersvorsorgedepot.',
  meldungen: [
    { thema: 'Rente', status: 'beschlossen', titel: 'Pflegende Rentner: Keine neuen Rentenpunkte mehr nach Altersgrenze',
      text: 'Mit dem Pflegeneuordnungsgesetz endet ab 01.01.2027 die Rentenversicherungspflicht für nicht erwerbsmäßig Pflegende mit Erreichen der Regelaltersgrenze – egal ob sie Voll- oder Teilrente beziehen. Das bisher genutzte Modell, nur 99,99 % der Rente zu beziehen, damit die Pflegekasse weiter Beiträge zahlt, läuft damit aus; bereits erworbene Rentenpunkte bleiben. Nicht betroffen sind laut Berichten u. a. vorgezogene Altersrenten vor der Regelaltersgrenze, Erwerbsminderungsrenten und wer seine Rente aufschiebt.',
      beratung: 'Bei Kunden, die einen Angehörigen pflegen und schon Rente beziehen, nachfragen: Wer nur wegen der Pflegebeiträge eine Teilrente gewählt hat, sollte zeitnah mit der Rentenversicherung klären, ob ein Wechsel zur Vollrente sinnvoll ist. Keine Rentenberatung leisten – an DRV oder Rentenberater verweisen.',
      quellen: [ { t: 'Deutsche Rentenversicherung – Änderungen zum 1. Januar 2027 (PM 14.12.2026)', u: 'https://www.presseportal.de/pm/50838/6409636' }, { t: 'finanz.de – Pflegende Rentner: Keine Rentenpunkte mehr nach der Altersgrenze (26.12.)', u: 'https://www.finanz.de/news/pflegende-rentner-rentenpunkte-altersgrenze-11010/' } ] },
    { thema: 'Rente', status: 'beschlossen', titel: 'Rentner-Netto: Abzüge ab Januar, Kassenerhöhung ab März',
      text: 'Kinderlose Rentner tragen den höheren Pflegebeitrag von 4,5 % allein; die Rentenversicherung zieht ihn ab der Januar-Rente ab. Erhöht eine Krankenkasse ihren Zusatzbeitrag, behält die Rentenversicherung den höheren Anteil dagegen erst mit zwei Monaten Verzug ein, in der Regel ab März. Außerdem steigt die Zuzahlung bei einer Reha auf 15 € pro Tag, und wer neben einer Teilrente von mehr als zwei Dritteln weiterarbeitet, hat keinen Anspruch mehr auf Krankengeld.',
      beratung: 'Ruheständler wundern sich im Januar und März über ein kleineres Netto – das vorab zu erklären schafft Vertrauen. Bei Kunden, die mit Teilrente weiterarbeiten wollen, auf die neue Krankengeld-Grenze hinweisen und die Höhe der Teilrente bewusst wählen lassen.',
      quellen: [ { t: 'Deutsche Rentenversicherung – Änderungen zum 1. Januar 2027 (PM 14.12.2026)', u: 'https://www.presseportal.de/pm/50838/6409636' }, { t: 'buerger-geld.org – Nettorente 2027: weniger ab Januar und ab März (23.12.)', u: 'https://www.buerger-geld.org/news/rente/nettorente-2027-warum-ab-januar-und-ab-maerz-weniger-rente-aufs-konto-kommt/' } ] },
    { thema: 'bAV', status: 'beschlossen', titel: 'bAV: Betriebsrente schon neben Teilrente, mehr Geringverdienerförderung',
      text: 'Zum 01.01.2027 treten die letzten Teile des Zweiten Betriebsrentenstärkungsgesetzes in Kraft, das bereits im Januar 2026 verkündet wurde. Eine vorzeitige Betriebsrente kann dann schon beansprucht werden, wenn man die gesetzliche Altersrente nur als Teilrente bezieht – bisher war die Vollrente Voraussetzung; die Bedingungen der jeweiligen Zusage gelten weiter. Der Förderbetrag für Geringverdiener steigt auf bis zu 360 € im Jahr (30 % von höchstens 1.200 € Arbeitgeberbeitrag), und die Einkommensgrenze liegt künftig bei 3 % der jährlichen Beitragsbemessungsgrenze, 2027 also bei 3.186 € Monatslohn statt 2.575 €.',
      beratung: 'Die höhere Einkommensgrenze erweitert den Kreis förderfähiger Mitarbeiter deutlich – ein Thema für Arbeitnehmerkunden mit mittlerem Einkommen und deren Arbeitgeber. Wer gleitend in den Ruhestand gehen will, kann Teilrente und Betriebsrente jetzt besser kombinieren; die konkrete Versorgungsordnung prüfen.',
      quellen: [ { t: 'buzer.de – Zweites Betriebsrentenstärkungsgesetz (BGBl. 2026 I Nr. 14)', u: 'https://www.buzer.de/BRSG_II.htm' }, { t: 'cash. – Frührentner kommen einfacher an ihre Betriebsrente (27.12.)', u: 'https://www.cash-online.de/a/warum-fruehrentner-bald-einfacher-an-ihre-betriebsrente-kommen-734305/' } ] },
    { thema: 'Altersvorsorgedepot', status: 'info', titel: 'AVD startet am Freitag – Umfrage zeigt geteiltes Interesse',
      text: 'Ab 01.01.2027 können geförderte Altersvorsorgedepots abgeschlossen werden; neue Riester-Verträge sind dann nicht mehr möglich, bestehende laufen weiter. In einer Forsa-Umfrage für Union Investment (22.12., gut 1.000 Befragte) kannten 65 % das neue Depot; 44 % wollen in den nächsten zwölf Monaten abschließen, ebenso viele nicht. Von den Interessierten würden 61 % online abschließen, rund 28 % lieber bei einer Bank; am wichtigsten sind ihnen Kosten (85 %), Rendite und Sicherheit (je 75 %).',
      beratung: 'Fast die Hälfte will abschließen, aber nur ein Teil davon in der Bank – Beratung muss ihren Mehrwert zeigen: Zulagen optimal nutzen, Riester-Bestand prüfen statt vorschnell kündigen, Anlage zur Lebensphase passend wählen. Kein Zeitdruck: Für die Zulage 2027 zählen Einzahlungen bis Jahresende 2027.',
      quellen: [ { t: 'Union Investment – Anlegerbarometer (PM 22.12.2026)', u: 'https://www.presseportal.de/pm/76432/6414992' }, { t: 'Bundesregierung – Reform der privaten Altersvorsorge (FAQ)', u: 'https://www.bundesregierung.de/breg-de/service/fragen-und-anworten/reform-private-altersvorsorge-2400072' } ] },
    { thema: 'Württembergische', status: 'info', titel: 'Neue Vorstände bei W&W und Württembergischer zum Jahreswechsel',
      text: 'Die W&W-Gruppe hat Mitte Dezember mehrere Vorstandswechsel bekanntgegeben, die jetzt wirksam werden: Bei der Württembergischen Versicherung folgt im Januar 2027 Alexander-Boris Waschkowitz, bisher Generalbevollmächtigter für Privatkunden, auf Per-Johan Horgby, der zum Jahresende geht. In der W&W-Holding übernimmt Volker Löhr im Januar IT und Operations von Jens Wieland, der in den Ruhestand geht; bei der Württembergischen Leben kommt im Februar Alexander Hauser für die Kapitalanlagen hinzu.',
      beratung: 'Für Kunden ändert sich nichts. Für den eigenen Einstieg hilfreich, die neuen Zuständigkeiten zu kennen – genaue Ressortverteilung im internen Organigramm nachsehen.',
      quellen: [ { t: 'cash. – W&W besetzt Vorstandsposten neu (17.12.)', u: 'https://www.cash-online.de/a/ww-besetzt-vorstandsposten-in-holding-leben-und-sach-neu-733723/' }, { t: 'Versicherungswirtschaft heute – Bewegung in der W&W-Chefetage (11.12.)', u: 'https://versicherungswirtschaft-heute.de/unternehmen-und-management/2026-12-11/bewegung-in-ww-chefetage-wieland-und-hogby-gehen-loehr-und-waschkowitz-ruecken-auf/' } ] }
  ],
  zahlenErledigt: '02.01.2027',
  zahlen: [
    { k: 'bAV-Förderbetrag (§ 100 EStG) ab 2027', vorschlag: 'Zusatz ergänzen: „Einkommensgrenze 3 % der jährl. BBG = 3.186 €/Monat (bisher 2.575 €)“', grund: '§ 100 Abs. 3 Nr. 3 EStG in der Fassung des 2. BRSG gilt ab 01.01.2027' }
  ]
},
{
  id: '2026-KW52', kw: 52, jahr: 2026, ab: '2026-12-21T06:00:00+01:00', zeitraum: '14.12. – 20.12.2026',
  titel: 'Pflegereform durch, Steuerentlastung hängt',
  intro: 'Der Bundesrat hat am 18.12. die Pflegereform und den Haushalt samt gekürztem Rentenzuschuss passieren lassen. Die Einkommensteuerreform dagegen hängt fest – das höhere Kindergeld kommt nicht pünktlich zum 1. Januar.',
  meldungen: [
    { thema: 'Pflege', status: 'beschlossen', titel: 'Bundesrat billigt Pflegereform – Start 01.01.2027',
      text: 'Der Bundesrat hat das Pflegeneuordnungsgesetz am 18.12. gebilligt; es tritt überwiegend zum 01.01.2027 in Kraft. Kinderlose zahlen 4,5 % Pflegebeitrag, die Beitragsbemessungsgrenze in Kranken- und Pflegeversicherung steigt durch eine Sonderanhebung um 300 € auf 6.375 € im Monat, und die Verhinderungspflege wird je nach Pflegegrad auf 1.100 bis 3.000 € begrenzt. Ab 2028 zahlen bisher beitragsfrei mitversicherte Ehe- und Lebenspartner einen Zuschlag von 0,52 % – ausgenommen sind etwa Eltern kleiner Kinder, pflegende Angehörige und Personen ab Regelaltersgrenze.',
      beratung: 'Kinderlose Gutverdiener zahlen 2027 spürbar mehr – guter Einstieg ins Gespräch über das Haushaltsbudget. Paare mit einem nicht berufstätigen Partner frühzeitig auf die Kosten ab 2028 hinweisen; die Pflegelücke selbst schließt die Reform nicht.',
      quellen: [ { t: 'Bundesrat – Plenarsitzung 18.12.2026 (Übersicht)', u: 'https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/01a.html' }, { t: 'Bundesrat – TOP 50 Pflegereform', u: 'https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/50.html' } ] },
    { thema: 'Steuer', status: 'entwurf', titel: 'Einkommensteuerreform vertagt – Kindergeld bleibt vorerst 259 €',
      text: 'Der Bundestag hat das Einkommensteuerreformgesetz 2027 vor der Weihnachtspause nicht mehr verabschiedet: Die Union macht ihre Zustimmung zum höheren Spitzensteuersatz von Lockerungen im Arbeitsrecht abhängig. Damit gelten ab Januar vorerst der Tarif von 2026 (Grundfreibetrag 12.348 €) und ein Kindergeld von 259 € statt der geplanten 267 €. Ein Beschluss im Januar mit Rückwirkung zum 01.01. ist im Gespräch, aber nicht zugesagt.',
      beratung: 'Nettorechnungen für 2027 vorerst mit den Werten von 2026 machen und die Entlastung nur als „möglich, noch offen“ erwähnen. Die Januar-Abrechnung zeigt noch den alten Tarif – das vorbeugend erklären, falls Kunden fragen.',
      quellen: [ { t: 'Haufe – Bundesrat: Steueränderungen', u: 'https://www.haufe.de/finance/steuern-finanzen/bundesrat-steueraenderungen_190_706092.html' }, { t: 'Stuttgarter Nachrichten – Kindergelderhöhung verzögert sich (18.12.)', u: 'https://www.stuttgarter-nachrichten.de/wirtschaft/kindergeld-erhoehung-auf-267-verzoegert-sich-79872017.html' } ] },
    { thema: 'Rente', status: 'beschlossen', titel: 'Bund kürzt Rentenzuschuss 2027 um 3 Mrd. €',
      text: 'Mit dem Haushaltsbegleitgesetz, das der Bundesrat am 18.12. passieren ließ, sinkt der zusätzliche Bundeszuschuss zur Rentenversicherung 2027 um 3 Mrd. € – im Regierungsentwurf war nur 1 Mrd. € vorgesehen. Die Länder kritisieren das in einer Entschließung. Der Beitragssatz bleibt 2027 bei 18,6 %; für 2028 rechnet die Rentenversicherung nun mit 19,8 % statt 19,7 %.',
      beratung: 'Steigende Rentenbeiträge sind absehbar und die große Reform ist offen – ein sachliches Argument für zusätzliche Vorsorge. Bei Arbeitnehmern lohnt der Blick auf die bAV, weil Entgeltumwandlung auch Sozialabgaben spart.',
      quellen: [ { t: 'Bundesrat – TOP 1b Haushaltsbegleitgesetz 2027', u: 'https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1071/01b.html' }, { t: 'buerger-geld.org – Rentenzuschuss 2027 und Beitragsprognose', u: 'https://www.buerger-geld.org/news/rente/rentenzuschuss-2027-bundestag-beschliesst-kuerzung-um-drei-milliarden-beitragsprognose-fuer-2028-steigt-auf-198-prozent/' } ] },
    { thema: 'Altersvorsorgedepot', status: 'info', titel: 'Union Investment ergänzt Online-Depot für 0,1 %',
      text: 'Union Investment hat am 16.12. ein viertes Produkt angekündigt: UniVorsorge Lite, ein Standarddepot aus zwei passiven ETFs, das nur online und ohne Beratung abgeschlossen wird. Die Verwaltungsvergütung liegt bei 0,1 % pro Jahr (Fondskosten kommen hinzu), Start voraussichtlich im Frühjahr 2027. Die beratene Standardvariante UniVorsorge Basis kostet 0,55 %, UniVorsorge Pro und Garantie je 1,0 %; einen Ausgabeaufschlag gibt es bei keinem Produkt.',
      beratung: 'Kunden werden den Preisunterschied zwischen Lite und Basis ansprechen. Den Mehrwert der Beratung konkret machen – Begleitung über die Laufzeit, Zulagen optimal nutzen, Anlage an die Lebensphase anpassen – und Selbstentscheider nicht in eine Variante drängen.',
      quellen: [ { t: 'Union Investment – Pressemitteilung 16.12.2026', u: 'https://unternehmen.union-investment.de/presseservice/aktuelles/pressemitteilungenarchiv/alle-pressemitteilungen/2026/univorsorge_details' }, { t: 'WirtschaftsWoche – Wie Union Investment kontert', u: 'https://www.wiwo.de/finanzen/vorsorge/altersvorsorgedepot-wie-union-investment-die-konkurrenz-kontert/100278104.html' } ] },
    { thema: 'Krankenversicherung', status: 'info', titel: 'Zusatzbeiträge 2027: Mehr Kassen senken als erhöhen',
      text: 'Nach dem Stand vom 15.12. senken 14 Krankenkassen ihren Zusatzbeitrag zum 01.01.2027, darunter die Knappschaft (4,3 → 3,5 %) und die SBK (3,80 → 3,29 %). Erhöhungen gibt es bisher bei der AOK Rheinland-Pfalz/Saarland (2,47 → 2,68 %) und der TUI BKK (2,50 → 2,70 %); viele Kassen bleiben stabil, der amtliche Durchschnitt liegt unverändert bei 2,9 %. Bei einer Erhöhung können Mitglieder bis 31.01.2027 per Sonderkündigungsrecht wechseln.',
      beratung: 'Trotz stabiler Zusatzbeiträge zahlen Gutverdiener 2027 wegen der höheren Beitragsbemessungsgrenze mehr. Die Gehaltsabrechnung im Januar ist ein natürlicher Anlass, Nettoeffekte und Vorsorgespielraum gemeinsam durchzugehen.',
      quellen: [ { t: 'krankenkasseninfo.de – Zusatzbeitrag 2027 (17.12.)', u: 'https://www.krankenkasseninfo.de/ratgeber/nachrichten/zusatzbeitrag-2027-62849.html' }, { t: 'DAZ – Mehrere Kassen senken Zusatzbeitrag (15.12.)', u: 'https://www.deutsche-apotheker-zeitung.de/news/artikel/2026/12/15/mehrere-krankenkassen-senken-zusatzbeitrag' } ] },
    { thema: 'Öffentlicher Dienst', status: 'info', titel: 'Bayern: Widerspruchsfrist Besoldung 2026 endet 31.12.',
      text: 'Beamtenbund und Gewerkschaften raten bayerischen Beamten, bis 31.12.2026 beim Landesamt für Finanzen Widerspruch gegen die Besoldung 2026 einzulegen. Hintergrund sind die strengeren Maßstäbe des Bundesverfassungsgerichts zur amtsangemessenen Alimentation; Nachzahlungen gibt es in der Regel nur für Jahre, in denen der Anspruch geltend gemacht wurde. Das Finanzministerium hält die Besoldung für verfassungsgemäß und hat rund 65.000 Widersprüche für 2025 abgelehnt – der Ausgang ist offen.',
      beratung: 'Bei Beamtenkunden kurz auf die Frist hinweisen, aber keine Rechtsberatung geben – für Details an Gewerkschaft oder Personalstelle verweisen. Ein Gespräch über Besoldung ist ein guter Übergang zu Dienstunfähigkeit und Versorgungslücke.',
      quellen: [ { t: 'EinfachVerbeamtet – Besoldung Bayern, Widerspruch und Klagefrist', u: 'https://www.einfachverbeamtet.de/beamtenbesoldung-bayern-verfassungswidrig/' }, { t: 'oeffentlicher-dienst-news – Besoldung der Länder im Dezember 2026', u: 'https://oeffentlicher-dienst-news.de/besoldung-der-laender-im-dezember-2026-wo-gezahlt-verhandelt-und-gestritten-wird/' } ] }
  ],
  zahlenErledigt: '21.12.2026',
  zahlen: [
    { k: 'Pflegeversicherung (Kinderlose 4,5 % ab 2027)', vorschlag: 'Status von „geplant“ auf „beschlossen“ setzen; Hinweis „Bundesrat 18.12.2026 ausstehend“ streichen', grund: 'Bundesrat hat das Pflegeneuordnungsgesetz am 18.12.2026 gebilligt' },
    { k: 'Kindergeld / Grundfreibetrag 2027', vorschlag: 'Zusatz ergänzen: „Reform vertagt – ab 01.01.2027 vorerst weiter 259 € bzw. 12.348 €; Rückwirkung möglich, offen“', grund: 'Einkommensteuerreformgesetz 2027 vor der Weihnachtspause nicht verabschiedet' }
  ]
},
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
  zahlenErledigt: '21.12.2026',
  zahlen: [
    { k: 'Pflegeversicherung Kinderlose 4,5 %', vorschlag: 'Status von „geplant“ auf „beschlossen“, sobald der Bundesrat am 18.12. zustimmt', grund: 'Bundestag hat am 11.12. beschlossen' }
  ]
}
];
