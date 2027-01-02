/* Fundament – Fachtexte Lektionen 16–20 */
window.F_FACH = window.F_FACH || {};

window.F_FACH[16] = {
  min: 13,
  teile: [
    { t: 'Krankenversicherung der Rentner (KVdR)', h: `
<p>Wer in der zweiten Hälfte seines Erwerbslebens zu mindestens 90 % gesetzlich versichert war (Pflicht-, freiwillige oder Familienversicherung), wird als Rentner pflichtversichert. Für jedes Kind werden pauschal drei Jahre angerechnet. Die Vorteile sind erheblich: Beiträge fallen nur auf gesetzliche Rente, Versorgungsbezüge (z. B. Betriebsrenten) und Arbeitseinkommen an – nicht auf private Renten, Mieten oder Kapitalerträge.</p>
<ul><li><strong>Gesetzliche Rente:</strong> halber allgemeiner Beitrag (7,3 %) plus halber Zusatzbeitrag; die andere Hälfte trägt die Rentenversicherung.</li>
<li><strong>Pflegeversicherung:</strong> voller Beitrag (3,6 %, Kinderlose 4,5 %).</li>
<li><strong>Betriebsrenten:</strong> voller KV-Beitrag inklusive Zusatzbeitrag nach Abzug des Freibetrags (2027: 206,50 €), PV voll ab Überschreiten der Freigrenze.</li></ul>` },
    { t: 'Freiwillig Versicherte und PKV im Alter', h: `
<p>Wer die 9/10-Regel nicht erfüllt (z. B. nach längerer Zeit in der PKV oder Selbstständigkeit), ist im Alter freiwillig versichert. Dann zählt die gesamte wirtschaftliche Leistungsfähigkeit: auch private Renten, Mieten und Kapitalerträge bis zur BBG.</p>
<p>In der <strong>PKV</strong> hängt der Beitrag nicht vom Einkommen ab. Altersrückstellungen und der gesetzliche Zuschlag von 10 % in jungen Jahren dämpfen Steigerungen; ab 60 entfällt der Zuschlag. Rentner erhalten von der Rentenversicherung einen Zuschuss zum PKV-Beitrag (etwa die Hälfte des allgemeinen Beitragssatzes plus halben Zusatzbeitrag auf die Rente, höchstens die Hälfte des PKV-Beitrags). Beitragsentlastungstarife verringern den Beitrag im Alter, wenn vorher zusätzlich gespart wurde.</p>` },
    { t: 'Besteuerung der Alterseinkünfte', h: `
<table class="tbl"><thead><tr><th>Einkunft</th><th>Besteuerung</th></tr></thead><tbody>
<tr><td>Gesetzliche Rente, Basisrente</td><td>Besteuerungsanteil nach Beginnjahr (2027: 84,5 %)</td></tr>
<tr><td>Beamtenpension</td><td>voll, abzüglich Versorgungsfreibetrag (abschmelzend)</td></tr>
<tr><td>Betriebsrente, Riester, AVD (gefördert)</td><td>voll (§ 22 Nr. 5 EStG)</td></tr>
<tr><td>Private Rente (Schicht 3)</td><td>Ertragsanteil (mit 67: 17 %)</td></tr>
<tr><td>Kapitalerträge</td><td>Abgeltungsteuer 25 %, Sparerpauschbetrag</td></tr>
<tr><td>Leistungen aus Pflegezusatzversicherungen</td><td>steuerfrei</td></tr></tbody></table>
<p>Abziehbar sind unter anderem die Beiträge zur Kranken- und Pflegeversicherung (Basisabsicherung voll) sowie Pauschbeträge. Ob Steuer anfällt, entscheidet das zu versteuernde Einkommen gegenüber dem Grundfreibetrag (Anfang 2027 weiter 12.348 €; die geplante Anhebung auf 12.564 € wurde vertagt).</p>` },
    { t: 'Rechenbeispiel Nettorente', h: `
<div class="bsp"><b>Gesetzliche Rente 1.800 € brutto, Rentenbeginn 2027, KVdR, mit Kindern, alleinstehend</b><br>
Krankenversicherung: (14,6 % + 2,9 %) ÷ 2 = 8,75 % → 157,50 €<br>
Pflegeversicherung: 3,6 % → 64,80 €<br>
Zu versteuern: 21.600 × 84,5 % − Pauschbeträge − KV/PV-Beiträge ≈ 15.450 €<br>
Einkommensteuer (Tarif 2026, gilt vorerst weiter) ≈ 520 € im Jahr → 43 € im Monat<br>
<b>Netto ≈ 1.534 €</b> – rund 15 % weniger als brutto.</div>
<p>Mit einer zusätzlichen Betriebsrente von 400 € stiege die Steuer spürbar, und auf die Betriebsrente fielen nach dem Freibetrag zusätzlich rund 17,5 % KV und 3,6 % PV an.</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>PKV-Wechsel in jungen Jahren:</strong> Wer später nicht mehr in die GKV zurückkann, trägt im Alter den vollen PKV-Beitrag. Ab 55 ist die Rückkehr nur in Ausnahmefällen möglich.</li>
<li><strong>Kapitalauszahlung einer Direktversicherung:</strong> Auch sie ist KV-pflichtig – verteilt auf 120 Monate.</li>
<li><strong>Steuererklärung im Alter:</strong> Viele Rentner sind zur Abgabe verpflichtet, ohne es zu wissen.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Kunden denken in Bruttobeträgen aus der Renteninformation. Der Netto-Rechner der App zeigt in einer Minute, was übrig bleibt. Für Beamte gilt: Pension brutto minus PKV-Beitrag minus Steuer – oft eine Überraschung.</p>` }
  ],
  lt: { text: 'Für die KVdR muss man in der zweiten Hälfte des Erwerbslebens zu {0} gesetzlich versichert gewesen sein. Auf die gesetzliche Rente zahlt der Rentner den {1} KV-Beitrag. Die Pflegeversicherung zahlt er {2}. Private Renten sind in der KVdR {3}. Freiwillig Versicherte zahlen Beiträge auf {4} Einkünfte. Leistungen aus Pflegezusatzversicherungen sind {5}.',
    g: [['90 %', '50 %', '75 %'], ['halben', 'vollen', 'doppelten'], ['voll', 'zur Hälfte', 'gar nicht'], ['beitragsfrei', 'voll beitragspflichtig', 'halb beitragspflichtig'], ['alle', 'nur gesetzliche', 'keine'], ['steuerfrei', 'voll steuerpflichtig', 'mit Ertragsanteil steuerpflichtig']] },
  fall: { t: 'Selbstständiger Grafiker vor der Rente', s: `<p>Herr W., 60, seit 20 Jahren selbstständig und freiwillig gesetzlich versichert, davor angestellt. Er hat eine private Rentenversicherung (geplant 600 € monatlich) und Mieteinnahmen von 800 €.</p>`,
    l: `<ul><li><b>KVdR-Prüfung:</b> Er war in der zweiten Hälfte des Erwerbslebens durchgehend gesetzlich (freiwillig) versichert – auch freiwillige Zeiten zählen. Bei Erfüllung der 9/10-Regel wird er pflichtversicherter Rentner.</li><li><b>Folge:</b> Private Rente und Mieten wären dann beitragsfrei.</li><li><b>Ohne KVdR:</b> Als freiwillig Versicherter zahlte er auf Rente, private Rente und Mieten Beiträge.</li><li><b>Empfehlung:</b> Vorversicherungszeit bei der Krankenkasse prüfen lassen, bevor er über Kapital- oder Rentenauszahlung entscheidet.</li></ul>` },
  quellen: [['§ 5 Abs. 1 Nr. 11 SGB V – KVdR', 'https://www.gesetze-im-internet.de/sgb_5/__5.html'], ['§ 229 SGB V – Versorgungsbezüge', 'https://www.gesetze-im-internet.de/sgb_5/__229.html'], ['§ 106 SGB VI – Zuschuss zur Krankenversicherung', 'https://www.gesetze-im-internet.de/sgb_6/__106.html']]
};

