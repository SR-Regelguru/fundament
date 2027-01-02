/* Fundament – Fachtexte Lektionen 11–15 */
window.F_FACH = window.F_FACH || {};

window.F_FACH[11] = {
  min: 12,
  teile: [
    { t: 'Vom Bankanlass zum Vorsorgebedarf', h: `
<p>Bankberater sprechen täglich mit Kunden – über Konto, Kredit, Anlage. Diese Kontakte haben einen Anlass, aber selten ein Vorsorgethema. Die Kunst liegt darin, aus dem Anlass den <strong>Bedarf</strong> abzuleiten. Dafür braucht es kein Produktwissen, sondern eine Struktur: Welche Lebenssituation steckt hinter dem Anlass, und welche Risiken entstehen daraus?</p>
<ul><li><strong>Baufinanzierung</strong> → langfristige Zahlungsverpflichtung → Risiko Tod und Arbeitskraftverlust</li>
<li><strong>Gehaltskonto bei Berufsstart</strong> → erstes eigenes Einkommen → Arbeitskraft ist das größte Vermögen</li>
<li><strong>Fällige Lebensversicherung oder Erbschaft</strong> → Kapital ohne Plan → Entnahme, Langlebigkeit, Nachfolge</li>
<li><strong>Geburt</strong> → neue Verantwortung → Hinterbliebenenschutz, Förderung</li></ul>` },
    { t: 'Die Reihenfolge der Absicherung', h: `
<p>Nicht alles ist gleich wichtig. Bewährt hat sich eine Rangfolge nach der Frage „Was würde den Haushalt ruinieren?“:</p>
<ol><li><strong>Existenzbedrohende Risiken:</strong> Verlust der Arbeitskraft (BU/DU), Tod des Hauptverdieners bei Verpflichtungen, Krankenversicherung.</li>
<li><strong>Altersvorsorge:</strong> Lücke zwischen Wunsch- und erwartetem Nettoeinkommen.</li>
<li><strong>Pflege und Langlebigkeit:</strong> Absicherung des eigenen Vermögens gegen Pflegekosten.</li>
<li><strong>Vermögensaufbau und Nachfolge:</strong> Wünsche, Rendite, Vererben.</li></ol>
<p>Diese Reihenfolge schützt vor einem typischen Fehler: Ein junger Kunde spart fleißig für die Rente, hat aber keine BU – und verliert bei Krankheit beides.</p>` },
    { t: 'Faustregeln für die Bedarfshöhe', h: `
<ul><li><strong>BU-Rente:</strong> etwa 70 bis 80 % des Nettoeinkommens, abzüglich realistischer gesetzlicher Leistungen. Versicherer begrenzen die Höhe im Verhältnis zum Einkommen.</li>
<li><strong>Risikolebensversicherung:</strong> mindestens die Restschuld der Baufinanzierung, bei Familien zusätzlich das Drei- bis Fünffache des Bruttojahreseinkommens als Orientierung.</li>
<li><strong>Altersvorsorge:</strong> Wunschnetto minus erwartete Nettoleistungen = monatliche Lücke; daraus das benötigte Kapital zu Rentenbeginn.</li>
<li><strong>Pflege:</strong> Differenz zwischen Heimkosten und eigenem Einkommen im Alter.</li></ul>
<div class="bsp"><b>Beispiel Kapitalbedarf:</b> Lücke 500 € im Monat ab 67 für 20 Jahre → ohne Zins 120.000 €. Mit einer lebenslangen Rente und einem Rentenfaktor von 30 € je 10.000 € bräuchte man rund 167.000 € Kapital für 500 € garantierte Monatsrente.</div>` },
    { t: 'Die Haushaltsrechnung als Brücke', h: `
<p>Bei jeder Baufinanzierung erstellt der Bankberater eine Haushaltsrechnung – Einnahmen, Ausgaben, frei verfügbares Einkommen. Genau dort wird Absicherung greifbar: Wenn eine Einnahme wegfällt, wie sieht die Rechnung dann aus? Dieser Perspektivwechsel braucht keine Verkaufsrhetorik, nur die Zahlen, die der Berater ohnehin hat.</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Zu viel auf einmal:</strong> Ein Gespräch mit fünf Themen endet oft ohne Entscheidung. Lieber ein Thema sauber abschließen.</li>
<li><strong>Produkt vor Bedarf:</strong> Wer mit einem Produktnamen startet, verliert den Kunden.</li>
<li><strong>Bestand vergessen:</strong> Vorhandene Verträge (auch bei anderen Anbietern) immer mit erfassen.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Für die BBBank sind die fünf stärksten Anlässe: Baufinanzierung, Berufsstart im öffentlichen Dienst, Riester-Bestand, Fälligkeiten oder Erbschaften und die Ruhestandsplanung. Für jeden Anlass gibt es in der Anlass-Matrix eine Einstiegsfrage, die ein Berater in einem Satz stellen kann.</p>` }
  ],
  lt: { text: 'An erster Stelle stehen {0} Risiken. Die BU-Rente sollte etwa {1} des Nettoeinkommens abdecken. Eine Risikolebensversicherung sollte mindestens die {2} decken. Die {3} der Baufinanzierung ist die beste Brücke zum Vorsorgethema. Ein häufiger Fehler ist es, mit dem {4} statt mit dem Bedarf zu beginnen.',
    g: [['existenzbedrohende', 'steuerliche', 'renditeorientierte'], ['70 bis 80 %', '30 bis 40 %', '100 %'], ['Restschuld', 'Grundschuld', 'Monatsrate'], ['Haushaltsrechnung', 'Schufa-Auskunft', 'Grundbuchauszug'], ['Produkt', 'Anlass', 'Zinssatz']] },
  fall: { t: 'Ein Termin, drei Anlässe', s: `<p>Ehepaar M. (beide 42, zwei Kinder, er Beamter, sie angestellt) kommt zur Anschlussfinanzierung (Restschuld 180.000 €). Nebenbei erwähnen sie, dass der Riester-Vertrag der Frau „irgendwie läuft“ und die Mutter des Mannes gerade ins Pflegeheim gezogen ist.</p>`,
    l: `<ul><li><b>Priorität 1 – Absicherung der Restschuld:</b> Gibt es Risikolebensversicherungen und BU/DU? Ohne Absicherung zuerst hier ansetzen.</li><li><b>Priorität 2 – Riester:</b> Termin zur Prüfung der drei Wege vereinbaren.</li><li><b>Priorität 3 – Pflege:</b> Die Erfahrung mit der Mutter ist ein natürlicher Gesprächsanlass für die eigene Pflegevorsorge – sensibel ansprechen, nicht im selben Termin abschließen.</li><li><b>Ergebnis:</b> ein klarer nächster Schritt mit Datum statt drei halbe Themen.</li></ul>` },
  quellen: [['Verbraucherzentrale – Wichtige Versicherungen', 'https://www.verbraucherzentrale.de'], ['BaFin – Versicherungen verstehen', 'https://www.bafin.de']]
};

