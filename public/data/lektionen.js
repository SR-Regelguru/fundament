/* Lernplan: 21 Tage Vorbereitung (14.12.2026–03.01.2027) + 9 Tage Einarbeitung (04.01.–15.01.2027, ohne 06.01. und Wochenende)
   praxis: Verweis auf ein Praxis-Element (Route in der App) */
window.F_LEKTIONEN = [
{ nr:1, datum:'2026-12-14', phase:'Vorbereitung', modul:'Grundlagen', titel:'Dein Fundament: Drei Schichten und die Zahlen 2027', min:30,
  praxis:{ route:'#/praxis/antritt', label:'Antritt: Muster-Vorstellung (30 Sekunden) lesen und einmal laut sprechen' },
  impuls:`<p>Jede Vorsorgefrage lässt sich in ein Raster einordnen: das <strong>Drei-Schichten-Modell</strong>. Es sortiert nicht nach Anbieter, sondern danach, wie der Staat fördert und besteuert.</p>
<ul><li><strong>Schicht 1 – Basisversorgung:</strong> gesetzliche Rente, Beamtenversorgung, Versorgungswerke, Basisrente. Beiträge sind bis zum Höchstbetrag absetzbar, Leistungen werden nachgelagert versteuert. Dafür nicht vererbbar und nicht kapitalisierbar.</li>
<li><strong>Schicht 2 – Zusatzversorgung:</strong> betriebliche Altersversorgung, Riester (Bestand) und seit 2027 das Altersvorsorgedepot. Förderung beim Einzahlen, volle Steuer beim Auszahlen.</li>
<li><strong>Schicht 3 – private Vorsorge:</strong> Rentenversicherungen, Lebensversicherungen, Depot. Keine Förderung, dafür flexibel und im Alter günstig besteuert.</li></ul>
<p>Dazu kommen die <strong>Rechengrößen</strong>, die du sicher wissen musst. Für 2027: BBG Rente 8.850 € im Monat, BBG Kranken- und Pflegeversicherung 6.375 €, Versicherungspflichtgrenze 84.150 € im Jahr, Rentenwert 42,52 €, Ø Zusatzbeitrag 2,9 %. Pflege 3,6 %, für Kinderlose 4,5 %.</p>
<p><em>Tipp für dein Auftreten:</em> Wer diese Zahlen ohne Nachschauen nennt, wirkt bei Bankberatern sofort kompetent. Den Spickzettel findest du unter Wissen.</p>` },

{ nr:2, datum:'2026-12-15', phase:'Vorbereitung', modul:'Gesetzliche Rente', titel:'Gesetzliche Rente I: So entsteht die Rente', min:30,
  praxis:{ route:'#/praxis/einwaende/k-rente-reicht', label:'Einwand und Musterantwort lesen: „Die gesetzliche Rente reicht mir.“' },
  impuls:`<p>Die Rentenformel hat vier Teile: <strong>Entgeltpunkte × Zugangsfaktor × Rentenartfaktor × aktueller Rentenwert</strong>.</p>
<ul><li><strong>Entgeltpunkte:</strong> Wer ein Jahr das Durchschnittsentgelt verdient (2027 vorläufig 53.452 €), bekommt einen Punkt. Mehr als rund 2 Punkte im Jahr sind wegen der BBG nicht möglich.</li>
<li><strong>Zugangsfaktor:</strong> 1,0 bei Regelaltersgrenze. Jeder Monat früher kostet 0,3 %, jeder Monat später bringt 0,5 %.</li>
<li><strong>Rentenartfaktor:</strong> 1,0 für Altersrente, 0,55 für die große Witwenrente.</li>
<li><strong>Rentenwert:</strong> seit Juli 2026 42,52 €.</li></ul>
<p>Die <strong>Standardrente</strong> (45 Punkte) liegt bei 1.913,40 € brutto. Die meisten Menschen erreichen weniger. Die Haltelinie sichert ein Rentenniveau von 48 % bis 2031. Was danach kommt, hat die Rentenkommission 2026 vorgeschlagen; ein Gesetz gibt es noch nicht.</p>
<p><em>Im Gespräch:</em> Nicht mit Angst argumentieren, sondern rechnen. Die Renteninformation des Kunden ist die beste Grundlage.</p>` },

{ nr:3, datum:'2026-12-16', phase:'Vorbereitung', modul:'Gesetzliche Rente', titel:'Gesetzliche Rente II: Altersgrenzen, Abschläge, Steuer', min:30,
  praxis:{ route:'#/wissen/rechner/altersgrenze', label:'Rechner: Altersgrenze und Abschlag für Jahrgang 1964 ansehen' },
  impuls:`<p>Für alle ab 1964 Geborenen gilt die <strong>Regelaltersgrenze 67</strong>. Früher geht es nur mit Abschlag oder mit 45 Versicherungsjahren.</p>
<ul><li><strong>Langjährig Versicherte (35 Jahre):</strong> ab 63 mit bis zu 14,4 % Abschlag – lebenslang.</li>
<li><strong>Besonders langjährig Versicherte (45 Jahre):</strong> abschlagsfrei, für Jahrgang 1964 ab 65.</li>
<li><strong>Hinzuverdienst:</strong> neben Altersrenten seit 2023 unbegrenzt.</li>
<li><strong>Aktivrente:</strong> seit 2026 bis 2.000 € Arbeitslohn im Monat steuerfrei, wer nach der Regelaltersgrenze weiterarbeitet.</li></ul>
<p><strong>Steuer:</strong> Wer 2027 in Rente geht, versteuert 84,5 % der Rente. Der steuerfreie Teil wird als Eurobetrag eingefroren, jede Erhöhung ist voll steuerpflichtig. Volle Besteuerung erst ab Rentenbeginn 2058.</p>
<p><strong>Mütterrente III:</strong> seit 2027 ein halber Punkt mehr je vor 1992 geborenem Kind, ausgezahlt ab 2028 rückwirkend.</p>` },

{ nr:4, datum:'2026-12-17', phase:'Vorbereitung', modul:'Gesetzliche Rente', titel:'Erwerbsminderung und Hinterbliebene', min:30,
  praxis:{ route:'#/wissen/rechner/witwe', label:'Rechner: Witwenrente mit Einkommensanrechnung ansehen' },
  impuls:`<p>Die gesetzliche Absicherung bei Krankheit und Tod ist dünner, als viele glauben.</p>
<ul><li><strong>Erwerbsminderung:</strong> Voll nur, wer auf dem allgemeinen Arbeitsmarkt weniger als 3 Stunden täglich arbeiten kann. Kein Berufsschutz für alle, die ab dem 02.01.1961 geboren sind. Voraussetzungen: 5 Jahre Wartezeit, 3 Jahre Pflichtbeiträge in den letzten 5 Jahren.</li>
<li><strong>Zurechnungszeit:</strong> Bei Rentenbeginn 2027 wird so gerechnet, als hätte man bis 66 Jahre und 4 Monate gearbeitet. Abschlag bis 10,8 %.</li>
<li><strong>Witwenrente:</strong> groß 55 %, klein 25 % für höchstens 24 Monate. Eigenes Nettoeinkommen über 1.122,53 € wird zu 40 % angerechnet.</li>
<li><strong>Waisenrente:</strong> bis 18, in Ausbildung bis 27 – meist wenig Geld.</li></ul>
<p><em>Gesprächsanker:</em> „Wissen Sie, was von Ihrer Witwenrente übrig bleibt, wenn Sie selbst weiterarbeiten?“ Der Rechner zeigt es in einer Minute.</p>` },

{ nr:5, datum:'2026-12-18', phase:'Vorbereitung', modul:'Öffentlicher Dienst', titel:'Öffentlicher Dienst I: Beamtenversorgung in Bayern', min:30,
  praxis:{ route:'#/wissen/rechner/beamte', label:'Rechner: Ruhegehalt eines bayerischen Beamten ansehen' },
  impuls:`<p>Die BBBank ist aus einer Beamtenbank entstanden. Beamtenversorgung ist deshalb dein Kernwissen.</p>
<ul><li><strong>Ruhegehalt = ruhegehaltfähige Dienstbezüge × Ruhegehaltssatz.</strong> Je Dienstjahr in Vollzeit 1,79375 %, höchstens 71,75 % nach 40 Jahren. Mindestversorgung 35 %.</li>
<li><strong>Altersgrenze in Bayern:</strong> 67; auf Antrag ab 64, schwerbehindert ab 60. Abschlag 3,6 % pro Jahr, höchstens 10,8 % – dauerhaft.</li>
<li><strong>Wartezeit:</strong> 5 Jahre. Vorher gibt es kein Ruhegehalt (außer Dienstunfall), sondern Nachversicherung in der Rentenversicherung.</li>
<li><strong>Steuer:</strong> Pensionen sind voll steuerpflichtig, abzüglich eines abschmelzenden Versorgungsfreibetrags.</li></ul>
<p><strong>Typische Lücken:</strong> Teilzeit, späte Verbeamtung, Abschläge, Ruhensregelungen mit gesetzlichen Renten und die eigene Krankenversicherung im Alter. Die Pension ist brutto – die PKV kommt noch dazu.</p>` },

{ nr:6, datum:'2026-12-19', phase:'Vorbereitung', modul:'Öffentlicher Dienst', titel:'Öffentlicher Dienst II: Dienstunfähigkeit', min:30,
  praxis:{ route:'#/praxis/schulungen/du', label:'Kurzschulung lesen: „Dienstunfähigkeit – die unterschätzte Lücke“' },
  impuls:`<p>Was bei Dienstunfähigkeit passiert, hängt am <strong>Status</strong>:</p>
<ul><li><strong>Beamter auf Widerruf</strong> (Anwärter, Referendar): Entlassung und Nachversicherung in der Rentenversicherung. Nach Dienstunfall höchstens Unterhaltsbeitrag.</li>
<li><strong>Beamter auf Probe:</strong> bei Krankheit Entlassung und Nachversicherung; nur nach Dienstunfall Unfallruhegehalt.</li>
<li><strong>Beamter auf Lebenszeit:</strong> nach 5 Dienstjahren Ruhegehalt, mindestens 35 % – mit Abschlag.</li></ul>
<p>Die Nachversicherung erfolgt nur in der gesetzlichen Rente, nicht in der Zusatzversorgung. Und dort fehlen oft die Voraussetzungen für eine Erwerbsminderungsrente.</p>
<p><strong>Lösung:</strong> BU-Versicherung mit <strong>echter Dienstunfähigkeitsklausel</strong>: Der Versicherer folgt der Entscheidung des Dienstherrn. Für Polizei, Feuerwehr und Justizvollzug braucht es eine <strong>spezielle</strong> DU-Klausel. Früh abschließen – der Gesundheitszustand bei Antrag zählt.</p>` },

{ nr:7, datum:'2026-12-20', phase:'Vorbereitung', modul:'Öffentlicher Dienst', titel:'Öffentlicher Dienst III: Beihilfe, Hinterbliebene, Tarifbeschäftigte', min:30,
  praxis:{ route:'#/praxis/anlass', label:'Anlass-Matrix: die Anlässe für den öffentlichen Dienst ansehen' },
  impuls:`<p><strong>Beihilfe Bayern:</strong> aktive Beamte 50 %, ab zwei Kindern und in Elternzeit 70 %, Pensionäre 70 %, Ehepartner 70 % (Einkommensgrenze beachten), Kinder 80 %. Den Rest deckt ein PKV-Restkostentarif. Pflege: Beihilfe plus private Pflegepflichtversicherung.</p>
<p><strong>Hinterbliebene:</strong> Witwengeld 55 % des Ruhegehalts. Ein Abschlag des Verstorbenen wirkt fort.</p>
<p><strong>Tarifbeschäftigte</strong> sind keine Beamten: Sie haben die gesetzliche Rente plus eine Pflicht-<strong>Zusatzversorgung</strong> (VBL; bei bayerischen Kommunen die Zusatzversorgungskasse der bayerischen Gemeinden). Punktemodell: Leistung, als würden 4 % des Entgelts eingezahlt; jeder Versorgungspunkt ist 4 € Monatsrente wert. Die Zusatzrente ist im Alter steuer- und beitragspflichtig.</p>
<p><em>Merke:</em> Beamte haben Lücken bei Dienstunfähigkeit und im Alter netto. Tarifbeschäftigte haben die Lücken von Angestellten – plus die Hoffnung, die Zusatzversorgung reiche. Rechne sie gemeinsam aus.</p>` },

{ nr:8, datum:'2026-12-21', phase:'Vorbereitung', modul:'Riester und AVD', titel:'Riester im Bestand: behalten, wechseln oder übertragen?', min:30,
  praxis:{ route:'#/praxis/einwaende/k-riester-kuendigen', label:'Einwand und Musterantwort lesen: „Riester war doch ein Reinfall, ich kündige.“' },
  impuls:`<p>Seit dem 01.01.2027 gibt es keine neuen Riester-Verträge mehr. Millionen Bestandsverträge laufen weiter – und sind jetzt ein riesiger Beratungsanlass.</p>
<p><strong>Was der Bestand ist:</strong> Grundzulage 175 €, Kinderzulage 185 € bzw. 300 €, Sonderausgaben bis 2.100 €, 100 % Beitragsgarantie, Auszahlung ab 62 mit bis zu 30 % Kapital. Leistungen voll steuerpflichtig.</p>
<p><strong>Drei Wege:</strong></p>
<ol><li><strong>Weiterlaufen lassen</strong> – sinnvoll bei hohem Garantiezins und weitgehend bezahlten Kosten.</li>
<li><strong>In die neue Förderung wechseln</strong> – per Erklärung gegenüber dem Anbieter, Vertrag und Konditionen bleiben, bisherige Zulagen müssen nicht zurückgezahlt werden. Alte und neue Förderung lassen sich nicht kombinieren.</li>
<li><strong>Guthaben übertragen</strong> in ein Altersvorsorgedepot oder Garantieprodukt – förderunschädlich, aber nicht umkehrbar.</li></ol>
<p><strong>Niemals einfach kündigen:</strong> Dann gehen Zulagen und Steuervorteile zurück. Das ist der wichtigste Satz für den Bankberater.</p>` },

{ nr:9, datum:'2026-12-22', phase:'Vorbereitung', modul:'Riester und AVD', titel:'Altersvorsorgedepot I: die Förderung', min:30,
  praxis:{ route:'#/wissen/rechner/avd', label:'Rechner: Zulagen im AVD ansehen' },
  impuls:`<p>Seit dem 01.01.2027 gibt es das <strong>Altersvorsorgedepot</strong>. Gesetz: Bundestag 27.03.2026, Bundesrat 08.05.2026.</p>
<ul><li><strong>Grundzulage:</strong> 50 % auf die ersten 360 € Eigenbeitrag, 25 % bis 1.800 €. Maximal 540 € im Jahr.</li>
<li><strong>Kinderzulage:</strong> 1 € je eingezahltem Euro, bis 300 € je Kind. Voll ab 25 € im Monat.</li>
<li><strong>Berufseinsteiger:</strong> einmalig 200 € unter 25.</li>
<li><strong>Mindestbeitrag</strong> 120 € im Jahr. <strong>Sonderausgaben</strong> bis 1.800 € plus Zulagen. <strong>Einzahlung</strong> bis 6.840 € je Vertrag, höchstens zwei Verträge.</li>
<li><strong>Neu förderberechtigt:</strong> unter anderem Selbstständige. Beamte bleiben förderberechtigt.</li></ul>
<p><strong>Steuer:</strong> Nachgelagert – in der Ansparphase keine laufende Besteuerung, die Leistungen aus geförderten Beiträgen sind im Alter voll steuerpflichtig.</p>
<p><em>Die stärkste Botschaft:</em> Kleine Beiträge werden prozentual am stärksten gefördert – 30 € im Monat bringen 180 € Zulage.</p>` },

{ nr:10, datum:'2026-12-23', phase:'Vorbereitung', modul:'Riester und AVD', titel:'Altersvorsorgedepot II: Produkte, Auszahlung, Frühstart-Rente', min:30,
  praxis:{ route:'#/praxis/schulungen/avd', label:'Kurzschulung lesen: „Altersvorsorgedepot in 15 Minuten“' },
  impuls:`<p><strong>Drei Vertragsarten mit gleicher Förderung:</strong></p>
<ul><li><strong>Standarddepot:</strong> zwei Fonds, automatische Umschichtung vor Rentenbeginn (5 Jahre vorher max. 50 %, 2 Jahre vorher max. 30 % im chancenreicheren Fonds), Kostendeckel 1,0 %. Pflichtangebot jedes Anbieters.</li>
<li><strong>Altersvorsorgedepot ohne Garantie:</strong> freie Auswahl aus Fonds, ETFs und bestimmten Staatsanleihen. Kein Kostendeckel.</li>
<li><strong>Garantieprodukt:</strong> 80 % oder 100 % der Beiträge und Zulagen zum Rentenbeginn garantiert.</li></ul>
<p><strong>Auszahlung:</strong> frühestens mit 65 (oder mit Bezug einer gesetzlichen Altersrente), spätestens mit 70. Lebenslange Rente oder Auszahlplan bis mindestens 85, bis zu 30 % Einmalbetrag.</p>
<p><strong>Frühstart-Rente:</strong> Seit 2027 zahlt der Staat für Kinder von 6 bis 18 10 € im Monat in ein Standarddepot. Den Anfang machen die Jahrgänge 2020 und 2021. Ein idealer Anlass für Familiengespräche.</p>
<p><em>Die Rolle der Versicherung:</em> Das Langlebigkeitsrisiko nach 85 deckt nur eine lebenslange Rente ab.</p>` },

{ nr:11, datum:'2026-12-24', phase:'Vorbereitung', modul:'Praxis', titel:'Heiligabend kurz: Wiederholung und Anlass-Matrix', min:15,
  praxis:{ route:'#/praxis/anlass', label:'Anlass-Matrix mit den Einstiegsfragen durchlesen' },
  impuls:`<p>Heute nur 15 Minuten. Wiederhole die fälligen Karten und schau dir die <strong>Anlass-Matrix</strong> an.</p>
<p>Die Grundidee: Bankberater sprechen täglich mit Kunden über Konto, Kredit und Geldanlage. Jeder dieser Kontakte kann ein Vorsorgeanlass sein. Ein guter Direktionsbeauftragter übersetzt Bankanlässe in eine einfache Einstiegsfrage – so leicht, dass der Berater sie wirklich stellt.</p>
<p>Lies die Anlässe mit ihren Einstiegsfragen durch. Frohe Weihnachten!</p>` },

{ nr:12, datum:'2026-12-25', phase:'Vorbereitung', modul:'Riester und AVD', titel:'Union Investment und Württembergische im Vergleich', min:20,
  praxis:{ route:'#/praxis/vergleich', label:'Vergleich und faire Positionierung lesen' },
  impuls:`<p>In Genossenschaftsbanken ist <strong>Union Investment</strong> der Fondspartner. Ihre AVD-Produktfamilie heißt <strong>UniVorsorge</strong> (Basis, Pro, Garantie) und wird über die genossenschaftlichen Banken angeboten. Die <strong>Württembergische</strong> bietet ZukunftsGarant, ZukunftsDepot und ein Online-Standarddepot an.</p>
<p><strong>Die BBBank hat sich öffentlich festgelegt:</strong> Ihr Altersvorsorgedepot kommt von Union Investment – UniVorsorge Basis, dazu eine Variante mit 100 % Kapitalgarantie, seit 02.01.2027 im Online-Banking. Die Württembergische steht auf dieser Seite nur in der Partnerliste. Ob ihre AVD-Produkte über die BBBank vermittelt werden, ist öffentlich nicht erkennbar – das ist deine wichtigste Frage für die ersten Tage.</p>
<p><strong>Faire Positionierung:</strong> Nicht gegen Union arbeiten, sondern ergänzen. Depots sind oft günstiger. Die Versicherung punktet bei Sicherheit (Garantie mit Sicherungsvermögen), lebenslanger Rente mit garantiertem Rentenfaktor und Rentengarantiezeit. Wer Kunden fair beide Wege zeigt, gewinnt das Vertrauen der Berater.</p>` },

{ nr:13, datum:'2026-12-26', phase:'Vorbereitung', modul:'Basisrente und bAV', titel:'Basisrente und Betriebsrente aus Sicht der Beschäftigten', min:30,
  praxis:{ route:'#/wissen/rechner/basis', label:'Rechner: Steuerspielraum Basisrente ansehen' },
  impuls:`<p><strong>Basisrente:</strong> Beiträge 2027 bis 32.308 € absetzbar – aber minus der Beiträge zur gesetzlichen Rente (Arbeitnehmer- und Arbeitgeberanteil). Bei Beamten wird der Höchstbetrag um einen fiktiven Rentenbeitrag von 18,6 % gekürzt. Rente frühestens ab 62, versteuert wie die gesetzliche Rente. Interessant für Gutverdiener und Beamte mit hohem Steuersatz.</p>
<p><strong>Betriebsrente aus Entgeltumwandlung:</strong> Rechtsanspruch bis 4 % der BBG. 2027 sind 8.496 € steuerfrei und 4.248 € sozialabgabenfrei. Arbeitgeber geben 15 % dazu, soweit sie Abgaben sparen. Im Alter voll steuerpflichtig und in der Krankenversicherung beitragspflichtig (Freibetrag 206,50 €).</p>
<p>Firmenkunden betreut die BBBank nicht – aber ihre Privatkunden sind Arbeitnehmer mit Fragen zur eigenen bAV und zur Zusatzversorgung im öffentlichen Dienst.</p>` },

{ nr:14, datum:'2026-12-27', phase:'Vorbereitung', modul:'Private Vorsorge', titel:'Private Vorsorge: Rentenversicherung, Fondspolice, Steuern', min:30,
  praxis:{ route:'#/praxis/einwaende/k-versicherung-teuer', label:'Einwand und Musterantwort lesen: „Rentenversicherungen sind doch viel zu teuer.“' },
  impuls:`<p>Schicht 3 punktet in der <strong>Auszahlphase</strong>:</p>
<ul><li><strong>Lebenslange Rente:</strong> nur der Ertragsanteil ist steuerpflichtig – mit 67 sind es 17 %. Die Erträge der Ansparphase bleiben bei Verrentung unversteuert.</li>
<li><strong>Kapitalauszahlung</strong> (Vertrag ab 2005): Ertrag steuerpflichtig, nach 12 Jahren und ab 62 nur zur Hälfte mit persönlichem Steuersatz. Bei Fondspolicen zusätzlich 15 % Teilfreistellung.</li>
<li><strong>Todesfallleistung:</strong> einkommensteuerfrei.</li>
<li><strong>Krankenversicherung:</strong> In der KVdR sind private Renten beitragsfrei.</li></ul>
<p><strong>Württembergische:</strong> Genius Vorsorge ist eine fondsgebundene Rentenversicherung mit wählbarem Garantieniveau, als Privat- und Basisrente. Über die BBBank gibt es eine Sofortrente gegen Einmalbeitrag.</p>
<p><em>Fair bleiben:</em> Die Steuervorteile sind real, aber die Kosten auch. Vergleiche immer die Effektivkosten.</p>` },

{ nr:15, datum:'2026-12-28', phase:'Vorbereitung', modul:'Private Vorsorge', titel:'Depot oder Rentenversicherung – fair argumentieren', min:30,
  praxis:{ route:'#/praxis/einwaende/b-lieber-depot', label:'Berater-Einwand und Musterantwort lesen: „Wir verkaufen lieber Fondssparpläne.“' },
  impuls:`<p>Die ehrliche Antwort auf „Depot oder Versicherung?“ lautet: <strong>Es kommt auf den Zweck an.</strong></p>
<ul><li><strong>Depot:</strong> meist günstiger, flexibel, renditestark. Aber: Kursrisiko, laufende Besteuerung (außer im Altersvorsorgedepot) und es kann im Alter aufgebraucht werden.</li>
<li><strong>Rentenversicherung:</strong> lebenslange Rente, garantierter Rentenfaktor, Rentengarantiezeit, Garantien und günstige Besteuerung im Alter. Dafür höhere Kosten und weniger Flexibilität.</li></ul>
<p><strong>Für Bankberater</strong> ist die Kombination oft die beste Lösung: eine lebenslange Basis plus ein Depot für Flexibilität. So muss der Berater sich nicht zwischen „seinem“ Fondsgeschäft und dir entscheiden.</p>
<p><em>Rentenfaktor</em> heißt: So viel Monatsrente gibt es garantiert pro 10.000 € Kapital. Das ist ein greifbares Argument, das ein Depot nicht bieten kann.</p>` },

{ nr:16, datum:'2026-12-29', phase:'Vorbereitung', modul:'Steuern und Krankenversicherung', titel:'Steuern und Krankenversicherung im Alter', min:30,
  praxis:{ route:'#/wissen/rechner/rente', label:'Rechner: Nettorente nach Kranken- und Pflegebeitrag ansehen' },
  impuls:`<p>Brutto ist nicht netto – auch im Alter nicht.</p>
<ul><li><strong>KVdR:</strong> Wer in der zweiten Hälfte des Erwerbslebens zu 90 % gesetzlich versichert war, ist pflichtversichert. Auf die gesetzliche Rente zahlt man den halben KV-Beitrag, die Pflege voll.</li>
<li><strong>Betriebsrenten</strong> kosten den vollen KV-Beitrag, mit Freibetrag 206,50 € (2027).</li>
<li><strong>Private Renten</strong> sind in der KVdR beitragsfrei – bei freiwillig Versicherten nicht.</li>
<li><strong>PKV</strong> ist einkommensunabhängig. Beamte erhalten im Ruhestand 70 % Beihilfe, der PKV-Anteil sinkt.</li></ul>
<p><strong>Steuer:</strong> gesetzliche Rente mit Besteuerungsanteil, Pension mit Versorgungsfreibetrag, private Rente mit Ertragsanteil, bAV und geförderte Vorsorge voll. Pflegezusatzrenten sind steuerfrei.</p>` },

{ nr:17, datum:'2026-12-30', phase:'Vorbereitung', modul:'Absicherung', titel:'Absicherung I: Krankheit, BU und DU', min:30,
  praxis:{ route:'#/praxis/einwaende/k-bu-brauche-nicht', label:'Einwand und Musterantwort lesen: „Ich sitze im Büro, mir passiert nichts.“' },
  impuls:`<p><strong>Krankheit:</strong> 6 Wochen Lohnfortzahlung, dann Krankengeld (70 % brutto, max. 90 % netto, bis 78 Wochen). 2027 höchstens 148,75 € brutto am Tag. Neu: Endet das Arbeitsverhältnis während der Krankheit, sinkt das Krankengeld auf 60 % des Nettos (mit Kind 67 %). Beamte erhalten ihre Besoldung weiter.</p>
<p><strong>Berufsunfähigkeit:</strong> Mindestens 50 % für voraussichtlich 6 Monate im zuletzt ausgeübten Beruf. Häufigste Ursache sind <strong>psychische Erkrankungen (rund 32 %)</strong> – Unfälle sind unter 10 %. Das widerlegt „Ich sitze ja nur im Büro“.</p>
<p><strong>Qualitätsmerkmale:</strong> Verzicht auf abstrakte Verweisung, Nachversicherungsgarantie, bei Beamten echte DU-Klausel. Gesundheitsfragen vollständig beantworten.</p>
<p><strong>Alternativen</strong>, wenn BU nicht geht: Grundfähigkeits- oder Dread-Disease-Versicherung.</p>` },

{ nr:18, datum:'2026-12-31', phase:'Vorbereitung', modul:'Absicherung', titel:'Absicherung II: Pflege, Unfall, Todesfall', min:30,
  praxis:{ route:'#/wissen/rechner/pflege', label:'Rechner: Pflegelücke im Heim ansehen' },
  impuls:`<p><strong>Pflege:</strong> Im Heim betrug der Eigenanteil im ersten Jahr im Bundesschnitt 3.364 € im Monat (Juli 2026). Die Pflegekasse senkt den Pflegeanteil mit Zuschlägen von 15 % bis 75 % je nach Dauer. Pflegegeld 2027 unverändert (PG 2–5: 347 bis 990 €). Neu seit 2027: Für neue Anträge gelten höhere Punktschwellen (Pflegegrad 2 ab 30 statt 27, Pflegegrad 3 ab 50 statt 47,5 Punkten), und neu Eingestufte in Pflegegrad 1 erhalten keinen Entlastungsbetrag mehr.</p>
<p><strong>Private Lösungen:</strong> Pflegetagegeld (gefördert als Pflege-Bahr), Pflegekosten- und Pflegerentenversicherung. Leistungen sind steuerfrei. Kinder zahlen Elternunterhalt erst ab 100.000 € Jahreseinkommen – das Vermögen der Eltern wird aber zuerst verbraucht.</p>
<p><strong>Unfall:</strong> Die gesetzliche Unfallversicherung deckt nur Arbeit und Arbeitsweg. Privat: Gliedertaxe und Progression.</p>
<p><strong>Todesfall:</strong> Risikoleben für Familie und Baufinanzierung. Einkommensteuerfrei; Erbschaftsteuer hängt von der Vertragsgestaltung ab – Thema der nächsten Lektionen.</p>` },

{ nr:19, datum:'2027-01-01', phase:'Vorbereitung', modul:'Generationen', titel:'Generationenberatung I: Erbrecht', min:30,
  praxis:{ route:'#/praxis/schulungen/generation', label:'Kurzschulung lesen: „Erbschaft und Lebensversicherung“' },
  impuls:`<p>Rund um Erbschaften wird viel Vermögen bewegt – ein großes Thema für die Generationenberatung.</p>
<ul><li><strong>Gesetzliche Erbfolge:</strong> erst die Kinder (1. Ordnung), dann Eltern und Geschwister (2. Ordnung). Nähere Ordnungen schließen spätere aus.</li>
<li><strong>Ehegatte in Zugewinngemeinschaft:</strong> neben Kindern 1/2, neben Eltern 3/4. Bei Gütertrennung neben ein bis zwei Kindern zu gleichen Teilen.</li>
<li><strong>Pflichtteil:</strong> die Hälfte des gesetzlichen Erbteils als Geldanspruch. Schenkungen zählen 10 Jahre lang abschmelzend mit.</li>
<li><strong>Testament:</strong> komplett handschriftlich und unterschrieben – sonst unwirksam.</li>
<li><strong>Berliner Testament:</strong> beliebt, aber die Kinder-Freibeträge im ersten Erbfall bleiben ungenutzt.</li>
<li><strong>Lebensgefährten</strong> erben gesetzlich nichts.</li></ul>
<p><strong>Wichtig:</strong> Du informierst und zeigst Lösungen wie Liquidität und Versicherungen auf. Die rechtliche Gestaltung im Einzelfall übernehmen Anwalt oder Notar.</p>` },

{ nr:20, datum:'2027-01-02', phase:'Vorbereitung', modul:'Generationen', titel:'Generationenberatung II: Erbschaftsteuer und Lebensversicherung', min:30,
  praxis:{ route:'#/praxis/einwaende/k-erbe-geregelt', label:'Einwand und Musterantwort lesen: „Das regeln meine Kinder später.“' },
  impuls:`<p><strong>Freibeträge</strong> (unverändert seit 2009): Ehegatte 500.000 € (plus Versorgungsfreibetrag 256.000 €), Kind 400.000 €, Enkel 200.000 €, Steuerklasse II und III 20.000 €. Sie gelten alle 10 Jahre neu.</p>
<p><strong>Lebensversicherung im Erbfall:</strong></p>
<ul><li>Leistung an einen Dritten (z. B. Partner bezugsberechtigt): erbschaftsteuerpflichtig, aber außerhalb des Nachlasses und schnell verfügbar.</li>
<li><strong>Über Kreuz:</strong> Der Begünstigte ist selbst Versicherungsnehmer und Beitragszahler – dann keine Erbschaftsteuer. Ideal für Unverheiratete.</li>
<li><strong>Erbschaftsteuerversicherung:</strong> Der Erbe versichert den Erblasser und hat Geld für Steuer und Pflichtteile.</li>
<li>Laufende Rentenversicherung verschenken: Bewertung mit dem Kapitalwert – oft niedrig.</li></ul>
<p><strong>Vorsorgevollmacht und Patientenverfügung</strong> gehören in jedes Generationengespräch. Das Ehegatten-Notvertretungsrecht gilt nur für Gesundheit und höchstens 6 Monate.</p>
<p><strong>Aktuell:</strong> Das Bundesverfassungsgericht hat im Oktober 2026 in zwei Verfahren über die Erbschaftsteuer verhandelt – auch über die persönlichen Freibeträge. Das Urteil wird 2027 erwartet.</p>` },

{ nr:21, datum:'2027-01-03', phase:'Vorbereitung', modul:'Rolle', titel:'Deine Rolle, Regulatorik und Abschlusstest', min:30,
  praxis:{ route:'#/lernen/test/gesamt', label:'Abschlusstest Vorbereitung (30 Fragen, Ziel 80 %)' },
  impuls:`<p>Morgen beginnst du. Deine Aufgabe laut Stellenprofil: <strong>Bankpartner und Berater betreuen, schulen, in Gesprächen begleiten und Vorsorgekonzepte entwickeln</strong> – damit das Neugeschäft wächst.</p>
<p><strong>Regulatorik, die du sicher beherrschen musst:</strong></p>
<ul><li>IDD-Weiterbildung: 15 Stunden pro Jahr – auch für die Berater, die du betreust.</li>
<li>Beratungsdokumentation: Wünsche, Bedürfnisse, Rat und Begründung.</li>
<li>Versicherungsanlageprodukte: Geeignetheitsprüfung mit Nachhaltigkeitspräferenzen, Basisinformationsblatt.</li>
<li>Widerrufsrecht Lebensversicherung: 30 Tage.</li>
<li>Gesundheitsdaten: Einwilligung und Schweigepflichtentbindung.</li></ul>
<p>Mach heute den Abschlusstest und lies die Muster-Vorstellung noch einmal laut. Viel Erfolg morgen!</p>` },

// ---------- Einarbeitung ----------
{ nr:22, datum:'2027-01-04', phase:'Einarbeitung', modul:'Einarbeitung', titel:'Erster Tag: ankommen, zuhören, fragen', min:15,
  praxis:{ route:'#/praxis/einarbeitung', label:'Einarbeitung: Fragenkatalog öffnen' },
  impuls:`<p>Heute zählen drei Dinge: <strong>erster Eindruck, Zuhören, gute Fragen.</strong></p>
<ul><li>Stell dich mit deiner 30-Sekunden-Version vor.</li>
<li>Frag nach Zielen, Prioritäten und dem Einarbeitungsplan.</li>
<li>Kläre: Die BBBank bietet das Altersvorsorgedepot von Union Investment an. Welche Rolle hat dann die Württembergische – Absicherung, lebenslange Renten, Generationen oder auch eigene AVD-Produkte?</li>
<li>Notiere abends unter „Heute gelernt“ drei Erkenntnisse und offene Fragen.</li></ul>
<p>Heute nur 15 Minuten in der App – der Tag ist voll genug.</p>` },

{ nr:23, datum:'2027-01-05', phase:'Einarbeitung', modul:'Württembergische', titel:'Produktwelt der Württembergischen', min:15,
  praxis:{ route:'#/praxis/einarbeitung', label:'Einarbeitung: Fragenkatalog zur Produktwelt öffnen' },
  impuls:`<p>Lerne die Produktwelt so, dass du sie in einem Satz pro Produkt erklären kannst:</p>
<ul><li><strong>Genius Vorsorge:</strong> fondsgebundene Rentenversicherung mit wählbarem Garantieniveau (Privat- und Basisrente).</li>
<li><strong>ZukunftsGarant:</strong> gefördertes Garantieprodukt (80/100 %) mit Wertsicherungsfonds Genius Strategie.</li>
<li><strong>ZukunftsDepot:</strong> gefördert ohne Garantie, über 60 Fonds, Rentengarantiezeit wählbar.</li>
<li><strong>Standarddepot:</strong> online, zwei ETFs, ab 10 € im Monat.</li>
<li><strong>Sofortrente</strong> gegen Einmalbeitrag.</li></ul>
<p>Alles, was du intern lernst (Tarife, Annahmerichtlinien, Prozesse), notierst du in deinem eigenen Glossar – ohne Kunden- oder Betriebsgeheimnisse.</p>` },

{ nr:24, datum:'2027-01-07', phase:'Einarbeitung', modul:'BBBank', titel:'Bankvertrieb in der BBBank', min:15,
  praxis:{ route:'#/praxis/anlass', label:'Anlass-Matrix: Filter „Top für BBBank“ ansehen' },
  impuls:`<p>Die BBBank ist eine <strong>reine Privatkundenbank</strong> mit Wurzeln im öffentlichen Dienst. Ihre Kunden: Beamte, Tarifbeschäftigte und viele andere Privatkunden, bundesweit in über 70 Kompetenzzentren und Filialen.</p>
<p>Die stärksten Anlässe für dich:</p>
<ol><li>Baufinanzierung → Risikoleben und BU mit DU-Klausel</li>
<li>Berufsstart im öffentlichen Dienst → DU-Absicherung und Altersvorsorgedepot</li>
<li>Riester-Bestand → Beratung zu den drei Wegen</li>
<li>Fälligkeit, Erbe, Abfindung → Sofortrente oder Generationenlösung</li>
<li>Ruhestandsplanung → Rentenlücke netto und Pflege</li></ol>` },

{ nr:25, datum:'2027-01-08', phase:'Einarbeitung', modul:'Praxis', titel:'Gesprächsbegleitung: vorher, währenddessen, danach', min:15,
  praxis:{ route:'#/praxis/begleitung', label:'Leitfaden Gesprächsbegleitung durcharbeiten' },
  impuls:`<p>Eine gute Begleitung beginnt <strong>vor</strong> dem Termin: Ziel, Rollen und Unterlagen mit dem Berater klären. Im Gespräch führt der Berater – du ergänzt fachlich. Danach gibst du kurzes, konkretes Feedback.</p>
<p>Die Faustregel: Der Kunde gehört dem Berater. Wenn er nach dem Termin sagt „Mit dir macht das Spaß“, ruft er dich wieder.</p>` },

{ nr:26, datum:'2027-01-11', phase:'Einarbeitung', modul:'Praxis', titel:'Trainer-Werkzeugkasten: 15-Minuten-Impulse halten', min:15,
  praxis:{ route:'#/praxis/schulungen', label:'Eine Kurzschulung lesen – optional mit Stoppuhr laut durchsprechen' },
  impuls:`<p>Bankberater haben wenig Zeit. Eine wirksame Kurzschulung hat <strong>ein Ziel, drei Kernbotschaften, eine Übung und einen Satz zum Mitnehmen</strong>.</p>
<p>Lies heute eine der Kurzschulungen durch. Wenn du magst, sprich sie einmal mit Stoppuhr – Ziel: unter 15 Minuten.</p>` },

{ nr:27, datum:'2027-01-12', phase:'Einarbeitung', modul:'Praxis', titel:'Einwände von Beratern souverän beantworten', min:15,
  praxis:{ route:'#/praxis/einwaende', label:'Drei Berater-Einwände mit Musterantwort lesen' },
  impuls:`<p>Einwände von Beratern sind selten Ablehnung, meist Unsicherheit oder Zeitmangel. Struktur: <strong>verstehen, anerkennen, Nutzen für den Berater zeigen, kleinen nächsten Schritt vereinbaren.</strong></p>` },

{ nr:28, datum:'2027-01-13', phase:'Einarbeitung', modul:'Wiederholung', titel:'Schwachstellen schließen: Fehlerheft', min:15,
  praxis:{ route:'#/lernen/fehlerheft', label:'Fehlerheft durcharbeiten' },
  impuls:`<p>Heute arbeitest du gezielt die Karten durch, die du falsch beantwortet hast. Ziel: das Fehlerheft leeren.</p>` },

{ nr:29, datum:'2027-01-14', phase:'Einarbeitung', modul:'Generationen', titel:'Generationenberatung in der Praxis: Fälle', min:15,
  praxis:{ route:'#/praxis/schulungen/generation', label:'Kurzschulung Generationen noch einmal lesen' },
  impuls:`<p>Fünf typische Fälle aus der Generationenberatung: unverheiratetes Paar mit Hauskredit, Großeltern und Enkel, Berliner Testament, Pflichtteil aus erster Ehe, Witwe mit fälliger Lebensversicherung. Die Fallstudie und die Tabelle im Fachtext zeigen, welchen Teil du übernimmst und welchen Anwalt oder Notar.</p>` },

{ nr:30, datum:'2027-01-15', phase:'Einarbeitung', modul:'Abschluss', titel:'Selbstcheck: bereit für den Außendienst', min:20,
  praxis:{ route:'#/praxis/einarbeitung', label:'Selbstcheck einschätzen und Gesamtprüfung wiederholen' },
  impuls:`<p>Zwei Wochen Einarbeitung sind geschafft. Prüfe ehrlich im <strong>Selbstcheck</strong>, wo du sicher bist und wo nicht. Danach die Gesamtprüfung noch einmal – Ziel 85 %.</p>
<p>Ab jetzt: täglich die fälligen Wiederholungen, und den Zahlen-Spickzettel bei jeder neuen Rechengröße aktualisieren.</p>` }
];