window.F_FACH[17] = {
  min: 14,
  teile: [
    { t: 'Gesetzliche Absicherung bei Krankheit', h: `
<ul><li><strong>Entgeltfortzahlung:</strong> sechs Wochen volles Gehalt durch den Arbeitgeber.</li>
<li><strong>Krankengeld:</strong> danach 70 % des Bruttos, höchstens 90 % des Nettos, für dieselbe Krankheit bis zu 78 Wochen innerhalb von drei Jahren. 2027 höchstens 148,75 € brutto am Tag (70 % von 1/30 der BBG). Davon gehen noch Sozialbeiträge ab.</li>
<li><strong>Neu seit 2027:</strong> Endet das Arbeitsverhältnis während der Krankheit, sinkt das Krankengeld ab dem Folgetag auf 60 % des Nettos, mit Kind auf 67 % (§ 47 Abs. 2a SGB V). Das betrifft auch auslaufende Befristungen und Aufhebungsverträge. Ein Krankentagegeld oder eine BU wird dadurch wichtiger.</li>
<li><strong>Nach der Aussteuerung:</strong> Arbeitslosengeld I über die Nahtlosigkeitsregelung, wenn über die Erwerbsminderung noch nicht entschieden ist; danach gegebenenfalls Grundsicherungsgeld (bis Juni 2026: Bürgergeld).</li>
<li><strong>Beamte:</strong> erhalten ihre Besoldung weiter, bis über die Dienstunfähigkeit entschieden ist.</li>
<li><strong>PKV-Versicherte und Selbstständige:</strong> brauchen ein privates Krankentagegeld.</li></ul>` },
    { t: 'Berufsunfähigkeit: Definition und Ursachen', h: `
<p>Nach § 172 VVG ist berufsunfähig, wer seinen zuletzt ausgeübten Beruf, so wie er ohne gesundheitliche Beeinträchtigung ausgestaltet war, infolge Krankheit, Körperverletzung oder Kräfteverfalls ganz oder teilweise voraussichtlich auf Dauer nicht mehr ausüben kann. Die meisten Bedingungen definieren das als <strong>mindestens 50 % für voraussichtlich sechs Monate</strong>.</p>
<p>Die häufigsten Ursachen laut Morgen &amp; Morgen (2026): psychische Erkrankungen rund 32 %, Erkrankungen von Skelett und Bewegungsapparat rund 18 %, Krebs rund 16 %. Unfälle machen nur einen kleinen Teil aus.</p>` },
    { t: 'Qualitätsmerkmale einer BU', h: `
<ul><li><strong>Verzicht auf abstrakte Verweisung:</strong> Der Versicherer darf nicht auf einen anderen Beruf verweisen, den der Versicherte theoretisch ausüben könnte.</li>
<li><strong>Konkrete Verweisung</strong> nur, wenn der Versicherte tatsächlich einen anderen Beruf ausübt, der seiner Ausbildung und Lebensstellung entspricht.</li>
<li><strong>Rückwirkende Leistung</strong> ab Eintritt der BU, auch bei verspäteter Meldung.</li>
<li><strong>Prognosezeitraum</strong> von sechs Monaten statt „auf Dauer“.</li>
<li><strong>Nachversicherungsgarantie</strong> bei Lebensereignissen ohne Gesundheitsprüfung.</li>
<li><strong>Leistungsdauer</strong> bis zum geplanten Rentenbeginn, keine zu frühe Endaltersbegrenzung.</li>
<li><strong>Für Beamte:</strong> echte bzw. spezielle DU-Klausel.</li></ul>` },
    { t: 'Gesundheitsfragen und Anzeigepflicht', h: `
<p>Vor Vertragsschluss muss der Kunde alle in Textform gestellten Fragen wahrheitsgemäß beantworten (§ 19 VVG). Verstöße haben je nach Verschulden unterschiedliche Folgen: Rücktritt, Kündigung oder rückwirkende Vertragsanpassung (z. B. Ausschluss oder Zuschlag). Die Rechte des Versicherers erlöschen grundsätzlich nach fünf Jahren, bei Vorsatz oder Arglist nach zehn Jahren.</p>
<p>Praktisch heißt das: Arztberichte und Patientenquittung bei der Krankenkasse anfordern, unklare Punkte über eine <strong>anonyme Risikovoranfrage</strong> klären. Ein Vertrag mit Ausschluss ist oft besser als keiner – ein angefochtener Vertrag ist wertlos.</p>` },
    { t: 'Alternativen und Steuer', h: `
<ul><li><strong>Erwerbsunfähigkeitsversicherung:</strong> leistet nur, wenn kaum noch irgendeine Tätigkeit möglich ist.</li>
<li><strong>Grundfähigkeitsversicherung:</strong> zahlt bei Verlust definierter Fähigkeiten (Sehen, Gehen, Hände gebrauchen); psychische Erkrankungen meist nicht abgedeckt.</li>
<li><strong>Dread-Disease-Versicherung:</strong> Einmalzahlung bei schweren Krankheiten wie Krebs oder Herzinfarkt.</li></ul>
<p>Private BU-Renten werden als abgekürzte Leibrente nur mit einem Ertragsanteil besteuert, der von der voraussichtlichen Laufzeit abhängt. Eine BU als Baustein einer Basisrente (Basis-BU) ist dagegen wie die Basisrente steuerlich zu behandeln.</p>
<div class="bsp"><b>Rechenbeispiel BU-Bedarf:</b> Netto 2.800 €, Ziel 75 % = 2.100 €. Gesetzliche EM-Rente (falls überhaupt) etwa 1.000 € brutto. Wer sich auf die EM-Rente nicht verlassen will, versichert die volle Summe von rund 2.000 €.</div>` },
    { t: 'Praxisbezug BBBank', h: `
<p>„Ich sitze im Büro, mir passiert nichts“ ist der häufigste Einwand. Die Antwort sind die Ursachen-Statistik und die gesetzliche Lücke. Bei Kunden aus dem öffentlichen Dienst kommt die DU-Klausel dazu – der wichtigste Unterschied zur Absicherung von Angestellten.</p>` }
  ],
  lt: { text: 'Nach sechs Wochen Entgeltfortzahlung zahlt die Krankenkasse {0} des Bruttos als Krankengeld. Krankengeld gibt es für dieselbe Krankheit höchstens {1}. Die häufigste BU-Ursache sind {2}. Ein gutes Bedingungswerk verzichtet auf die {3} Verweisung. Die Rechte des Versicherers bei Verletzung der Anzeigepflicht erlöschen grundsätzlich nach {4} Jahren. Private BU-Renten werden mit einem {5} besteuert.',
    g: [['70 %', '60 %', '90 %'], ['78 Wochen', '52 Wochen', '104 Wochen'], ['psychische Erkrankungen', 'Unfälle', 'Herzerkrankungen'], ['abstrakten', 'konkreten', 'gesetzlichen'], ['fünf', 'drei', 'zehn'], ['Ertragsanteil', 'Besteuerungsanteil', 'Pauschalsteuersatz']] },
  fall: { t: 'IT-Projektleiterin mit Vorerkrankung', s: `<p>Mira, 31, IT-Projektleiterin, 5.000 € brutto (3.050 € netto). Sie war vor zwei Jahren wegen Rückenschmerzen in physiotherapeutischer Behandlung und vor vier Jahren kurz in psychotherapeutischer Beratung nach einem Trauerfall.</p>`,
    l: `<ul><li><b>Bedarf:</b> etwa 2.200 bis 2.400 € BU-Rente bis 67.</li><li><b>Gesundheit:</b> Beide Punkte sind anzeigepflichtig, wenn danach gefragt wird. Arztunterlagen besorgen, dann eine anonyme Risikovoranfrage bei mehreren Versicherern stellen.</li><li><b>Mögliche Ergebnisse:</b> normale Annahme, Ausschluss für die Wirbelsäule oder Zuschlag. Die psychotherapeutische Beratung kann – je nach Dauer und Abstand – kritisch sein.</li><li><b>Falls BU nicht möglich:</b> Grundfähigkeitsversicherung als Alternative prüfen.</li><li><b>Nicht tun:</b> Angaben „vergessen“ – das gefährdet den gesamten Schutz.</li></ul>` },
  quellen: [['§ 172 VVG – Berufsunfähigkeit', 'https://www.gesetze-im-internet.de/vvg_2008/__172.html'], ['§ 19 VVG – Anzeigepflicht', 'https://www.gesetze-im-internet.de/vvg_2008/__19.html'], ['§ 47 SGB V – Krankengeld', 'https://www.gesetze-im-internet.de/sgb_5/__47.html']]
};