window.F_FACH[12] = {
  min: 13,
  teile: [
    { t: 'Kosten richtig vergleichen', h: `
<p>Kosten sind der häufigste Einwand gegen Versicherungslösungen – und der am häufigsten falsch geführte Vergleich. Entscheidend ist eine Kennzahl, die alle Kosten enthält: die <strong>Effektivkosten</strong> (auch Renditeminderung). Sie zeigt, um wie viele Prozentpunkte pro Jahr die Kosten die Rendite senken. Sie steht im <strong>Basisinformationsblatt</strong>, das jeder Anbieter vor Abschluss aushändigen muss.</p>
<ul><li><strong>Abschluss- und Vertriebskosten</strong> (bei Versicherungen meist über die ersten Jahre verteilt)</li>
<li><strong>Verwaltungskosten</strong> des Vertrags</li>
<li><strong>Fondskosten</strong> (laufende Kosten der Fonds)</li>
<li><strong>Kosten für Garantien</strong> (indirekt über die Anlage)</li>
<li><strong>Depotgebühren</strong> bei Fondsdepots</li></ul>` },
    { t: 'Wie stark Kosten wirken', h: `
<div class="bsp"><b>200 € im Monat über 30 Jahre, 6 % Bruttorendite (eingezahlt: 72.000 €)</b><br>
Effektivkosten 0,3 % → rund 189.800 €<br>
Effektivkosten 0,8 % → rund 172.700 €<br>
Effektivkosten 1,5 % → rund 151.900 €<br><br>
Der Unterschied zwischen 0,3 und 1,5 % beträgt fast 38.000 € – mehr als die Hälfte der Einzahlungen.</div>
<p>Die faire Folgerung: Kosten sind ein echtes Argument. Eine Versicherungslösung muss mit ihren Zusatzleistungen überzeugen – Garantie, lebenslange Rente, Hinterbliebenenschutz, Steuervorteil in der Auszahlung –, nicht mit Kostenvergleichen, die sie verliert.</p>` },
    { t: 'Union Investment im Überblick', h: `
<p>Union Investment ist die Fondsgesellschaft der genossenschaftlichen FinanzGruppe. Für das Altersvorsorgedepot bietet sie die Produktfamilie <strong>UniVorsorge</strong> an, vertrieben über die genossenschaftlichen Banken, ohne Ausgabeaufschlag:</p>
<ul><li><strong>Basis</strong> als Standarddepot (Effektivkosten laut Union rund 0,65 %)</li>
<li><strong>Pro</strong> ohne Garantie mit aktivem Management (rund 1,50 % laut Auskunft an Vergleichsportale)</li>
<li><strong>Garantie</strong> mit 100 % Beitragsgarantie (rund 1,50 %)</li></ul>
<p>Werte sind Stand Anfang Januar 2027 und vor jedem Gespräch im aktuellen Basisinformationsblatt zu prüfen. Zum Start zahlt Union einmalig 150 € Vorsorgebonus bei Abschluss bis 30.06.2027; Voraussetzung sind mindestens 600 € aus regelmäßigen Lastschriften in den ersten zwölf Monaten (Einmalzahlungen zählen nicht) und eine Registrierung mit dem Code aus einem Anschreiben. Gutgeschrieben wird der Bonus im Oktober 2028, Zulagen gibt es darauf nicht.</p>` },
    { t: 'Die Württembergische im Überblick', h: `
<ul><li><strong>ZukunftsGarant:</strong> Garantieprodukt mit 80 %, je nach Laufzeit auch 100 %, Kombination aus Sicherungsguthaben, Wertsicherungsfonds und Fonds; Beiträge von 120 bis 6.840 € im Jahr; Ablaufmanagement und lebenslange Rente mit wählbarer Rentengarantiezeit.</li>
<li><strong>ZukunftsDepot:</strong> ohne Garantie, über 60 Fonds (nur Risikostufen 1 bis 5), bis zu zehn gleichzeitig; mindestens sechs Jahre bis zum Rentenbeginn.</li>
<li><strong>Standarddepot:</strong> online, zwei ETFs (Welt-Aktien und Geldmarkt), ab 10 € im Monat.</li>
<li>Riester-Übertragungen in die neuen Verträge ohne eigene Gebühren der Württembergischen.</li></ul>
<p><strong>Kosten:</strong> Die Website der Württembergischen nennt keine. FONDS professionell (Stand 16.12.2026) gibt für das Standarddepot höchstens 0,45 % und für das ZukunftsDepot Gesamtkosten von höchstens 3,0 % pro Jahr an. Das sind Obergrenzen, keine Effektivkosten – für einen fairen Vergleich die Produktinformationsblätter heranziehen.</p>
<p>Für 2027 hat die Württembergische Leben die Gesamtverzinsung im Sicherungsvermögen auf durchschnittlich 3,66 % angehoben.</p>` },
    { t: 'Fair positionieren', h: `
<ul><li><strong>Rollen kennen:</strong> Union Investment gehört zur genossenschaftlichen FinanzGruppe. Die Württembergische (W&amp;W) ist Kooperationspartner der BBBank, aber kein Verbundunternehmen – der Versicherer der FinanzGruppe ist die R+V. Trotzdem nicht gegeneinander ausspielen.</li>
<li><strong>Zielgruppen trennen:</strong> renditeorientiert und flexibel → Depot; sicherheitsorientiert, lebenslanges Einkommen gewünscht, Hinterbliebene absichern → Versicherungslösung.</li>
<li><strong>Kombination:</strong> Viele Kunden profitieren von beidem.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die BBBank wirbt für das Altersvorsorgedepot von Union Investment (UniVorsorge Basis und eine Garantievariante). Kläre in den ersten Tagen, ob die Württembergische dort eigene AVD-Produkte anbieten darf oder ob dein Schwerpunkt bei Absicherung, lebenslangen Renten und Generationenberatung liegt. Deine Glaubwürdigkeit bei Beratern steigt, wenn du das Fondsgeschäft der Bank respektierst.</p>` }
  ],
  lt: { text: 'Alle Kosten zusammen zeigen die {0}. Sie stehen im {1}. Bei 200 € monatlich über 30 Jahre kostet der Unterschied zwischen 0,3 % und 1,5 % fast {2}. Union Investment bietet das AVD unter dem Namen {3} an. Das Garantieprodukt der Württembergischen heißt {4}.',
    g: [['Effektivkosten', 'Fondskosten', 'Abschlusskosten'], ['Basisinformationsblatt', 'Versicherungsschein', 'Jahresbericht'], ['38.000 €', '3.800 €', '72.000 €'], ['UniVorsorge', 'UniProfiRente', 'UniGarant'], ['ZukunftsGarant', 'Genius Vorsorge', 'ZukunftsDepot']] },
  fall: { t: 'Berater fragt: Union oder Württembergische?', s: `<p>Eine Bankberaterin fragt dich: „Meine Kundin, 52, will 150 € im Monat ins Altersvorsorgedepot stecken. Sie ist sehr vorsichtig und hatte 2008 Verluste. Union oder ihr?“</p>`,
    l: `<ul><li><b>Bedarf:</b> 15 Jahre Laufzeit, hohe Sicherheitsorientierung, Verlusterfahrung.</li><li><b>Passend:</b> ein Garantieprodukt – bei 15 Jahren eher 100 % als 80 %.</li><li><b>Vergleich:</b> UniVorsorge Garantie und ZukunftsGarant anhand der Basisinformationsblätter vergleichen: Effektivkosten, Garantiemechanik, Rentenfaktor und Rentengarantiezeit in der Auszahlphase.</li><li><b>Haltung:</b> Ehrlich sagen, dass beide sinnvoll sein können; der Unterschied liegt in der Auszahlphase (lebenslange Rente mit garantierten Rechnungsgrundlagen).</li></ul>` },
  quellen: [['Union Investment – UniVorsorge', 'https://www.union-investment.de'], ['Württembergische – Altersvorsorgedepot', 'https://www.wuerttembergische.de'], ['cash. – Überschussbeteiligung 2027', 'https://www.cash-online.de/a/wuerttembergische-lebensversicherung-erhoeht-ueberschussbeteiligung-fuer-2027-732204/']]
};

window.F_FACH[13] = {
  min: 14,
  teile: [
    { t: 'Basisrente: Konstruktion', h: `
<p>Die Basisrente (früher Rürup-Rente, § 10 Abs. 1 Nr. 2b EStG) gehört zur Schicht 1 und funktioniert wie eine private gesetzliche Rente: Sie zahlt eine lebenslange Rente frühestens ab 62, ist nicht vererbbar (außer an Ehepartner und kindergeldberechtigte Kinder über eine Hinterbliebenenrente), nicht beleihbar, nicht übertragbar und nicht kapitalisierbar. Dafür ist sie in der Ansparphase stark steuerbegünstigt und vor Pfändung weitgehend geschützt.</p>` },
    { t: 'Steuerlicher Spielraum', h: `
<p>Seit 2023 sind Beiträge innerhalb des Höchstbetrags zu 100 % als Sonderausgaben abziehbar. Der Höchstbetrag (2027: 32.308 €, bei Zusammenveranlagung doppelt) wird aber gekürzt:</p>
<ul><li><strong>Angestellte:</strong> um Arbeitnehmer- und Arbeitgeberbeitrag zur gesetzlichen Rentenversicherung.</li>
<li><strong>Beamte:</strong> um einen fiktiven Rentenbeitrag (18,6 % der Bezüge), weil sie ohne eigene Beiträge eine Versorgung erhalten.</li>
<li><strong>Selbstständige ohne Pflichtversicherung:</strong> keine Kürzung.</li></ul>
<div class="bsp"><b>Spielraum 2027:</b> Angestellter mit 60.000 € → 32.308 − 11.160 = 21.148 €. Angestellter mit 90.000 € → 15.568 €. Beamter mit 70.000 € → 32.308 − 13.020 = 19.288 €. Bei 42 % Grenzsteuersatz spart jeder eingezahlte Euro 42 Cent Steuer.</div>
<p>Im Alter wird die Rente wie die gesetzliche Rente mit dem Besteuerungsanteil des Rentenbeginnjahres versteuert. Für Gutverdiener lohnt sich das, wenn der Steuersatz im Alter niedriger ist als heute.</p>` },
    { t: 'Betriebliche Altersversorgung aus Sicht der Beschäftigten', h: `
<p>Jeder Arbeitnehmer in der gesetzlichen Rentenversicherung hat einen <strong>Rechtsanspruch auf Entgeltumwandlung</strong> bis 4 % der BBG (2027: 4.248 € im Jahr). Es gibt fünf Durchführungswege: Direktversicherung, Pensionskasse, Pensionsfonds (externe Wege) sowie Direktzusage und Unterstützungskasse (interne Wege).</p>
<ul><li><strong>Steuerfrei</strong> bis 8 % der BBG (2027: 8.496 €), <strong>sozialversicherungsfrei</strong> bis 4 % (4.248 €).</li>
<li><strong>Arbeitgeberzuschuss:</strong> 15 % des umgewandelten Betrags, soweit der Arbeitgeber Sozialabgaben spart (bei externen Wegen).</li>
<li><strong>Unverfallbarkeit:</strong> Ansprüche aus Entgeltumwandlung sind sofort unverfallbar; arbeitgeberfinanzierte nach drei Jahren Zusagedauer, frühestens ab 21.</li>
<li><strong>Portabilität:</strong> Bei Jobwechsel kann der Vertrag mitgenommen werden.</li></ul>` },
    { t: 'Die Auszahlphase der bAV', h: `
<ul><li><strong>Steuer:</strong> voll steuerpflichtig (§ 22 Nr. 5 EStG bzw. § 19 EStG bei interner Zusage).</li>
<li><strong>Kranken- und Pflegeversicherung:</strong> Betriebsrenten sind Versorgungsbezüge. In der KV gilt ein Freibetrag (2027: 206,50 € im Monat), darüber der volle Beitragssatz inklusive Zusatzbeitrag. In der Pflegeversicherung gilt dagegen nur eine Freigrenze – wird sie überschritten, ist die ganze Betriebsrente beitragspflichtig.</li>
<li><strong>Rentenminderung:</strong> Die Entgeltumwandlung senkt das sozialversicherungspflichtige Entgelt und damit die gesetzliche Rente geringfügig.</li></ul>
<div class="bsp"><b>Beispiel:</b> 200 € Umwandlung, Grenzsteuersatz 30 %, Gehalt unter der BBG der KV. Steuerersparnis 60 €, SV-Ersparnis rund 42 €, Nettoaufwand also nur rund 98 €. Mit 15 % Arbeitgeberzuschuss fließen 230 € in den Vertrag.</div>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Basisrente bei knapper Liquidität:</strong> Das Geld ist bis zur Rente gebunden – nur für Kunden mit stabiler Finanzlage.</li>
<li><strong>bAV bei Gehalt über der BBG:</strong> Die SV-Ersparnis entfällt, der Vorteil liegt dann nur noch in der Steuer.</li>
<li><strong>Doppelverbeitragung:</strong> Kunden sind oft überrascht, dass sie im Alter KV-Beiträge auf die Betriebsrente zahlen.</li>
<li><strong>Beamte haben keine bAV</strong> – für sie sind Basisrente und Altersvorsorgedepot die geförderten Wege.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die BBBank betreut keine Firmenkunden, aber viele Arbeitnehmer mit bestehender bAV. Häufige Fragen: „Soll ich die Betriebsrente meines Arbeitgebers nutzen?“ und „Was passiert damit beim Jobwechsel?“ Für Gutverdiener und Beamte mit hohem Steuersatz ist die Basisrente das stärkste Steuerargument.</p>` }
  ],
  lt: { text: 'Die Basisrente zahlt frühestens ab {0}. Seit 2023 sind Beiträge zu {1} abziehbar. Bei Beamten wird der Höchstbetrag um einen fiktiven Beitrag von {2} gekürzt. Entgeltumwandlung ist bis {3} der BBG sozialversicherungsfrei. Der Arbeitgeberzuschuss beträgt {4}. In der KV gilt für Betriebsrenten ein {5}, in der Pflegeversicherung eine {6}.',
    g: [['62', '60', '67'], ['100 %', '94 %', '50 %'], ['18,6 %', '9,3 %', '24,7 %'], ['4 %', '8 %', '2 %'], ['15 %', '20 %', '10 %'], ['Freibetrag', 'Höchstbetrag', 'Pauschbetrag'], ['Freigrenze', 'Freibetrag', 'Beitragsbefreiung']] },
  fall: { t: 'Gutverdiener mit Steuerfrage', s: `<p>Herr D., 48, Studienrat (Beamter auf Lebenszeit), 78.000 € Bezüge im Jahr, verheiratet, Frau verdient 35.000 € als Angestellte. Er fragt, wie er „weniger Steuern zahlen und trotzdem vorsorgen“ kann.</p>`,
    l: `<ul><li><b>Basisrente:</b> Sein Spielraum 2027: 32.308 − 18,6 % × 78.000 = 17.800 €. Bei einem Grenzsteuersatz von etwa 35 bis 42 % (Zusammenveranlagung) bringt jeder Euro entsprechend Steuerersparnis.</li><li><b>Altersvorsorgedepot:</b> Als Beamter förderberechtigt – mit 1.800 € Eigenbeitrag 540 € Zulage plus Günstigerprüfung.</li><li><b>Abwägung:</b> Basisrente ist unflexibel und nicht vererbbar (außer Hinterbliebenenschutz für die Ehefrau). Teil des Bedarfs flexibel in Schicht 3 lassen.</li><li><b>Nicht vergessen:</b> DU-Absicherung prüfen, solange er noch versicherbar ist.</li></ul>` },
  quellen: [['§ 10 EStG – Sonderausgaben', 'https://www.gesetze-im-internet.de/estg/__10.html'], ['§ 3 Nr. 63 EStG – bAV steuerfrei', 'https://www.gesetze-im-internet.de/estg/__3.html'], ['§ 1a BetrAVG – Entgeltumwandlung', 'https://www.gesetze-im-internet.de/betravg/__1a.html'], ['§ 226 SGB V – Versorgungsbezüge', 'https://www.gesetze-im-internet.de/sgb_5/__226.html']]
};