window.F_FACH[18] = {
  min: 14,
  teile: [
    { t: 'Pflegegrade und Leistungen', h: `
<p>Die Pflegebedürftigkeit wird vom Medizinischen Dienst nach sechs Lebensbereichen begutachtet (Mobilität, kognitive Fähigkeiten, Verhalten, Selbstversorgung, Umgang mit Therapien, Alltagsgestaltung). Aus den Punkten ergibt sich der Pflegegrad 1 bis 5. Seit 2027 gelten für neue Anträge höhere Schwellen: Pflegegrad 1 ab 15 Punkten (bisher 12,5), Pflegegrad 2 ab 30 (27), Pflegegrad 3 ab 50 (47,5); Pflegegrad 4 beginnt weiter bei 70, Pflegegrad 5 bei 90. Bestehende Pflegegrade sind geschützt.</p>
<p>Neu in Pflegegrad 1 Eingestufte erhalten keinen Entlastungsbetrag mehr; wer ihn schon 2026 hatte, behält ihn bis 30.06.2028.</p>
<table class="tbl"><thead><tr><th>Pflegegrad</th><th>Pflegegeld</th><th>Sachleistung</th><th>Heim</th></tr></thead><tbody>
<tr><td>2</td><td>347 €</td><td>796 €</td><td>805 €</td></tr>
<tr><td>3</td><td>599 €</td><td>1.497 €</td><td>1.319 €</td></tr>
<tr><td>4</td><td>800 €</td><td>1.859 €</td><td>1.855 €</td></tr>
<tr><td>5</td><td>990 €</td><td>2.299 €</td><td>2.096 €</td></tr></tbody></table>
<p>Die Beträge gelten 2027 unverändert. Ab 2028 steigt das Pflegegeld um je 9 € im Monat.</p>` },
    { t: 'Was im Heim selbst zu zahlen ist', h: `
<p>Der Eigenanteil im Heim besteht aus vier Teilen: dem einrichtungseinheitlichen Eigenanteil für die Pflege, Unterkunft und Verpflegung, Investitionskosten und einer Ausbildungsumlage. Die Pflegekasse senkt nur den Pflegeanteil mit Zuschlägen, die mit der Aufenthaltsdauer steigen: 15 % im ersten Jahr, 30 % im zweiten, 50 % im dritten, 75 % ab dem vierten Jahr. Unterkunft, Verpflegung und Investitionskosten bleiben vollständig beim Bewohner.</p>
<p>Im Bundesschnitt lag die Belastung im ersten Jahr zum 01.07.2026 bei rund 3.364 € im Monat; in Bayern und Süddeutschland liegen viele Heime darüber.</p>
<div class="bsp"><b>Beispiel:</b> Eigenanteil 3.364 €, Nettorente 1.800 € → Lücke 1.564 € im Monat, 18.768 € im Jahr, bei 2,5 Jahren im Heim rund 47.000 € (ohne Preissteigerung und Zuschlagsentwicklung).</div>
<p>Reicht das eigene Geld nicht, zahlt das Sozialamt (Hilfe zur Pflege) – nachdem das Vermögen bis auf einen Schonbetrag verbraucht ist. Kinder werden für Elternunterhalt erst ab einem Jahresbruttoeinkommen von 100.000 € herangezogen.</p>` },
    { t: 'Private Pflegevorsorge', h: `
<ul><li><strong>Pflegetagegeld:</strong> fester Betrag pro Tag je Pflegegrad, frei verwendbar. Am verbreitetsten.</li>
<li><strong>Pflege-Bahr:</strong> staatlich gefördertes Pflegetagegeld mit 5 € Zulage im Monat bei mindestens 10 € Eigenbeitrag; ohne Gesundheitsprüfung, dafür mit Wartezeit.</li>
<li><strong>Pflegekostenversicherung:</strong> erstattet einen Teil der nachgewiesenen Kosten.</li>
<li><strong>Pflegerentenversicherung:</strong> Lebensversicherung, die bei Pflege eine Rente zahlt; oft mit Beitragsbefreiung und Todesfallleistung, dafür teurer.</li></ul>
<p>Alle Leistungen sind steuerfrei. Wichtig ist eine Leistung schon ab Pflegegrad 2 oder 3 und bei ambulanter Pflege.</p>` },
    { t: 'Unfall und Todesfall', h: `
<p>Die <strong>gesetzliche Unfallversicherung</strong> schützt nur bei der Arbeit, auf dem direkten Arbeitsweg sowie Kinder in Kita und Schule – rund zwei Drittel der Unfälle passieren aber in der Freizeit. Die <strong>private Unfallversicherung</strong> zahlt bei dauerhafter Invalidität nach der Gliedertaxe (feste Prozentsätze je Körperteil) und mit Progression (z. B. 225 % oder 350 % bei Vollinvalidität). Sie ersetzt keine BU, weil Krankheiten nicht versichert sind.</p>
<p>Die <strong>Risikolebensversicherung</strong> zahlt bei Tod eine feste Summe – konstant oder fallend (passend zur Tilgung). Für Paare gibt es verbundene Leben (eine Summe beim ersten Tod) oder zwei Einzelverträge über Kreuz (Lektion 20).</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Pflege-Bahr allein reicht nicht</strong> – die Leistungen sind meist zu niedrig.</li>
<li><strong>Beitragsanpassungen:</strong> Pflegetagegeldtarife können Beiträge erhöhen.</li>
<li><strong>Unfallversicherung als BU-Ersatz</strong> ist ein häufiger Irrtum.</li>
<li><strong>Risikoleben zu niedrig:</strong> Nur die Restschuld abzusichern, lässt die Lebenshaltung der Familie offen.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Pflege ist das Thema, das Kunden ab 50 am meisten bewegt – meist über die eigenen Eltern. Ein Bankberater sieht das Vermögen, das bei einem Heimaufenthalt verbraucht würde. Die Frage „Was passiert mit Ihrem Ersparten, wenn Sie ins Pflegeheim müssen?“ öffnet das Gespräch.</p>` }
  ],
  lt: { text: 'Im Pflegeheim senkt die Pflegekasse den Pflegeanteil im ersten Jahr um {0}. Ab dem vierten Jahr beträgt der Zuschlag {1}. Unterkunft und Verpflegung zahlt {2}. Kinder zahlen Elternunterhalt erst ab {3} Jahreseinkommen. Der Pflege-Bahr wird mit {4} im Monat gefördert. Die gesetzliche Unfallversicherung deckt {5} nicht ab.',
    g: [['15 %', '30 %', '50 %'], ['75 %', '50 %', '100 %'], ['der Bewohner', 'die Pflegekasse', 'das Sozialamt'], ['100.000 €', '50.000 €', '75.000 €'], ['5 €', '10 €', '15 €'], ['Freizeitunfälle', 'Arbeitsunfälle', 'Wegeunfälle']] },
  fall: { t: 'Tochter sorgt sich um die Mutter', s: `<p>Frau G., 55, Beamtin, erzählt, dass ihre Mutter (82) gerade ins Heim gezogen ist – Eigenanteil 3.600 €, Rente 1.400 €. Sie fragt, ob sie zahlen muss und was sie selbst tun sollte.</p>`,
    l: `<ul><li><b>Mutter:</b> Lücke 2.200 € im Monat. Zuerst wird ihr Vermögen eingesetzt, dann zahlt das Sozialamt.</li><li><b>Elternunterhalt:</b> Frau G. muss nur zahlen, wenn ihr Jahresbruttoeinkommen über 100.000 € liegt.</li><li><b>Eigene Vorsorge:</b> Als Beamtin erhält sie Beihilfe auch bei Pflege, aber ebenfalls nur einen Teil der Heimkosten. Ein Pflegetagegeld (z. B. 50 € am Tag in Pflegegrad 4 und 5) schließt einen Großteil der Lücke.</li><li><b>Zeitpunkt:</b> Mit 55 noch gut versicherbar – mit jedem Jahr wird es teurer.</li></ul>` },
  quellen: [['Bundesgesundheitsministerium – Pflegeleistungen', 'https://www.bundesgesundheitsministerium.de'], ['vdek – Eigenanteile im Pflegeheim', 'https://www.vdek.com'], ['§ 43c SGB XI – Leistungszuschläge', 'https://www.gesetze-im-internet.de/sgb_11/__43c.html']]
};

window.F_FACH[19] = {
  min: 14,
  teile: [
    { t: 'Gesetzliche Erbfolge', h: `
<p>Hat der Verstorbene kein Testament hinterlassen, gilt die gesetzliche Erbfolge nach Ordnungen (§§ 1924 ff. BGB):</p>
<ul><li><strong>1. Ordnung:</strong> Kinder, Enkel, Urenkel</li>
<li><strong>2. Ordnung:</strong> Eltern und deren Abkömmlinge (Geschwister, Nichten, Neffen)</li>
<li><strong>3. Ordnung:</strong> Großeltern und deren Abkömmlinge</li></ul>
<p>Solange ein Verwandter einer näheren Ordnung lebt, erben entferntere nicht. Innerhalb der Ordnung schließt ein lebender Elternteil seine eigenen Abkömmlinge aus; ist er vorverstorben, treten seine Kinder an seine Stelle (Stammesprinzip).</p>` },
    { t: 'Erbrecht des Ehegatten', h: `
<p>Der Ehegatte erbt neben Verwandten der 1. Ordnung ein Viertel, neben der 2. Ordnung die Hälfte (§ 1931 BGB). Im häufigsten Güterstand, der <strong>Zugewinngemeinschaft</strong>, erhöht sich der Anteil pauschal um ein weiteres Viertel (§ 1371 BGB):</p>
<table class="tbl"><tbody><tr><td>Neben Kindern</td><td>1/4 + 1/4 = <b>1/2</b></td></tr><tr><td>Neben Eltern oder Geschwistern</td><td>1/2 + 1/4 = <b>3/4</b></td></tr></tbody></table>
<p>Bei <strong>Gütertrennung</strong> erbt der Ehegatte neben einem Kind 1/2, neben zwei Kindern 1/3, ab drei Kindern 1/4. Zusätzlich steht ihm der „Voraus“ zu (Haushaltsgegenstände). <strong>Nichteheliche Lebenspartner</strong> erben gesetzlich nichts.</p>
<div class="bsp"><b>Beispiel:</b> Ehemann stirbt, Zugewinngemeinschaft, zwei Kinder, Nachlass 600.000 €. Ehefrau 1/2 = 300.000 €, jedes Kind 1/4 = 150.000 €. Die drei bilden eine Erbengemeinschaft und können nur gemeinsam über den Nachlass verfügen.</div>` },
    { t: 'Testament und Erbvertrag', h: `
<ul><li><strong>Eigenhändiges Testament</strong> (§ 2247 BGB): vollständig handschriftlich und unterschrieben; Ort und Datum sind empfohlen. Am Computer geschrieben ist es unwirksam.</li>
<li><strong>Notarielles Testament:</strong> sicher, wird amtlich verwahrt und ersetzt in der Regel den Erbschein.</li>
<li><strong>Gemeinschaftliches Testament:</strong> nur für Ehegatten und eingetragene Lebenspartner. Wechselbezügliche Verfügungen binden den Überlebenden nach dem ersten Todesfall.</li>
<li><strong>Berliner Testament:</strong> Ehegatten setzen sich gegenseitig zu Alleinerben ein, die Kinder werden Schlusserben. Nachteil: Die Kinder-Freibeträge beim ersten Erbfall verfallen, und das Vermögen wird zweimal vererbt.</li>
<li><strong>Erbvertrag:</strong> notariell, bindend, auch für Unverheiratete.</li></ul>
<p>Weitere Gestaltungsmittel: Vermächtnis (ein bestimmter Gegenstand an eine Person ohne Erbenstellung), Vor- und Nacherbschaft, Teilungsanordnung, Testamentsvollstreckung.</p>` },
    { t: 'Pflichtteil', h: `
<p>Wer durch Testament enterbt wird, aber zu den nächsten Angehörigen gehört (Kinder, Ehegatte, bei Kinderlosigkeit Eltern), hat Anspruch auf den <strong>Pflichtteil</strong>: die Hälfte des gesetzlichen Erbteils als Geldanspruch (§ 2303 BGB). Schenkungen der letzten zehn Jahre werden dem Nachlass anteilig hinzugerechnet – jedes Jahr 10 % weniger (Pflichtteilsergänzung, § 2325 BGB). Bei Schenkungen an den Ehegatten beginnt diese Frist erst mit Auflösung der Ehe.</p>
<div class="bsp"><b>Beispiel:</b> Witwer setzt seine neue Partnerin als Alleinerbin ein, Nachlass 400.000 €, ein Kind aus erster Ehe. Gesetzlicher Erbteil des Kindes: 100 % → Pflichtteil 50 % = 200.000 € in bar. Die Erbin muss das Geld aufbringen – oft durch Verkauf der Immobilie.</div>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Ausschlagungsfrist:</strong> sechs Wochen ab Kenntnis – wichtig bei überschuldeten Nachlässen.</li>
<li><strong>Erbengemeinschaft:</strong> Konten und Immobilien sind blockiert, bis sich alle einig sind.</li>
<li><strong>Lebensversicherung mit Bezugsrecht</strong> fällt nicht in den Nachlass – aber in die Pflichtteilsberechnung können Beiträge oder Werte einfließen.</li>
<li><strong>Rechtsberatung:</strong> Die konkrete Testamentsgestaltung gehört zu Anwalt oder Notar.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Bankberater erleben Erbfälle unmittelbar: gesperrte Konten, Erbscheine, Erbengemeinschaften. Deine Rolle ist, für <strong>Liquidität</strong> und <strong>Versorgung</strong> zu sorgen – etwa mit Lebensversicherungen für Pflichtteile oder zur Absicherung des Partners –, und für die rechtliche Gestaltung auf Notar oder Anwalt zu verweisen.</p>` }
  ],
  lt: { text: 'Kinder gehören zur {0} Ordnung. In der Zugewinngemeinschaft erbt der Ehegatte neben Kindern {1}. Ein eigenhändiges Testament muss vollständig {2} sein. Gemeinschaftliche Testamente können nur {3} errichten. Der Pflichtteil beträgt {4} des gesetzlichen Erbteils. Schenkungen werden für die Pflichtteilsergänzung jedes Jahr um {5} weniger berücksichtigt. Die Ausschlagungsfrist beträgt {6}.',
    g: [['1.', '2.', '3.'], ['die Hälfte', 'ein Viertel', 'drei Viertel'], ['handschriftlich', 'notariell', 'maschinengeschrieben'], ['Ehegatten', 'Geschwister', 'Lebensgefährten'], ['die Hälfte', 'ein Drittel', 'ein Viertel'], ['10 %', '20 %', '5 %'], ['sechs Wochen', 'drei Monate', 'ein Jahr']] },
  fall: { t: 'Patchwork-Familie', s: `<p>Herr K., 58, zweite Ehe (Zugewinngemeinschaft), ein Sohn aus erster Ehe, eine gemeinsame Tochter. Eigenheim (450.000 €) gehört ihm allein. Er möchte, dass seine Frau im Haus bleiben kann.</p>`,
    l: `<ul><li><b>Ohne Testament:</b> Ehefrau 1/2, Sohn 1/4, Tochter 1/4. Der Sohn könnte die Auseinandersetzung der Erbengemeinschaft und damit den Verkauf verlangen.</li><li><b>Mit Testament „Ehefrau Alleinerbin“:</b> Beide Kinder haben Pflichtteilsansprüche (je 1/8 des Nachlasses in Geld) – rund 56.000 € je Kind allein aus dem Haus.</li><li><b>Versicherungslösung:</b> Eine Risikolebensversicherung mit der Ehefrau als Begünstigter liefert die Liquidität für Pflichtteile.</li><li><b>Rechtliche Gestaltung</b> (z. B. Pflichtteilsverzicht, Nießbrauch) mit Notar besprechen.</li></ul>` },
  quellen: [['§ 1924 BGB – Gesetzliche Erben erster Ordnung', 'https://www.gesetze-im-internet.de/bgb/__1924.html'], ['§ 1931 BGB – Ehegattenerbrecht', 'https://www.gesetze-im-internet.de/bgb/__1931.html'], ['§ 2247 BGB – Eigenhändiges Testament', 'https://www.gesetze-im-internet.de/bgb/__2247.html'], ['§ 2303 BGB – Pflichtteil', 'https://www.gesetze-im-internet.de/bgb/__2303.html']]
};