window.F_FACH[14] = {
  min: 13,
  teile: [
    { t: 'Produkte der Schicht 3', h: `
<ul><li><strong>Klassische Rentenversicherung:</strong> garantierter Rechnungszins plus Überschüsse aus dem Sicherungsvermögen. Für Neuverträge liegt der Höchstrechnungszins seit 2025 bei 1,0 %, auch 2027.</li>
<li><strong>Fondsgebundene Rentenversicherung:</strong> Anlage in Fonds, Chancen am Kapitalmarkt, ohne oder mit Garantie.</li>
<li><strong>Hybridprodukte:</strong> Mischung aus Sicherungsvermögen, Wertsicherungsfonds und Fonds (z. B. Genius Vorsorge der Württembergischen mit wählbarem Garantieniveau).</li>
<li><strong>Sofortrente:</strong> Einmalbeitrag, Rente beginnt sofort – ideal für Kapital zum Ruhestand.</li>
<li><strong>Fondsdepot:</strong> Vermögensaufbau ohne Versicherungsmantel.</li></ul>` },
    { t: 'Besteuerung bei Verrentung', h: `
<p>Wählt der Kunde eine lebenslange Rente, wird nur der <strong>Ertragsanteil</strong> besteuert (§ 22 Nr. 1 Satz 3 a bb EStG). Er hängt vom Alter bei Rentenbeginn ab und bleibt für die gesamte Laufzeit gleich:</p>
<table class="tbl"><tbody><tr><td>Rentenbeginn mit 60</td><td>22 %</td></tr><tr><td>mit 62</td><td>21 %</td></tr><tr><td>mit 65</td><td>18 %</td></tr><tr><td>mit 67</td><td>17 %</td></tr></tbody></table>
<p>Die in der Ansparphase entstandenen Erträge werden bei Verrentung nicht gesondert besteuert. Bei 1.000 € Monatsrente ab 67 sind also nur 170 € steuerpflichtig.</p>` },
    { t: 'Besteuerung bei Kapitalauszahlung', h: `
<p>Bei Verträgen ab 2005 ist die Differenz zwischen Auszahlung und eingezahlten Beiträgen steuerpflichtig (§ 20 Abs. 1 Nr. 6 EStG). Wird der Vertrag erst nach <strong>12 Jahren Laufzeit</strong> und ab dem <strong>62. Lebensjahr</strong> (bei Verträgen ab 2012; davor 60) ausgezahlt, ist nur die Hälfte des Ertrags mit dem persönlichen Steuersatz zu versteuern. Sonst gilt die Abgeltungsteuer auf den vollen Ertrag. Bei Fondspolicen bleiben zusätzlich 15 % des Ertrags steuerfrei (Teilfreistellung).</p>
<div class="bsp"><b>Beispiel:</b> Auszahlung 100.000 €, Beiträge 70.000 €, Ertrag 30.000 €.<br>Klassische Police nach 12 Jahren und ab 62: 15.000 € mit persönlichem Steuersatz.<br>Fondspolice: 30.000 × 85 % × 50 % = 12.750 € steuerpflichtig.<br>Fondsdepot: 30.000 × 70 % (Teilfreistellung Aktienfonds) = 21.000 € mit 25 % Abgeltungsteuer, abzüglich Sparerpauschbetrag.</div>
<p>Altverträge, die vor 2005 abgeschlossen wurden und die damaligen Voraussetzungen erfüllen (u. a. mindestens 12 Jahre Laufzeit, 5 Jahre Beitragszahlung), sind steuerfrei – ein wichtiger Grund, solche Verträge nicht leichtfertig zu kündigen.</p>` },
    { t: 'Kranken- und Pflegeversicherung, Todesfall', h: `
<ul><li><strong>Pflichtversicherte Rentner (KVdR):</strong> Private Renten aus Schicht 3 sind beitragsfrei.</li>
<li><strong>Freiwillig gesetzlich Versicherte:</strong> Alle Einkünfte sind beitragspflichtig, auch private Renten.</li>
<li><strong>Todesfall:</strong> Leistungen an Hinterbliebene sind einkommensteuerfrei, können aber erbschaftsteuerpflichtig sein (Lektion 20).</li></ul>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Kündigung in den ersten Jahren</strong> ist teuer, weil die Abschlusskosten verrechnet wurden. Alternativen: Beitragsfreistellung, Beitragspause, Teilentnahme.</li>
<li><strong>Kapitalwahlrecht:</strong> Kunden sollten wissen, dass sie statt Rente auch Kapital wählen können – und welche Steuerfolgen das hat.</li>
<li><strong>Fondspolice ohne Garantie</strong> ist keine sichere Anlage – Kursrisiko offen ansprechen.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die steuerliche Stärke der Rentenversicherung liegt in der Auszahlphase. Für Bankberater ist das ein gutes Argument bei Kunden ab 50 mit Depotvermögen: Ein Teil als lebenslange Rente reduziert Steuer und Langlebigkeitsrisiko zugleich.</p>` }
  ],
  lt: { text: 'Bei einer lebenslangen Rente ab 67 sind {0} steuerpflichtig. Der Ertragsanteil bleibt über die gesamte Laufzeit {1}. Bei Kapitalauszahlung nach {2} Jahren und ab 62 wird nur die {3} des Ertrags versteuert. Bei Fondspolicen bleiben zusätzlich {4} steuerfrei. In der KVdR sind private Renten {5}.',
    g: [['17 %', '18 %', '22 %'], ['gleich', 'steigend', 'fallend'], ['12', '10', '5'], ['Hälfte', 'ein Viertel', 'Gesamtheit'], ['15 %', '30 %', '50 %'], ['beitragsfrei', 'voll beitragspflichtig', 'halb beitragspflichtig']] },
  fall: { t: 'Fällige Police mit 63', s: `<p>Frau H., 63, hat eine private Rentenversicherung (Abschluss 2008), die jetzt fällig wird: 85.000 € Kapital oder 290 € lebenslange Monatsrente. Eingezahlt hat sie 62.000 €. Sie ist in der KVdR versichert.</p>`,
    l: `<ul><li><b>Kapital:</b> Ertrag 23.000 €; Vertrag über 12 Jahre und Auszahlung nach 60 (Vertrag vor 2012) → 11.500 € mit persönlichem Steuersatz.</li><li><b>Rente:</b> Ertragsanteil mit 63: 20 % → von 3.480 € Jahresrente sind 696 € steuerpflichtig. Keine KV-Beiträge (KVdR).</li><li><b>Abwägung:</b> Die Rente ist steuerlich günstig und lebenslang, aber nicht flexibel. Mit 290 € braucht sie rund 24 Jahre, um die 85.000 € herauszubekommen (ohne Zinsen) – also bis etwa 87.</li><li><b>Kombination prüfen:</b> Teilkapital für Rücklagen, Rest verrenten – je nach Vertrag möglich.</li></ul>` },
  quellen: [['§ 20 EStG – Kapitalvermögen', 'https://www.gesetze-im-internet.de/estg/__20.html'], ['§ 22 EStG – Ertragsanteil', 'https://www.gesetze-im-internet.de/estg/__22.html'], ['§ 20 InvStG – Teilfreistellung', 'https://www.gesetze-im-internet.de/invstg_2018/__20.html']]
};