window.F_FACH[20] = {
  min: 14,
  teile: [
    { t: 'Steuerklassen und Freibeträge', h: `
<table class="tbl"><thead><tr><th>Person</th><th>Steuerklasse</th><th>Freibetrag</th></tr></thead><tbody>
<tr><td>Ehegatte, eingetragener Lebenspartner</td><td>I</td><td>500.000 €</td></tr>
<tr><td>Kinder, Stiefkinder</td><td>I</td><td>400.000 €</td></tr>
<tr><td>Enkel</td><td>I</td><td>200.000 € (400.000 €, wenn das Elternteil verstorben ist)</td></tr>
<tr><td>Eltern und Großeltern bei Erbschaft</td><td>I</td><td>100.000 €</td></tr>
<tr><td>Geschwister, Nichten, Neffen, Schwiegerkinder</td><td>II</td><td>20.000 €</td></tr>
<tr><td>Lebensgefährten, alle anderen</td><td>III</td><td>20.000 €</td></tr></tbody></table>
<p>Die Freibeträge gelten je Person und für alle Zuwendungen innerhalb von <strong>zehn Jahren</strong> – Schenkungen werden mit späteren Erbschaften zusammengerechnet. Ehegatten erhalten zusätzlich einen Versorgungsfreibetrag von 256.000 €, Kinder einen nach Alter gestaffelten. Das selbstgenutzte Familienheim kann unter Bedingungen steuerfrei an Ehegatten und Kinder übergehen.</p>` },
    { t: 'Steuersätze', h: `
<table class="tbl"><thead><tr><th>Erwerb bis</th><th>Klasse I</th><th>Klasse II</th><th>Klasse III</th></tr></thead><tbody>
<tr><td>75.000 €</td><td>7 %</td><td>15 %</td><td>30 %</td></tr>
<tr><td>300.000 €</td><td>11 %</td><td>20 %</td><td>30 %</td></tr>
<tr><td>600.000 €</td><td>15 %</td><td>25 %</td><td>30 %</td></tr>
<tr><td>6 Mio. €</td><td>19 %</td><td>30 %</td><td>30 %</td></tr></tbody></table>
<div class="bsp"><b>Beispiele:</b><br>Kind erbt 600.000 €: 200.000 € über dem Freibetrag × 11 % = 22.000 €.<br>Lebensgefährtin erhält 300.000 € aus einer Lebensversicherung: 280.000 € × 30 % = <b>84.000 €</b>.</div>
<p>Das Bundesverfassungsgericht hat im Oktober 2026 zwei Verfahren verhandelt: den Antrag Bayerns zu Bewertung, persönlichen Freibeträgen und Steuersätzen sowie eine Beschwerde zur Verschonung von Betriebsvermögen. Das Urteil wird 2027 erwartet; bis dahin gilt das bestehende Recht.</p>` },
    { t: 'Lebensversicherung im Erbfall', h: `
<p>Entscheidend sind drei Rollen: <strong>Versicherungsnehmer</strong> (Vertragspartner, zahlt), <strong>versicherte Person</strong> (deren Tod löst die Leistung aus) und <strong>Bezugsberechtigter</strong> (erhält das Geld).</p>
<ul><li><strong>VN und versicherte Person identisch, Dritter bezugsberechtigt:</strong> Die Leistung fällt nicht in den Nachlass, ist aber beim Begünstigten erbschaftsteuerpflichtig (§ 3 Abs. 1 Nr. 4 ErbStG).</li>
<li><strong>Über Kreuz:</strong> Der Begünstigte ist selbst VN und Beitragszahler, versichert ist der Partner. Die Leistung ist dann keine Erbschaft, sondern eigenes Vermögen – <strong>keine Erbschaftsteuer</strong>. Ideal für unverheiratete Paare und hohe Vermögen.</li>
<li><strong>Erbschaftsteuerversicherung:</strong> Erbe versichert den Erblasser über Kreuz und hat bei dessen Tod Liquidität für Steuer und Pflichtteile.</li>
<li><strong>Bezugsrecht:</strong> unwiderruflich schützt den Begünstigten, widerruflich lässt dem VN die Kontrolle.</li></ul>` },
    { t: 'Vorsorgevollmacht, Patientenverfügung, Rechtsdienstleistung', h: `
<ul><li><strong>Vorsorgevollmacht:</strong> Bevollmächtigt eine Vertrauensperson für Vermögen, Gesundheit, Aufenthalt und Behörden. Für Grundstücksgeschäfte notarielle Beurkundung oder Beglaubigung sinnvoll; Banken verlangen oft eigene Vollmachten.</li>
<li><strong>Patientenverfügung</strong> (§ 1827 BGB): legt medizinische Wünsche für konkrete Situationen fest.</li>
<li><strong>Betreuungsverfügung:</strong> Wunsch, wer im Falle einer gerichtlichen Betreuung bestellt werden soll.</li>
<li><strong>Ehegattennotvertretung</strong> (§ 1358 BGB): seit 2023 für Gesundheitsangelegenheiten, höchstens sechs Monate – nicht für Finanzen.</li>
<li><strong>Rechtsdienstleistungsgesetz:</strong> Rechtliche Prüfung des Einzelfalls ist Anwälten und Notaren vorbehalten. Vermittler dürfen allgemein informieren und versicherungsbezogen beraten, aber keine Testamente entwerfen.</li></ul>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Bezugsrecht „Ehefrau“</strong> ohne Namen kann nach Scheidung und neuer Heirat zu Streit führen – Namen eintragen.</li>
<li><strong>Kein Bezugsrecht:</strong> Leistung fällt in den Nachlass, Gläubiger und Erbengemeinschaft greifen zu.</li>
<li><strong>Zehn-Jahres-Frist</strong> wird verschenkt, wenn erst kurz vor dem Tod übertragen wird.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Generationengespräche entstehen bei Kunden ab 60 mit Vermögen oder bei Paaren ohne Trauschein. Die drei Fragen „Wer zahlt, wer ist versichert, wer bekommt das Geld?“ zeigen schnell, ob eine Lebensversicherung steuerlich richtig aufgesetzt ist – ein konkreter Mehrwert, den Bankberater selten selbst prüfen.</p>` }
  ],
  lt: { text: 'Kinder haben einen Freibetrag von {0}. Lebensgefährten gehören zur Steuerklasse {1}. Freibeträge gelten für Zuwendungen innerhalb von {2} Jahren. Ehegatten erhalten zusätzlich einen Versorgungsfreibetrag von {3}. Bei einer {4} Gestaltung fällt keine Erbschaftsteuer an. Die Ehegattennotvertretung gilt höchstens {5}.',
    g: [['400.000 €', '500.000 €', '200.000 €'], ['III', 'II', 'I'], ['zehn', 'fünf', 'zwanzig'], ['256.000 €', '100.000 €', '52.000 €'], ['Über-Kreuz-', 'Standard-', 'Nachlass-'], ['sechs Monate', 'ein Jahr', 'drei Monate']] },
  fall: { t: 'Unverheiratetes Paar mit Immobilie', s: `<p>Lisa (38) und Jonas (40) leben seit zwölf Jahren zusammen, nicht verheiratet, ein gemeinsames Kind. Die Wohnung (Kredit 300.000 €) gehört beiden je zur Hälfte. Jonas hat eine Risikolebensversicherung über 300.000 € – er ist Versicherungsnehmer, Lisa ist bezugsberechtigt.</p>`,
    l: `<ul><li><b>Problem:</b> Bei Jonas' Tod wäre die Leistung für Lisa erbschaftsteuerpflichtig: Steuerklasse III, Freibetrag 20.000 €, 280.000 € × 30 % = 84.000 € Steuer.</li><li><b>Lösung:</b> Zwei Verträge über Kreuz – Lisa ist VN und Beitragszahlerin für den Vertrag auf Jonas' Leben und umgekehrt. Dann keine Erbschaftsteuer.</li><li><b>Umstellung:</b> Versicherungsnehmerwechsel beim bestehenden Vertrag prüfen (kann selbst eine Schenkung des Vertragswerts sein, bei Risikoleben meist gering).</li><li><b>Ergänzend:</b> Gegenseitige Vorsorgevollmachten und ein Testament (Notar), sonst erbt Lisa gesetzlich nichts.</li></ul>` },
  quellen: [['§ 16 ErbStG – Freibeträge', 'https://www.gesetze-im-internet.de/erbstg_1974/__16.html'], ['§ 19 ErbStG – Steuersätze', 'https://www.gesetze-im-internet.de/erbstg_1974/__19.html'], ['§ 3 ErbStG – Erwerb von Todes wegen', 'https://www.gesetze-im-internet.de/erbstg_1974/__3.html'], ['§ 1358 BGB – Ehegattennotvertretung', 'https://www.gesetze-im-internet.de/bgb/__1358.html'], ['Rechtsdienstleistungsgesetz', 'https://www.gesetze-im-internet.de/rdg/']]
};