window.F_FACH[15] = {
  min: 13,
  teile: [
    { t: 'Zwei Werkzeuge, zwei Zwecke', h: `
<p>Die Frage „Depot oder Rentenversicherung?“ ist falsch gestellt. Ein Depot ist ein Werkzeug für <strong>Vermögensaufbau</strong>, eine Rentenversicherung eines für <strong>Einkommenssicherung</strong>. Beide können Kapital ansparen – aber nur die Versicherung kann ein Risiko übernehmen, das der Kunde allein nicht tragen kann: länger zu leben als das Geld reicht.</p>` },
    { t: 'Langlebigkeit in Zahlen', h: `
<p>Nach der amtlichen Sterbetafel haben 65-jährige Männer heute im Durchschnitt noch rund 18, Frauen rund 21 Jahre vor sich. Das ist ein Durchschnitt: Ein erheblicher Teil wird 90 und älter. Wer seine Entnahme auf den Durchschnitt plant, hat eine große Wahrscheinlichkeit, dass das Geld vorher endet.</p>
<p>Der Versicherer bildet ein <strong>Kollektiv</strong>: Die Beiträge derer, die früher sterben, finanzieren die Renten derer, die länger leben. Dieser Ausgleich ist der Kern der Rentenversicherung und mit keinem Depot zu ersetzen.</p>` },
    { t: 'Der Rentenfaktor', h: `
<p>Der <strong>Rentenfaktor</strong> gibt an, wie viel Monatsrente der Versicherer je 10.000 € Kapital bei Rentenbeginn zahlt. Ein garantierter Rentenfaktor legt das schon bei Abschluss fest – auch wenn die Lebenserwartung bis dahin steigt oder die Zinsen fallen. Oft wird zusätzlich ein höherer, nicht garantierter Faktor genannt.</p>
<div class="bsp"><b>Beispiel:</b> Kapital 150.000 €, garantierter Rentenfaktor 30 → mindestens 450 € Monatsrente lebenslang. Nach gut 27 Jahren ist das Kapital ohne Zinsen ausgezahlt; jede weitere Rente ist „Gewinn“ aus dem Kollektiv.</div>
<p>Bei der <strong>Rentengarantiezeit</strong> (z. B. 10 oder 20 Jahre) wird die Rente bei Tod in dieser Zeit an Hinterbliebene weitergezahlt. Sie senkt die Rente etwas, nimmt aber die Angst „Wenn ich früh sterbe, ist alles weg“.</p>` },
    { t: 'Der faire Vergleich', h: `
<table class="tbl"><thead><tr><th></th><th>Depot</th><th>Rentenversicherung</th></tr></thead><tbody>
<tr><td>Kosten</td><td>niedrig</td><td>höher</td></tr>
<tr><td>Verfügbarkeit</td><td>jederzeit</td><td>eingeschränkt</td></tr>
<tr><td>Lebenslange Zahlung</td><td>nein</td><td>ja, garantiert</td></tr>
<tr><td>Steuer Ansparphase</td><td>laufend (Vorabpauschale, Erträge)</td><td>keine</td></tr>
<tr><td>Steuer Auszahlung</td><td>Abgeltungsteuer auf Gewinne</td><td>Ertragsanteil bzw. Halbeinkünfte</td></tr>
<tr><td>Garantien</td><td>keine</td><td>wählbar</td></tr>
<tr><td>Vererbbarkeit</td><td>voll</td><td>über Garantiezeit oder Todesfallleistung</td></tr></tbody></table>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Schönrechnen vermeiden:</strong> Wer der Versicherung eine höhere Rendite unterstellt als dem Depot, verliert Glaubwürdigkeit.</li>
<li><strong>Psychologie der Entnahme:</strong> Viele Menschen entnehmen aus einem Depot aus Sorge zu wenig – und leben sparsamer als nötig. Eine garantierte Rente gibt Sicherheit zum Ausgeben.</li>
<li><strong>Inflation:</strong> Eine feste Rente verliert Kaufkraft; Überschussbeteiligung oder dynamische Rentenformen mildern das.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die überzeugendste Lösung für Bankberater ist die Kombination: Grundbedarf über gesetzliche Rente oder Pension plus eine lebenslange Privatrente abdecken, alles darüber flexibel im Depot. So verliert der Berater kein Fondsgeschäft, und der Kunde ist gegen beide Risiken – Kursverlust und Langlebigkeit – geschützt.</p>` }
  ],
  lt: { text: 'Ein Depot dient vor allem dem {0}. Nur eine Rentenversicherung schützt vor dem {1}. 65-jährige Frauen haben im Durchschnitt noch rund {2} Jahre vor sich. Der Rentenfaktor gibt die Monatsrente je {3} Kapital an. Bei einer {4} wird die Rente bei frühem Tod an Hinterbliebene weitergezahlt.',
    g: [['Vermögensaufbau', 'Langlebigkeitsschutz', 'Steuersparen'], ['Langlebigkeitsrisiko', 'Kursrisiko', 'Zinsrisiko'], ['21', '15', '28'], ['10.000 €', '1.000 €', '100.000 €'], ['Rentengarantiezeit', 'Wartezeit', 'Karenzzeit']] },
  fall: { t: 'Ruhestandsplanung mit 400.000 €', s: `<p>Ehepaar S., beide 64, hat 400.000 € im Depot und zusammen 2.900 € Nettorente. Monatlicher Bedarf: 3.800 €. Sie wollen „nichts falsch machen“.</p>`,
    l: `<ul><li><b>Lücke:</b> 900 € im Monat.</li><li><b>Sicherer Sockel:</b> Rund 200.000 € in eine Sofortrente mit garantierter Rente und Rentengarantiezeit decken einen großen Teil der Lücke lebenslang.</li><li><b>Flexibler Teil:</b> 200.000 € bleiben im Depot für Reserven, Wünsche und Inflationsausgleich.</li><li><b>Vorteile:</b> Langlebigkeit abgesichert, ruhigerer Umgang mit Kursschwankungen, günstige Besteuerung der Rente mit Ertragsanteil.</li><li><b>Ehrlich sagen:</b> Das verrentete Kapital ist nicht mehr frei verfügbar.</li></ul>` },
  quellen: [['Statistisches Bundesamt – Sterbetafeln', 'https://www.destatis.de'], ['BaFin – Rentenversicherungen', 'https://www.bafin.de']]
};

window.F_KARTEN = (window.F_KARTEN || []).concat([
  ['f11a', 11, 3, 'Welche Risiken stehen in der Absicherungsreihenfolge an erster Stelle?', 'Existenzbedrohende Risiken wie Arbeitskraftverlust und Tod bei Verpflichtungen', 'Erst danach folgen Altersvorsorge, Pflege und Vermögensaufbau.', ['Vermögensaufbau', 'Steueroptimierung', 'Pflege']],
  ['f11b', 11, 3, 'Welche Orientierung gilt für die Höhe einer Risikolebensversicherung bei Familien?', 'Mindestens die Restschuld, zusätzlich etwa das Drei- bis Fünffache des Bruttojahreseinkommens', 'Eine Faustregel, die an den Einzelfall angepasst wird.', ['Ein Monatsgehalt', 'Genau 100.000 €', 'Die Hälfte der Restschuld']],
  ['f11c', 11, 3, 'Welches Dokument aus der Baufinanzierung eignet sich als Brücke zum Absicherungsthema?', 'Die Haushaltsrechnung', 'Sie zeigt, was passiert, wenn eine Einnahme wegfällt.', ['Der Grundbuchauszug', 'Das Wertgutachten', 'Der Tilgungsplan']],
  ['f11d', 11, 3, 'Wie viel Kapital braucht man für 500 € garantierte Monatsrente bei Rentenfaktor 30?', 'Rund 167.000 €', '500 ÷ 30 × 10.000 €.', ['50.000 €', '120.000 €', '300.000 €']],
  ['f12a', 12, 3, 'Was zeigen die Effektivkosten?', 'Um wie viele Prozentpunkte pro Jahr alle Kosten zusammen die Rendite mindern', 'Sie stehen im Basisinformationsblatt.', ['Nur die Fondskosten', 'Nur die Abschlusskosten', 'Die Steuerlast']],
  ['f12b', 12, 3, 'Wie hoch sind die Effektivkosten von UniVorsorge Basis laut Union Investment?', 'Rund 0,65 %', 'Pro und Garantie liegen laut Auskunft bei rund 1,50 %.', ['0,1 %', '1,0 %', '2,0 %']],
  ['f12c', 12, 3, 'Auf welchen Wert hat die Württembergische Leben die Gesamtverzinsung 2027 angehoben?', 'Durchschnittlich 3,66 %', 'Die laufende Verzinsung liegt bei 2,9 %.', ['2,5 %', '1,0 %', '4,5 %']],
  ['f12d', 12, 3, 'Wie viele Fonds können im ZukunftsDepot gleichzeitig bespart werden?', 'Bis zu zehn', 'Aus einer Auswahl von über 60 Fonds.', ['Zwei', 'Fünf', 'Unbegrenzt']],
  ['f13a', 13, 3, 'An wen kann eine Basisrente im Todesfall weitergegeben werden?', 'Nur als Hinterbliebenenrente an Ehepartner und kindergeldberechtigte Kinder', 'Sonst ist sie nicht vererbbar.', ['An alle Erben', 'An niemanden', 'Nur an Enkel']],
  ['f13b', 13, 3, 'Wann sind Ansprüche aus Entgeltumwandlung unverfallbar?', 'Sofort', 'Arbeitgeberfinanzierte Ansprüche nach drei Jahren Zusagedauer, frühestens ab 21.', ['Nach drei Jahren', 'Nach fünf Jahren', 'Erst bei Rentenbeginn']],
  ['f13c', 13, 3, 'Welche Durchführungswege der bAV gelten als intern?', 'Direktzusage und Unterstützungskasse', 'Extern sind Direktversicherung, Pensionskasse und Pensionsfonds.', ['Direktversicherung und Pensionskasse', 'Pensionsfonds und Direktversicherung', 'Alle fünf']],
  ['f13d', 13, 3, 'Wie hoch ist der Spielraum für die Basisrente 2027 bei einem Angestellten mit 60.000 €?', 'Rund 21.148 €', '32.308 € minus 18,6 % von 60.000 €.', ['32.308 €', '11.160 €', '30.826 €']],
  ['f14a', 14, 3, 'Wie hoch ist der Höchstrechnungszins für neue Lebensversicherungen seit 2025?', '1,0 %', 'Vorher 0,25 %.', ['0,25 %', '2,25 %', '0,9 %']],
  ['f14b', 14, 3, 'Wie hoch ist der Ertragsanteil bei Rentenbeginn mit 65?', '18 %', 'Mit 67 sind es 17 %, mit 60 22 %.', ['17 %', '22 %', '25 %']],
  ['f14c', 14, 3, 'Wann sind vor 2005 abgeschlossene Kapitallebensversicherungen steuerfrei?', 'Wenn die damaligen Voraussetzungen erfüllt sind (u. a. 12 Jahre Laufzeit, 5 Jahre Beitragszahlung)', 'Ein Grund, solche Verträge nicht leichtfertig zu kündigen.', ['Nie', 'Immer, ohne Bedingungen', 'Nur bei Auszahlung als Rente']],
  ['f14d', 14, 3, 'Sind private Renten bei freiwillig gesetzlich Versicherten beitragspflichtig?', 'Ja, bei freiwillig Versicherten zählen alle Einkünfte', 'In der KVdR sind sie dagegen beitragsfrei.', ['Nein, nie', 'Nur zur Hälfte', 'Nur ab 1.000 € Rente']],
  ['f15a', 15, 3, 'Was ist das Kollektiv in der Rentenversicherung?', 'Der Ausgleich, bei dem die Mittel früh Verstorbener die Renten Langlebiger finanzieren', 'Kein Depot kann diesen Ausgleich ersetzen.', ['Ein Fondsportfolio', 'Die Gesamtheit der Vermittler', 'Der Garantiefonds']],
  ['f15b', 15, 3, 'Was ist ein garantierter Rentenfaktor?', 'Eine bei Abschluss festgelegte Mindestrente je 10.000 € Kapital bei Rentenbeginn', 'Er schützt gegen steigende Lebenserwartung und fallende Zinsen.', ['Ein Zinssatz für die Ansparphase', 'Ein Kostenfaktor', 'Ein Steuersatz']],
  ['f15c', 15, 3, 'Wie lange dauert es, bis 150.000 € bei 450 € Monatsrente ohne Zinsen ausgezahlt sind?', 'Gut 27 Jahre', '150.000 ÷ 450 ÷ 12 ≈ 27,8.', ['Zehn Jahre', '15 Jahre', '40 Jahre']],
  ['f15d', 15, 3, 'Welcher psychologische Effekt spricht für eine garantierte Rente?', 'Menschen entnehmen aus Depots aus Sorge oft zu wenig – eine sichere Rente gibt Sicherheit zum Ausgeben', 'Planbares Einkommen verbessert die Lebensqualität im Ruhestand.', ['Menschen entnehmen immer zu viel', 'Renten sind steuerfrei', 'Depots dürfen nicht entnommen werden']]
]);