window.F_KARTEN = (window.F_KARTEN || []).concat([
  ['f16a', 16, 3, 'Wie viele Jahre werden je Kind auf die Vorversicherungszeit für die KVdR angerechnet?', 'Pauschal drei Jahre', 'Das hilft vor allem Müttern mit Lücken in der GKV.', ['Ein Jahr', 'Fünf Jahre', 'Gar keine']],
  ['f16b', 16, 3, 'Wie werden Kapitalauszahlungen aus einer Direktversicherung in der KV verbeitragt?', 'Verteilt auf 120 Monate', 'Ein Zehntel pro Jahr gilt als monatlicher Versorgungsbezug.', ['Gar nicht', 'Auf einen Schlag', 'Verteilt auf 60 Monate']],
  ['f16c', 16, 3, 'Ab welchem Alter entfällt in der PKV der gesetzliche 10-%-Zuschlag?', 'Ab 60', 'Er dient bis dahin dem Aufbau zusätzlicher Altersrückstellungen.', ['Ab 50', 'Ab 67', 'Er entfällt nie']],
  ['f16d', 16, 3, 'Wie hoch ist der Zuschuss der Rentenversicherung zum PKV-Beitrag eines Rentners höchstens?', 'Die Hälfte des tatsächlichen PKV-Beitrags', 'Er orientiert sich am halben allgemeinen Beitragssatz plus halben Zusatzbeitrag auf die Rente.', ['Der volle Beitrag', 'Ein Viertel des Beitrags', 'Es gibt keinen Zuschuss']],
  ['f17a', 17, 3, 'Wie hoch ist das Krankengeld 2027 höchstens pro Tag (brutto)?', '148,75 €', '70 % von einem Dreißigstel der BBG der KV (6.375 €).', ['212,50 €', '120,00 €', '177,08 €']],
  ['f17b', 17, 3, 'Was regelt § 172 VVG?', 'Die gesetzliche Definition der Berufsunfähigkeit in der Versicherung', 'Bedingungen legen meist 50 % und sechs Monate fest.', ['Die Pflichtteilsergänzung', 'Das Widerrufsrecht', 'Die Beitragsbemessung']],
  ['f17c', 17, 3, 'Welche Folgen kann eine Verletzung der vorvertraglichen Anzeigepflicht haben?', 'Rücktritt, Kündigung oder rückwirkende Vertragsanpassung – je nach Verschulden', 'Bei Arglist ist auch eine Anfechtung möglich.', ['Nur eine Geldbuße', 'Keine Folgen nach Vertragsschluss', 'Automatische Beitragserhöhung um 10 %']],
  ['f17d', 17, 3, 'Was leistet eine Dread-Disease-Versicherung?', 'Eine Einmalzahlung bei definierten schweren Krankheiten', 'Zum Beispiel Krebs, Herzinfarkt oder Schlaganfall.', ['Eine monatliche BU-Rente', 'Pflegetagegeld', 'Erstattung von Arztkosten']],
  ['f18a', 18, 3, 'Aus welchen Teilen besteht der Eigenanteil im Pflegeheim?', 'Pflegeanteil, Unterkunft und Verpflegung, Investitionskosten, Ausbildungsumlage', 'Nur der Pflegeanteil wird durch Zuschläge gesenkt.', ['Nur aus Pflegekosten', 'Aus Pflegeanteil und Arztkosten', 'Aus Miete und Steuern']],
  ['f18b', 18, 3, 'Wie viel Prozent der Unfälle passieren etwa in der Freizeit?', 'Rund zwei Drittel', 'Dort greift die gesetzliche Unfallversicherung nicht.', ['Ein Zehntel', 'Die Hälfte', 'Fast alle']],
  ['f18c', 18, 3, 'Was ist die Progression in der Unfallversicherung?', 'Eine überproportionale Erhöhung der Leistung bei hohen Invaliditätsgraden', 'Etwa 225 % oder 350 % bei Vollinvalidität.', ['Eine jährliche Beitragssteigerung', 'Eine Wartezeit', 'Ein Selbstbehalt']],
  ['f18d', 18, 3, 'Wie unterscheiden sich Pflegetagegeld und Pflegekostenversicherung?', 'Tagegeld zahlt einen festen Betrag frei verwendbar, die Kostenversicherung erstattet nachgewiesene Kosten', 'Tagegeld ist am verbreitetsten.', ['Gar nicht', 'Tagegeld zahlt nur im Heim', 'Kostenversicherung zahlt eine Rente']],
  ['f19a', 19, 3, 'Wie viel erbt ein Ehegatte bei Gütertrennung neben zwei Kindern?', 'Ein Drittel', 'Alle drei erben zu gleichen Teilen.', ['Die Hälfte', 'Ein Viertel', 'Drei Viertel']],
  ['f19b', 19, 3, 'Was ist ein Vermächtnis?', 'Die Zuwendung eines bestimmten Gegenstands an eine Person, die nicht Erbe wird', 'Der Vermächtnisnehmer hat einen Anspruch gegen die Erben.', ['Ein Testament vor dem Notar', 'Der Pflichtteil', 'Die Ausschlagung']],
  ['f19c', 19, 3, 'Wann beginnt die Zehnjahresfrist für Schenkungen an den Ehegatten bei der Pflichtteilsergänzung?', 'Erst mit Auflösung der Ehe', 'Bei Ehegatten läuft die Frist zu Lebzeiten praktisch nicht.', ['Mit der Schenkung', 'Mit dem Tod', 'Nach fünf Jahren']],
  ['f19d', 19, 3, 'Was ist das Stammesprinzip?', 'Ist ein Erbe vorverstorben, treten seine Abkömmlinge an seine Stelle', 'Enkel erben dann den Anteil ihres verstorbenen Elternteils.', ['Der älteste Sohn erbt alles', 'Ehegatten erben vor Kindern', 'Erben werden nach Alter sortiert']],
  ['f20a', 20, 3, 'Welcher Freibetrag gilt für Enkel, wenn das verbindende Elternteil bereits verstorben ist?', '400.000 €', 'Sonst 200.000 €.', ['200.000 €', '100.000 €', '500.000 €']],
  ['f20b', 20, 3, 'Wie hoch ist der Steuersatz in Klasse I bis 300.000 €?', '11 %', 'Bis 75.000 € 7 %, bis 600.000 € 15 %.', ['7 %', '15 %', '30 %']],
  ['f20c', 20, 3, 'Was regelt § 1827 BGB?', 'Die Patientenverfügung', 'Sie legt medizinische Wünsche für konkrete Situationen fest.', ['Die Vorsorgevollmacht', 'Das Ehegattenerbrecht', 'Die Betreuungsverfügung']],
  ['f20d', 20, 3, 'Was unterscheidet ein unwiderrufliches von einem widerruflichen Bezugsrecht?', 'Beim unwiderruflichen kann der VN den Begünstigten nicht mehr ohne dessen Zustimmung ändern', 'Es schützt den Begünstigten, nimmt dem VN aber Kontrolle.', ['Es gibt keinen Unterschied', 'Das widerrufliche ist steuerfrei', 'Das unwiderrufliche gilt nur für Kinder']]
]);
