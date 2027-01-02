/* Fundament – Fachtexte Lektionen 1–5
   Aufbau je Lektion: teile (Abschnitte), lt (Lückentext), fall (Fallstudie), quellen.
   Eigene Texte auf Basis von Gesetzen und amtlichen Quellen. Stand 15.12.2026. */
window.F_FACH = window.F_FACH || {};

window.F_FACH[1] = {
  min: 12,
  teile: [
    { t: 'Warum es das Schichtenmodell gibt', h: `
<p>Bis 2004 wurden gesetzliche Renten nur mit dem Ertragsanteil besteuert, Beamtenpensionen dagegen voll. Das Bundesverfassungsgericht hat diese Ungleichbehandlung 2002 beanstandet. Der Gesetzgeber hat darauf mit dem <strong>Alterseinkünftegesetz (in Kraft seit 2005)</strong> reagiert und die Altersvorsorge neu geordnet: Maßgeblich ist seitdem nicht mehr, <em>wer</em> anbietet (Rentenversicherung, Versicherer, Bank), sondern <em>wie</em> der Staat ein Produkt in der Anspar- und in der Auszahlphase behandelt.</p>
<p>Das Grundprinzip heißt <strong>nachgelagerte Besteuerung</strong>: Was in der Ansparphase steuerlich entlastet wird, wird im Alter versteuert. Für die Schichten 1 und 2 gilt das vollständig oder fast vollständig, für Schicht 3 nicht – dort zahlt man aus versteuertem Einkommen ein und wird im Alter entsprechend milder besteuert.</p>` },
    { t: 'Die drei Schichten im Vergleich', h: `
<table class="tbl"><thead><tr><th></th><th>Schicht 1</th><th>Schicht 2</th><th>Schicht 3</th></tr></thead><tbody>
<tr><td><b>Beispiele</b></td><td>Gesetzliche Rente, Beamtenversorgung, Versorgungswerke, Basisrente</td><td>Betriebsrente, Riester (Bestand), Altersvorsorgedepot (seit 2027)</td><td>Private Renten- und Lebensversicherung, Fondspolice, Depot</td></tr>
<tr><td><b>Förderung</b></td><td>Sonderausgabenabzug bis zum Höchstbetrag</td><td>Steuer- und SV-Freiheit (bAV) bzw. Zulagen und Sonderausgaben</td><td>keine</td></tr>
<tr><td><b>Besteuerung im Alter</b></td><td>Besteuerungsanteil (2027: 84,5 %), Pensionen voll</td><td>voll (§ 22 Nr. 5 EStG bzw. § 19 EStG)</td><td>Rente: Ertragsanteil; Kapital: Ertrag, ggf. hälftig</td></tr>
<tr><td><b>Flexibilität</b></td><td>keine: nicht vererbbar, nicht beleihbar, nicht kapitalisierbar</td><td>eingeschränkt</td><td>hoch</td></tr>
</tbody></table>
<p>Merksatz: <strong>Je mehr Förderung, desto weniger Flexibilität.</strong> Schicht 1 ist am stärksten gebunden, Schicht 3 am freiesten. Für jeden Kunden stellt sich deshalb nicht die Frage „welches Produkt?“, sondern „welche Mischung?“.</p>` },
    { t: 'Rechengrößen: was sie steuern', h: `
<p>Die Sozialversicherung arbeitet mit Grenzwerten, die jedes Jahr per Verordnung an die Lohnentwicklung angepasst werden. Seit 2025 gibt es keine getrennten Werte mehr für Ost und West.</p>
<ul>
<li><strong>Beitragsbemessungsgrenze (BBG) Rentenversicherung</strong> – 2027: 8.850 € im Monat bzw. 106.200 € im Jahr. Nur Einkommen bis zu dieser Grenze ist beitragspflichtig und baut Rentenansprüche auf. Wer mehr verdient, hat zwangsläufig eine größere Lücke im Verhältnis zum letzten Gehalt.</li>
<li><strong>BBG Kranken- und Pflegeversicherung</strong> – 2027: 6.375 € im Monat. Sie ist außerdem Bezugsgröße für das maximale Krankengeld.</li>
<li><strong>Versicherungspflichtgrenze (JAEG)</strong> – 2027: 84.150 € im Jahr. Erst darüber können Angestellte in die PKV wechseln. Für bereits privat Versicherte gibt es Bestandsgrenzen: 80.550 € (am 31.12.2026 wegen Überschreitens der Grenze in der PKV) und 72.900 € (schon am 31.12.2002 in der PKV).</li>
<li><strong>Bezugsgröße</strong> – 2027: 4.130 € im Monat. An ihr hängen unter anderem der Freibetrag für Betriebsrenten in der Krankenversicherung (1/20, also 206,50 €) und Mindestbeiträge für freiwillig Versicherte.</li>
<li><strong>Durchschnittsentgelt</strong> – 2027 vorläufig 53.452 €. Wer genau so viel verdient, erhält einen Entgeltpunkt.</li>
</ul>` },
    { t: 'Rechenbeispiel', h: `
<div class="bsp"><b>Angestellter, 9.500 € brutto im Monat (114.000 € im Jahr), Jahr 2027</b>
<ul><li>Rentenversicherung: Beitrag nur auf 8.850 € → Entgeltpunkte für das Jahr: 106.200 ÷ 53.452 ≈ 1,99 (Höchstwert).</li>
<li>Kranken- und Pflegeversicherung: Beitrag nur auf 6.375 €.</li>
<li>Jahresgehalt über 84.150 € → Wechsel in die PKV wäre möglich.</li>
<li>Wert dieses Beitragsjahres für die spätere Rente: 1,99 × 42,52 € ≈ 84,60 € Monatsrente (heutiger Rentenwert).</li></ul>
Vergleich: Das Gehalt liegt bei 9.500 €, ein Jahr Arbeit „kauft“ knapp 85 € Rente. Genau diese Relation macht die Lücke bei Gutverdienern sichtbar.</div>` },
    { t: 'Sonderfälle und Fallstricke', h: `
<ul>
<li><strong>Knappschaft:</strong> Für Bergleute gilt eine höhere BBG (2027: 10.900 € im Monat). Sie ist auch die Basis für den Basisrenten-Höchstbetrag (24,7 % von 130.800 € = 32.308 €).</li>
<li><strong>Midijob:</strong> Im Übergangsbereich zahlen Beschäftigte reduzierte Beiträge, erwerben aber volle Rentenansprüche aus dem tatsächlichen Entgelt.</li>
<li><strong>Minijob:</strong> Grundsätzlich rentenversicherungspflichtig mit kleinem Eigenanteil; wer sich befreien lässt, verliert Ansprüche – auch auf die Förderberechtigung über die Rentenversicherung.</li>
<li><strong>Beamte</strong> zahlen keine Beiträge, die Rechengrößen der Rentenversicherung betreffen sie nicht. Wichtig sind für sie Besoldung, Dienstzeit und Beihilfe.</li>
<li><strong>Zahlen ändern sich jedes Jahr.</strong> Im Gespräch immer das Jahr nennen („2027 liegt die BBG bei …“) – das wirkt kompetent und schützt vor Fehlern.</li>
</ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Das Schichtenmodell ist deine <strong>Gesprächslandkarte</strong>. Ein Bankberater kann damit in drei Fragen Ordnung schaffen: Was ist in Schicht 1 vorhanden (Rente oder Pension)? Gibt es etwas in Schicht 2 (Betriebsrente, Zusatzversorgung, Riester)? Was liegt in Schicht 3 (Depot, Versicherungen)? Bei Kunden aus dem öffentlichen Dienst ist Schicht 1 oft gut gefüllt, Schicht 3 dagegen dünn – und die Absicherung bei Dienstunfähigkeit fehlt ganz.</p>` }
  ],
  lt: { text: 'Seit dem {0} gilt das Prinzip der {1} Besteuerung. Beiträge zur Basisrente gehören zur Schicht {2}. Je mehr Förderung ein Produkt erhält, desto {3} ist es. Die BBG der Rentenversicherung liegt 2027 bei {4} im Monat. Wer genau das Durchschnittsentgelt verdient, erhält {5} Entgeltpunkt. Der KV-Freibetrag für Betriebsrenten beträgt 2027 {6}.',
    g: [['Alterseinkünftegesetz 2005', 'Rentenreformgesetz 1992', 'Betriebsrentenstärkungsgesetz'], ['nachgelagerten', 'vorgelagerten', 'pauschalen'], ['1', '2', '3'], ['unflexibler', 'flexibler', 'teurer'], ['8.850 €', '6.375 €', '7.550 €'], ['einen', 'einen halben', 'zwei'], ['206,50 €', '197,75 €', '187,25 €']] },
  fall: { t: 'Kundin mit gemischter Vorsorge', s: `<p>Sabine, 41, Verwaltungsangestellte bei einer Kommune in Bayern, 4.200 € brutto. Sie hat die gesetzliche Rente, eine Zusatzversorgung über die Kommune, einen Riester-Vertrag seit 2011 und ein kleines Fondsdepot. Sie fragt: „Bin ich gut aufgestellt?“</p>`,
    l: `<ul><li><b>Schicht 1:</b> gesetzliche Rente – Höhe aus der Renteninformation ablesen.</li><li><b>Schicht 2:</b> Zusatzversorgung (Pflicht, Punktemodell) und Riester. Beide sind im Alter voll steuerpflichtig und in der KV beitragspflichtig (Riester nicht in der KVdR).</li><li><b>Schicht 3:</b> Depot – flexibel, aber ohne lebenslange Garantie.</li><li><b>Vorgehen:</b> Alle Bausteine netto zusammenrechnen und mit dem Wunscheinkommen vergleichen. Prüfen, ob der Riester-Vertrag in die neue Förderung wechselt oder ins Altersvorsorgedepot übertragen wird.</li><li><b>Lücke außerhalb der Rente:</b> Absicherung bei Berufsunfähigkeit ansprechen – Angestellte im öffentlichen Dienst haben nur die gesetzliche Erwerbsminderungsrente.</li></ul>` },
  quellen: [['Alterseinkünftegesetz – Überblick BMF', 'https://www.bundesfinanzministerium.de'], ['Sozialversicherungsrechengrößen 2027', 'https://www.bundesregierung.de'], ['§ 22 EStG', 'https://www.gesetze-im-internet.de/estg/__22.html']]
};

window.F_FACH[2] = {
  min: 13,
  teile: [
    { t: 'Die Rentenformel Baustein für Baustein', h: `
<p>Jede gesetzliche Rente berechnet sich nach § 64 SGB VI: <strong>Monatsrente = Entgeltpunkte × Zugangsfaktor × Rentenartfaktor × aktueller Rentenwert</strong>.</p>
<ul><li><strong>Entgeltpunkte (EP)</strong> entstehen aus Beitragszeiten: Jahresentgelt geteilt durch das Durchschnittsentgelt. Dazu kommen Punkte aus Kindererziehung, Pflege, Wehr- oder Zivildienst und bewerteten Zeiten wie Ausbildung.</li>
<li><strong>Zugangsfaktor</strong> bildet Früh- oder Spätbeginn ab (0,3 % weniger je Monat früher, 0,5 % mehr je Monat später).</li>
<li><strong>Rentenartfaktor</strong> unterscheidet Rentenarten: Altersrente und volle Erwerbsminderungsrente 1,0, teilweise Erwerbsminderungsrente 0,5, große Witwenrente 0,55.</li>
<li><strong>Aktueller Rentenwert</strong> ist der Eurowert eines Punktes – seit 01.07.2026 42,52 €. Er steigt jährlich zum 1. Juli, gekoppelt an die Lohnentwicklung.</li></ul>` },
    { t: 'Woher Entgeltpunkte kommen', h: `
<ul>
<li><strong>Beitragszeiten aus Beschäftigung:</strong> maximal rund 2 EP pro Jahr wegen der BBG.</li>
<li><strong>Kindererziehungszeiten:</strong> Für ab 1992 geborene Kinder drei Jahre, insgesamt rund 3 EP je Kind. Für vor 1992 geborene Kinder waren es bis 2026 2,5 Jahre; mit der Mütterrente III gibt es seit 2027 einen weiteren halben Punkt (Auszahlung ab 2028 rückwirkend).</li>
<li><strong>Pflege von Angehörigen:</strong> Die Pflegekasse zahlt Beiträge, wenn mindestens Pflegegrad 2 vorliegt und mindestens 10 Stunden an zwei Tagen pro Woche gepflegt wird. Seit 2027 endet das mit der Regelaltersgrenze der Pflegeperson.</li>
<li><strong>Grundrentenzuschlag:</strong> Wer mindestens 33 Jahre Grundrentenzeiten mit niedrigem Verdienst hat, erhält einen Zuschlag – einkommensgeprüft, automatisch.</li>
<li><strong>Versorgungsausgleich:</strong> Bei Scheidung werden die in der Ehe erworbenen Anrechte geteilt. Das kann die Rente deutlich senken oder erhöhen.</li>
</ul>` },
    { t: 'Rechenbeispiel', h: `
<div class="bsp"><b>Angestellter, 38 Entgeltpunkte, Regelaltersrente</b><br>
38 × 1,0 × 1,0 × 42,52 € = <b>1.615,76 € brutto</b> (Stand Rentenwert 2026/27).<br><br>
Zum Vergleich die Standardrente mit 45 Punkten: 45 × 42,52 € = 1.913,40 €. Viele Kunden haben weniger als 45 Punkte – wegen Ausbildung, Teilzeit, Erziehungszeiten oder Phasen mit geringem Verdienst.</div>
<p>Wichtig: Die Renteninformation zeigt eine Hochrechnung ohne künftige Rentenanpassungen und unter der Annahme gleichbleibender Beiträge. Ab 55 kommt jedes dritte Jahr eine ausführlichere Rentenauskunft.</p>` },
    { t: 'Rentenniveau und Haltelinie', h: `
<p>Das <strong>Rentenniveau</strong> (Sicherungsniveau vor Steuern) setzt die Standardrente ins Verhältnis zum Durchschnittsverdienst. Gesetzlich gilt bis 2031 eine Haltelinie von 48 %. Es beschreibt kein individuelles Versorgungsniveau: Wer überdurchschnittlich verdient, erreicht deutlich weniger als 48 % seines letzten Bruttos, weil nur Einkommen bis zur BBG zählt.</p>
<p>Die Alterssicherungskommission hat 2026 Empfehlungen vorgelegt; ein Referentenentwurf existiert seit Ende November 2026, das Kabinett will 2027 entscheiden. Beschlossen ist noch nichts – im Gespräch deshalb immer zwischen geltendem Recht und Plänen unterscheiden.</p>` },
    { t: 'Fallstricke', h: `
<ul>
<li><strong>Brutto ist nicht netto:</strong> Von der Bruttorente gehen Kranken- und Pflegeversicherung und gegebenenfalls Steuern ab – oft 10 bis 20 %.</li>
<li><strong>Lücken im Versicherungsverlauf:</strong> Fehlende Zeiten (z. B. Schule ab 17, Studium, Auslandszeiten) sollten per Kontenklärung geklärt werden – kostenlos über die Rentenversicherung.</li>
<li><strong>Kaufkraft:</strong> Die Rente steigt mit den Löhnen, aber 1.600 € heute sind in 25 Jahren weniger wert. Hochrechnungen immer in heutiger Kaufkraft erklären.</li>
</ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die Renteninformation ist der beste Gesprächsöffner, weil jeder Kunde ab 27 sie jährlich bekommt. Ein Bankberater kann fragen: „Haben Sie Ihre letzte Renteninformation griffbereit? Dann schauen wir in fünf Minuten, was netto übrig bleibt.“ Für dich als Direktionsbeauftragte ist wichtig, dass der Berater die drei Zahlen darin lesen kann: bisher erreichte Rente, Hochrechnung bis zur Regelaltersgrenze und Rente bei voller Erwerbsminderung.</p>` }
  ],
  lt: { text: 'Die Rentenformel steht in {0}. Der Rentenartfaktor der großen Witwenrente beträgt {1}. Der aktuelle Rentenwert liegt seit 01.07.2026 bei {2}. Für ein ab 1992 geborenes Kind gibt es rund {3} Entgeltpunkte. Die Haltelinie sichert ein Rentenniveau von {4} bis 2031. Die Standardrente beruht auf {5} Entgeltpunkten.',
    g: [['§ 64 SGB VI', '§ 35 SGB VI', '§ 22 EStG'], ['0,55', '0,6', '0,25'], ['42,52 €', '40,79 €', '39,32 €'], ['3', '1', '2,5'], ['48 %', '43 %', '53 %'], ['45', '40', '35']] },
  fall: { t: 'Renteninformation richtig lesen', s: `<p>Markus, 52, Industriekaufmann, legt seine Renteninformation vor: bisher erreichte Rente 1.180 €, Hochrechnung bis 67: 1.720 €, volle Erwerbsminderung: 1.540 €. Er sagt: „1.720 € reichen doch.“</p>`,
    l: `<ul><li>Die 1.720 € sind <b>brutto</b> und ohne künftige Anpassungen. Nach KV und PV (rund 12 %) bleiben etwa 1.510 €, je nach Gesamteinkommen geht noch Steuer ab.</li><li>Die Hochrechnung setzt voraus, dass er bis 67 im heutigen Umfang weiterarbeitet. Arbeitslosigkeit oder Teilzeit senken sie.</li><li>Die EM-Rente von 1.540 € zahlt nur bei voller Erwerbsminderung (unter 3 Stunden Arbeit pro Tag). Teilweise Erwerbsminderung bringt nur rund die Hälfte.</li><li>Nächster Schritt: Wunschnettoeinkommen erfragen und Lücke im Rechner ermitteln.</li></ul>` },
  quellen: [['§ 64 SGB VI – Rentenformel', 'https://www.gesetze-im-internet.de/sgb_6/__64.html'], ['§ 70 SGB VI – Entgeltpunkte', 'https://www.gesetze-im-internet.de/sgb_6/__70.html'], ['Deutsche Rentenversicherung – Renteninformation', 'https://www.deutsche-rentenversicherung.de']]
};

window.F_FACH[3] = {
  min: 12,
  teile: [
    { t: 'Altersrenten im Überblick', h: `
<table class="tbl"><thead><tr><th>Rente</th><th>Wartezeit</th><th>Beginn (ab Jahrgang 1964)</th></tr></thead><tbody>
<tr><td>Regelaltersrente</td><td>5 Jahre</td><td>67, ohne Abschlag</td></tr>
<tr><td>Langjährig Versicherte</td><td>35 Jahre</td><td>ab 63 mit 0,3 % Abschlag je Monat (max. 14,4 %)</td></tr>
<tr><td>Besonders langjährig Versicherte</td><td>45 Jahre</td><td>65, ohne Abschlag; früher nicht möglich</td></tr>
<tr><td>Schwerbehinderte Menschen</td><td>35 Jahre</td><td>65 ohne Abschlag, ab 62 mit max. 10,8 %</td></tr>
</tbody></table>
<p>Für Jahrgänge vor 1964 gelten gestaffelte Übergangsregeln. Auf die 45 Jahre zählen Pflichtbeiträge, Kindererziehung bis 10 Jahre, Pflege und Zeiten mit Arbeitslosengeld I (nicht in den letzten zwei Jahren vor Rentenbeginn, außer bei Insolvenz oder Geschäftsaufgabe des Arbeitgebers).</p>` },
    { t: 'Abschläge und Ausgleichszahlungen', h: `
<p>Ein Abschlag gilt <strong>lebenslang</strong> und wirkt auch auf eine spätere Witwenrente. Ab 50 kann man Abschläge mit Sonderzahlungen ganz oder teilweise ausgleichen (§ 187a SGB VI). Die Rentenversicherung berechnet den Betrag auf Antrag. Die Zahlungen sind als Altersvorsorgebeiträge steuerlich absetzbar – für Gutverdiener in den letzten Berufsjahren interessant.</p>
<div class="bsp"><b>Beispiel:</b> Rente 1.615,76 € bei Beginn mit 67. Beginn mit 64 als langjährig Versicherter: 36 Monate × 0,3 % = 10,8 % Abschlag → 1.441,26 €. Die Differenz von rund 175 € fehlt jeden Monat, ein Leben lang.</div>` },
    { t: 'Hinzuverdienst und Aktivrente', h: `
<ul><li>Neben vorgezogenen Altersrenten darf seit 2023 <strong>unbegrenzt</strong> hinzuverdient werden.</li>
<li>Wer nach der Regelaltersgrenze weiterarbeitet, erhält seit 2026 bis 2.000 € Arbeitslohn im Monat steuerfrei (<strong>Aktivrente</strong>). Für Selbstständige und Beamte gilt das nicht.</li>
<li>Wer den Rentenbeginn hinausschiebt, erhält 0,5 % Zuschlag je Monat. Weiterzahlung von Beiträgen nach Rentenbeginn erhöht die Rente ebenfalls.</li></ul>` },
    { t: 'Besteuerung der gesetzlichen Rente', h: `
<p>Der <strong>Besteuerungsanteil</strong> hängt vom Jahr des Rentenbeginns ab: 2027 84,5 %, danach jährlich 0,5 Prozentpunkte mehr bis 100 % für Rentenbeginn 2058. Der steuerfreie Teil wird im Jahr nach Rentenbeginn als fester Eurobetrag festgeschrieben – künftige Rentenerhöhungen sind voll steuerpflichtig.</p>
<div class="bsp"><b>Beispiel:</b> Rentenbeginn 2027, Jahresrente 19.200 €. Steuerfrei bleiben 15,5 % = 2.976 € – dauerhaft als Betrag. Steigt die Rente später auf 21.000 €, sind 18.024 € steuerpflichtig.</div>
<p>Ob tatsächlich Steuer anfällt, hängt vom Gesamteinkommen ab. Nach Abzug von Kranken- und Pflegebeiträgen und Pauschbeträgen bleibt eine Durchschnittsrente allein oft knapp über dem Grundfreibetrag.</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Arbeitslosengeld vor Rentenbeginn</strong> zählt in den letzten zwei Jahren nicht für die 45 Jahre – das überrascht viele.</li>
<li><strong>Rentenbeginn</strong> ist immer der Monatserste nach Erreichen des Alters (Sonderregel bei Geburtstag am 1.).</li>
<li><strong>Antrag nötig:</strong> Renten werden nur auf Antrag gezahlt, idealerweise drei Monate vor Beginn.</li>
<li><strong>Rentenreform:</strong> Der Entwurf vom November 2026 sieht höhere Abschläge bei der Frührente nach 35 Jahren vor. Das ist noch kein Recht – aber ein Argument, Frühstart-Pläne mit privater Vorsorge abzusichern.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>„Ich will früher aufhören“ ist einer der häufigsten Kundenwünsche. Die Antwort ist eine Rechnung: Abschlag ermitteln, Monate bis zur Regelaltersgrenze überbrücken, Ausgleichszahlung oder private Rente prüfen. Damit wird aus einem Wunsch ein konkretes Vorsorgeziel mit Betrag und Datum.</p>` }
  ],
  lt: { text: 'Für Jahrgang 1964 liegt die Regelaltersgrenze bei {0}. Langjährig Versicherte brauchen {1} Versicherungsjahre. Der Abschlag beträgt {2} je Monat. Besonders langjährig Versicherte können mit {3} abschlagsfrei gehen. Bei Rentenbeginn 2027 sind {4} der Rente steuerpflichtig. Abschläge lassen sich ab {5} durch Sonderzahlungen ausgleichen.',
    g: [['67', '66', '65'], ['35', '45', '40'], ['0,3 %', '0,5 %', '0,25 %'], ['65', '63', '64'], ['84,5 %', '84 %', '83,5 %'], ['50', '55', '60']] },
  fall: { t: 'Früher in Rente mit 64?', s: `<p>Thomas, Jahrgang 1964, 40 Versicherungsjahre, erwartete Rente mit 67: 1.800 €. Er möchte mit 64 aufhören und fragt, was das kostet.</p>`,
    l: `<ul><li>Mit 40 Jahren ist er langjährig, aber nicht besonders langjährig versichert. Beginn mit 64 → 36 Monate früher → <b>10,8 % Abschlag</b>.</li><li>Zusätzlich fehlen drei Beitragsjahre: grob 3 × 1 EP × 42,52 € ≈ 128 € weniger (bei Durchschnittsverdienst).</li><li>Rente mit 64 also grob: (1.800 − 128) × 0,892 ≈ 1.491 € – über 300 € weniger als mit 67.</li><li>Optionen: Ausgleichszahlung nach § 187a SGB VI (ab 50, steuerlich absetzbar) oder private Rente als Überbrückung.</li></ul>` },
  quellen: [['§ 36 SGB VI – Langjährig Versicherte', 'https://www.gesetze-im-internet.de/sgb_6/__36.html'], ['§ 38 SGB VI – Besonders langjährig Versicherte', 'https://www.gesetze-im-internet.de/sgb_6/__38.html'], ['§ 187a SGB VI – Ausgleich von Abschlägen', 'https://www.gesetze-im-internet.de/sgb_6/__187a.html'], ['§ 22 EStG', 'https://www.gesetze-im-internet.de/estg/__22.html']]
};

window.F_FACH[4] = {
  min: 13,
  teile: [
    { t: 'Erwerbsminderung: Voraussetzungen', h: `
<p>Die Erwerbsminderungsrente (§ 43 SGB VI) ist die gesetzliche „Berufsunfähigkeitsversicherung“ – allerdings ohne Berufsschutz. Entscheidend ist, wie viele Stunden täglich jemand <strong>irgendeine Tätigkeit auf dem allgemeinen Arbeitsmarkt</strong> ausüben kann:</p>
<ul><li><strong>unter 3 Stunden:</strong> volle Erwerbsminderung</li>
<li><strong>3 bis unter 6 Stunden:</strong> teilweise Erwerbsminderung (halbe Rente). Ist der Teilzeitarbeitsmarkt verschlossen, wird in der Praxis oft trotzdem die volle Rente gezahlt.</li>
<li><strong>6 Stunden und mehr:</strong> keine Rente – auch wenn der eigene Beruf nicht mehr geht.</li></ul>
<p>Versicherungsrechtlich nötig sind 5 Jahre Wartezeit und 3 Jahre Pflichtbeiträge in den letzten 5 Jahren vor Eintritt der Erwerbsminderung. Wer lange selbstständig war oder nicht gearbeitet hat, verliert dadurch oft den Anspruch. Nur für vor dem 02.01.1961 Geborene gibt es noch eine Berufsunfähigkeitsrente mit Berufsschutz.</p>` },
    { t: 'Höhe der EM-Rente', h: `
<p>Damit junge Erwerbsgeminderte nicht leer ausgehen, wird eine <strong>Zurechnungszeit</strong> angerechnet: Man wird so gestellt, als hätte man bis zu einem bestimmten Alter weiter mit dem bisherigen Durchschnitt Beiträge gezahlt – bei Rentenbeginn 2027 bis 66 Jahre und 4 Monate, bis 2031 steigend auf 67. Trotzdem fällt ein Abschlag von bis zu 10,8 % an.</p>
<p>Im Bundesschnitt liegen neue volle EM-Renten deutlich unter 1.200 € brutto. Hinzuverdienst ist begrenzt: bei voller EM 2027 rund 21.680 € im Jahr, bei teilweiser EM mindestens rund 43.370 €. Die Renten werden meist befristet für bis zu drei Jahre bewilligt und müssen dann neu beantragt werden.</p>` },
    { t: 'Hinterbliebenenrenten', h: `
<ul><li><strong>Große Witwenrente:</strong> 55 % der Rente des Verstorbenen (60 % im alten Recht: Ehe vor 2002 und ein Partner vor dem 02.01.1962 geboren). Voraussetzung: Alter von 46 Jahren und 8 Monaten bei einem Todesfall 2027 (bis 2029 steigend auf 47), Erziehung eines Kindes unter 18 oder eigene Erwerbsminderung.</li>
<li><strong>Kleine Witwenrente:</strong> 25 %, höchstens 24 Monate (im alten Recht unbefristet).</li>
<li><strong>Waisenrente:</strong> Halbwaise 10 %, Vollwaise 20 % zuzüglich Zuschlag; bis 18, in Ausbildung bis 27.</li>
<li><strong>Ehe von unter einem Jahr:</strong> In der Regel kein Anspruch (Versorgungsehe), außer bei Unfalltod.</li>
<li><strong>Unverheiratete Partner</strong> erhalten keine Hinterbliebenenrente.</li></ul>` },
    { t: 'Einkommensanrechnung', h: `
<p>Eigenes Einkommen wird auf Witwenrenten angerechnet (§ 97 SGB VI): Vom Nettoeinkommen werden Pauschalen abgezogen (bei Arbeitsentgelt 40 %), dann bleibt ein Freibetrag frei (26,4 × Rentenwert = 1.122,53 € plus 238,11 € je waisenberechtigtem Kind). Was darüber liegt, wird zu 40 % angerechnet. In den ersten drei Monaten (Sterbevierteljahr) gibt es die volle Rente des Verstorbenen ohne Anrechnung.</p>
<div class="bsp"><b>Beispiel:</b> Rente des Verstorbenen 1.800 € → große Witwenrente 990 €. Eigenes Gehalt 3.000 € brutto → pauschal 1.800 € anrechenbar. (1.800 − 1.122,53) × 40 % = 270,99 €. Ausgezahlt werden rund <b>719 €</b>.</div>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>„Ich bin doch über die Rente abgesichert“</strong> stimmt bei Berufsunfähigkeit nicht – es gibt keinen Berufsschutz.</li>
<li><strong>Selbstständige</strong> haben nach wenigen Jahren ohne Pflichtbeiträge oft gar keinen EM-Schutz mehr.</li>
<li><strong>Doppelverdiener-Paare</strong> unterschätzen die Anrechnung: Die Witwenrente fällt umso kleiner aus, je mehr der Hinterbliebene selbst verdient.</li>
<li><strong>Patchwork und Lebensgemeinschaft:</strong> Ohne Trauschein keine gesetzliche Absicherung – privat absichern.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Zwei Zahlen aus der Renteninformation reichen für ein starkes Gespräch: die Rente bei voller Erwerbsminderung und die Witwenrente, die sich daraus ableiten lässt. Bankberater sehen bei Baufinanzierungen die Haushaltsrechnung – dort wird die Lücke sofort konkret.</p>` }
  ],
  lt: { text: 'Volle Erwerbsminderung liegt vor, wenn man weniger als {0} Stunden täglich arbeiten kann. Nötig sind {1} Jahre Pflichtbeiträge in den letzten fünf Jahren. Die große Witwenrente beträgt im neuen Recht {2} der Versichertenrente. Die kleine Witwenrente wird höchstens {3} gezahlt. Eigenes Einkommen über dem Freibetrag wird zu {4} angerechnet. In den ersten {5} gibt es die volle Rente des Verstorbenen.',
    g: [['3', '6', '4'], ['3', '5', '2'], ['55 %', '60 %', '50 %'], ['24 Monate', '12 Monate', '36 Monate'], ['40 %', '50 %', '30 %'], ['drei Monaten', 'sechs Monaten', 'zwölf Monaten']] },
  fall: { t: 'Junge Familie mit Hauskredit', s: `<p>Julia (34) und Daniel (36) sind verheiratet, ein Kind (3). Daniel verdient 4.500 € brutto, Julia 1.800 € in Teilzeit. Baufinanzierung 320.000 €. Daniels Renteninformation zeigt 1.020 € bei voller Erwerbsminderung.</p>`,
    l: `<ul><li><b>Erwerbsminderung Daniel:</b> maximal 1.020 € brutto, nur wenn er keinen Job mehr 3 Stunden täglich schafft. Gegenüber seinem Netto fehlt ein Großteil – BU-Versicherung ist der zentrale Baustein.</li><li><b>Tod Daniel:</b> Julia erhielte die große Witwenrente (Kind unter 18), dazu Halbwaisenrente. Ihr Teilzeitgehalt liegt pauschal unter dem Freibetrag (1.080 € anrechenbar plus Kinderfreibetrag), also keine Kürzung. Trotzdem reicht das nicht für Kredit und Lebenshaltung.</li><li><b>Lösung:</b> Risikolebensversicherung über die Restschuld (fallende Summe) für beide und BU für Daniel und Julia.</li></ul>` },
  quellen: [['§ 43 SGB VI – Erwerbsminderung', 'https://www.gesetze-im-internet.de/sgb_6/__43.html'], ['§ 46 SGB VI – Witwenrente', 'https://www.gesetze-im-internet.de/sgb_6/__46.html'], ['§ 97 SGB VI – Einkommensanrechnung', 'https://www.gesetze-im-internet.de/sgb_6/__97.html']]
};

window.F_FACH[5] = {
  min: 14,
  teile: [
    { t: 'Grundlagen der Beamtenversorgung', h: `
<p>Beamte erhalten keine Rente, sondern eine <strong>Versorgung</strong> nach dem Alimentationsprinzip (Art. 33 Abs. 5 GG): Der Dienstherr sichert den amtsangemessenen Lebensunterhalt auch im Ruhestand. In Bayern regelt das das <strong>Bayerische Beamtenversorgungsgesetz (BayBeamtVG)</strong>; für Bundesbeamte gilt das BeamtVG mit teils abweichenden Werten.</p>
<p>Formel: <strong>Ruhegehalt = ruhegehaltfähige Dienstbezüge × Ruhegehaltssatz</strong>. Ruhegehaltfähig sind vor allem das Grundgehalt der zuletzt erreichten Stufe, der Familienzuschlag (Stufe 1) und bestimmte Amts- und Stellenzulagen. Eine Beförderung wirkt grundsätzlich erst, wenn das Amt mindestens zwei Jahre bekleidet wurde.</p>` },
    { t: 'Ruhegehaltssatz und Dienstzeit', h: `
<ul><li>Je Jahr ruhegehaltfähiger Dienstzeit <strong>1,79375 %</strong>, höchstens <strong>71,75 %</strong> nach 40 Jahren.</li>
<li>Teilzeit zählt anteilig: 10 Jahre mit 50 % ergeben 5 Jahre.</li>
<li>Bestimmte Vordienstzeiten (etwa Ausbildungszeiten oder Zeiten im Angestelltenverhältnis beim öffentlichen Dienst) können ganz oder teilweise berücksichtigt werden – im Einzelfall prüfen.</li>
<li><strong>Mindestversorgung:</strong> 35 % der ruhegehaltfähigen Bezüge oder ein amtsunabhängiger Mindestbetrag, wenn dieser höher ist.</li>
<li><strong>Wartezeit:</strong> 5 Jahre Dienstzeit. Vorher gibt es kein Ruhegehalt (außer nach Dienstunfall); bei Entlassung wird in der gesetzlichen Rentenversicherung nachversichert.</li></ul>` },
    { t: 'Ruhestand und Abschläge in Bayern', h: `
<p>Die Regelaltersgrenze liegt für Jahrgänge ab 1964 bei 67. Auf Antrag ist der Ruhestand ab 64 möglich, für Schwerbehinderte ab 60. Pro Jahr vor 67 fällt ein Versorgungsabschlag von 3,6 % an, höchstens 10,8 %. Wer 45 Dienstjahre erreicht, kann ab 64 abschlagsfrei gehen. Wer dagegen über die Altersgrenze hinaus arbeitet, erhält je vollem Jahr 3,6 % Versorgungsaufschlag. Auch bei Dienstunfähigkeit fällt grundsätzlich ein Abschlag bis 10,8 % an. Für den Vollzugsdienst (z. B. Polizei) gilt eine besondere Altersgrenze von 62, auf Antrag ab 60.</p>
<div class="bsp"><b>Beispiel:</b> Ruhegehaltfähige Bezüge 5.200 €, 35 Dienstjahre. Satz 35 × 1,79375 % = 62,78 % → Ruhegehalt <b>3.264,63 € brutto</b>. Mit 64 auf Antrag (10,8 % Abschlag): 2.912,05 €. Mit 40 Dienstjahren und 67: 71,75 % → 3.731 €.</div>` },
    { t: 'Brutto ist nicht netto – auch nicht bei Pensionen', h: `
<ul><li><strong>Steuer:</strong> Pensionen sind voll steuerpflichtig. Ein Versorgungsfreibetrag mildert das, schmilzt aber für jeden neuen Pensionsjahrgang weiter ab: Bei Beginn 2027 sind es 12,4 %, höchstens 930 €, plus 279 € Zuschlag im Jahr.</li>
<li><strong>Krankenversicherung:</strong> Im Ruhestand steigt die Beihilfe in Bayern auf 70 %, der PKV-Restkostentarif deckt 30 %. Die Beiträge sind einkommensunabhängig und im Alter oft spürbar. Zum 01.01.2027 steigen Beihilfetarife, soweit sie angepasst werden, laut PKV-Verband im Schnitt um 11,4 % (vorläufige Angabe).</li>
<li><strong>Anpassungen:</strong> Pensionen folgen den Besoldungserhöhungen (Bayern: +2,82 % ab 10/2026, +2,0 % ab 09/2027, +1,0 % ab 01/2028).</li>
<li><strong>Ruhensregelungen:</strong> Zusätzliche Renten (z. B. aus früherer Angestelltenzeit) oder Erwerbseinkommen können dazu führen, dass Teile der Pension ruhen. Private Vorsorge wird dagegen <em>nicht</em> angerechnet.</li></ul>` },
    { t: 'Typische Versorgungslücken', h: `
<ul><li>Späte Verbeamtung (z. B. Quereinsteiger, Lehrkräfte mit langer Ausbildung) – die 40 Jahre werden nicht erreicht.</li>
<li>Lange Teilzeit, vor allem in der Familienphase.</li>
<li>Vorzeitiger Ruhestand mit dauerhaftem Abschlag.</li>
<li>Dienstunfähigkeit in jungen Jahren (Lektion 6).</li>
<li>Steigende PKV-Beiträge im Alter.</li></ul>
<p>Für Beamte eignen sich als Ergänzung vor allem private Renten (Schicht 3), die nicht auf die Pension angerechnet werden, sowie das Altersvorsorgedepot – Beamte sind förderberechtigt, wenn sie der Datenweitergabe an die Zulagenstelle zustimmen.</p>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die BBBank hat ihre Wurzeln bei Beamten. Für Bankberater ist der wichtigste Satz: <strong>Die Pension ist brutto – die Krankenversicherung zahlt der Beamte selbst.</strong> Mit der Bezügemitteilung und der Versorgungsauskunft des Dienstherrn (in Bayern über das Landesamt für Finanzen) lässt sich die Lücke in wenigen Minuten berechnen.</p>` }
  ],
  lt: { text: 'Je Dienstjahr erwirbt ein bayerischer Beamter {0} Ruhegehaltssatz. Der Höchstsatz von {1} wird nach 40 Jahren erreicht. Die Wartezeit beträgt {2} Jahre. Der Versorgungsabschlag beträgt {3} je Jahr, höchstens {4}. Mit {5} Dienstjahren ist der Ruhestand ab 64 abschlagsfrei. Im Ruhestand beträgt die Beihilfe in Bayern {6}.',
    g: [['1,79375 %', '1,875 %', '2,0 %'], ['71,75 %', '75 %', '68 %'], ['5', '3', '10'], ['3,6 %', '0,3 %', '4,2 %'], ['10,8 %', '14,4 %', '7,2 %'], ['45', '40', '35'], ['70 %', '50 %', '80 %']] },
  fall: { t: 'Lehrerin mit Teilzeitphasen', s: `<p>Katrin, 45, Gymnasiallehrerin (A13) in Bayern, verbeamtet mit 30. Zehn Jahre Teilzeit mit 50 % wegen ihrer Kinder, sonst Vollzeit. Sie will mit 64 in den Ruhestand. Ruhegehaltfähige Bezüge heute rund 5.900 €.</p>`,
    l: `<ul><li><b>Dienstzeit bis 64:</b> 34 Jahre, davon 10 mit 50 % → 29 ruhegehaltfähige Jahre.</li><li><b>Satz:</b> 29 × 1,79375 % = 52,02 %.</li><li><b>Abschlag:</b> 3 Jahre vor 67 → 10,8 %.</li><li><b>Ruhegehalt (heutige Werte):</b> 5.900 × 52,02 % × 0,892 ≈ 2.738 € brutto, davon gehen PKV-Beitrag und Steuer ab.</li><li><b>Vergleich:</b> Mit 67 und ohne Abschlag wären es rund 3.300 €. Die Lücke zum aktiven Netto ist erheblich – private Rente und Altersvorsorgedepot (mit Kinderzulage) prüfen.</li></ul>` },
  quellen: [['BayBeamtVG – Bayerisches Beamtenversorgungsgesetz', 'https://www.gesetze-bayern.de/Content/Document/BayBeamtVG'], ['Landesamt für Finanzen Bayern – Versorgung', 'https://www.lff.bayern.de'], ['GVBl. Bayern 2026 S. 642 – Anpassung der Bezüge', 'https://www.verkuendung-bayern.de/gvbl/2026-642/']]
};

window.F_KARTEN = (window.F_KARTEN || []).concat([
  ['f01a', 1, 3, 'Welches Gesetz hat 2005 die nachgelagerte Besteuerung eingeführt?', 'Das Alterseinkünftegesetz', 'Auslöser war ein Urteil des Bundesverfassungsgerichts von 2002 zur ungleichen Besteuerung von Renten und Pensionen.', ['Das Rentenreformgesetz 1992', 'Das Betriebsrentenstärkungsgesetz', 'Das Altersvermögensgesetz 2001']],
  ['f01b', 1, 3, 'Wie viele Entgeltpunkte erwirbt jemand 2027 maximal im Jahr?', 'Knapp 2 (106.200 ÷ 53.452 ≈ 1,99)', 'Die BBG begrenzt das beitragspflichtige Entgelt und damit die Punkte.', ['Genau 1', '3', 'Unbegrenzt']],
  ['f01c', 1, 3, 'Woraus ergibt sich der Basisrenten-Höchstbetrag 2027?', '24,7 % der BBG der Knappschaft (130.800 €) = 32.308 €', 'Der Höchstbetrag ist an die knappschaftliche Rentenversicherung gekoppelt.', ['18,6 % der BBG Rente', '25 % des Durchschnittsentgelts', 'Ein fester Betrag von 20.000 €']],
  ['f01d', 1, 3, 'Welche Rechengröße bestimmt den KV-Freibetrag für Betriebsrenten?', 'Die Bezugsgröße (1/20 davon)', '2027: 4.130 € ÷ 20 = 206,50 €.', ['Die JAEG', 'Die BBG Rente', 'Das Durchschnittsentgelt']],
  ['f02a', 2, 3, 'Wie viele Entgeltpunkte gibt es für die Erziehung eines ab 1992 geborenen Kindes?', 'Rund 3 Entgeltpunkte (drei Jahre)', 'Für vor 1992 geborene Kinder gibt es durch die Mütterrente III seit 2027 ebenfalls drei Jahre.', ['1 Entgeltpunkt', '2 Entgeltpunkte', '5 Entgeltpunkte']],
  ['f02b', 2, 3, 'Ab wann gibt es Rentenpunkte für die Pflege von Angehörigen?', 'Ab Pflegegrad 2 und mindestens 10 Stunden an zwei Tagen pro Woche', 'Die Pflegekasse zahlt dann Beiträge an die Rentenversicherung.', ['Ab Pflegegrad 1 ohne Mindeststunden', 'Nur bei Pflegegrad 5', 'Nur bei Pflege im eigenen Haushalt']],
  ['f02c', 2, 3, 'Wie viele Jahre Grundrentenzeiten sind für den Grundrentenzuschlag mindestens nötig?', '33 Jahre', 'Der Zuschlag ist einkommensgeprüft und wird automatisch berechnet.', ['25 Jahre', '35 Jahre', '45 Jahre']],
  ['f02d', 2, 3, 'Was passiert mit Rentenanrechten bei einer Scheidung?', 'Sie werden im Versorgungsausgleich geteilt', 'Die in der Ehe erworbenen Anrechte werden hälftig aufgeteilt.', ['Sie verfallen', 'Sie bleiben vollständig beim Erwerber', 'Sie gehen an die Kinder']],
  ['f03a', 3, 3, 'Ab welchem Alter kann man Rentenabschläge durch Sonderzahlungen ausgleichen?', 'Ab 50 (§ 187a SGB VI)', 'Die Zahlungen sind als Altersvorsorgebeiträge steuerlich absetzbar.', ['Ab 55', 'Ab 60', 'Gar nicht']],
  ['f03b', 3, 3, 'Zählen Zeiten mit Arbeitslosengeld I in den letzten zwei Jahren vor Rentenbeginn für die 45 Jahre?', 'Nein, außer bei Insolvenz oder Geschäftsaufgabe des Arbeitgebers', 'Damit soll eine Frühverrentungswelle über Arbeitslosigkeit verhindert werden.', ['Ja, immer', 'Ja, aber nur zur Hälfte', 'Nur bei Schwerbehinderung']],
  ['f03c', 3, 3, 'Wie wird der steuerfreie Teil der Rente behandelt?', 'Er wird nach dem ersten vollen Rentenjahr als fester Eurobetrag festgeschrieben', 'Spätere Rentenerhöhungen sind deshalb voll steuerpflichtig.', ['Er steigt mit jeder Rentenerhöhung', 'Er wird jährlich neu berechnet', 'Er entfällt nach 10 Jahren']],
  ['f03d', 3, 3, 'Ab wann können schwerbehinderte Menschen (ab Jahrgang 1964) frühestens in Altersrente?', 'Ab 62 mit bis zu 10,8 % Abschlag, ohne Abschlag ab 65', 'Voraussetzung sind 35 Versicherungsjahre.', ['Ab 60 ohne Abschlag', 'Ab 63 ohne Abschlag', 'Ab 65 mit Abschlag']],
  ['f04a', 4, 3, 'Für wen gibt es noch eine gesetzliche Berufsunfähigkeitsrente mit Berufsschutz?', 'Nur für vor dem 02.01.1961 Geborene', 'Alle Jüngeren haben nur die Erwerbsminderungsrente ohne Berufsschutz.', ['Für alle Versicherten', 'Für Beamte', 'Für Selbstständige']],
  ['f04b', 4, 3, 'Was gilt bei einer Ehe, die kürzer als ein Jahr bestand?', 'In der Regel keine Witwenrente (Vermutung einer Versorgungsehe)', 'Ausnahme etwa bei Unfalltod.', ['Volle Witwenrente', 'Halbe Witwenrente', 'Witwenrente nur mit Kind']],
  ['f04c', 4, 3, 'Für wie lange werden EM-Renten meist bewilligt?', 'Befristet, meist für bis zu drei Jahre', 'Danach muss die Rente neu beantragt und geprüft werden.', ['Immer unbefristet', 'Für ein Jahr', 'Bis zum Tod']],
  ['f04d', 4, 3, 'Welche Pauschale wird bei Arbeitsentgelt für die Witwenrenten-Anrechnung abgezogen?', '40 %', 'So wird aus dem Brutto ein pauschales Netto.', ['14 %', '25 %', '50 %']],
  ['f05a', 5, 3, 'Ab wann wirkt eine Beförderung auf die ruhegehaltfähigen Bezüge?', 'Grundsätzlich wenn das Amt mindestens zwei Jahre bekleidet wurde', 'Sonst zählen die Bezüge des vorherigen Amtes.', ['Sofort', 'Nach fünf Jahren', 'Nie']],
  ['f05b', 5, 3, 'Wird eine private Rente auf die Beamtenpension angerechnet?', 'Nein, Ruhensregelungen betreffen gesetzliche Renten und Erwerbseinkommen, nicht private Vorsorge', 'Das macht Schicht 3 für Beamte besonders interessant.', ['Ja, vollständig', 'Ja, zur Hälfte', 'Nur Kapitalauszahlungen']],
  ['f05c', 5, 3, 'Welches Grundprinzip trägt die Beamtenversorgung?', 'Das Alimentationsprinzip (Art. 33 Abs. 5 GG)', 'Der Dienstherr sichert den amtsangemessenen Unterhalt lebenslang.', ['Das Äquivalenzprinzip', 'Das Kapitaldeckungsprinzip', 'Das Subsidiaritätsprinzip']],
  ['f05d', 5, 3, 'Was passiert bei Entlassung eines Beamten vor Ablauf der Wartezeit?', 'Nachversicherung in der gesetzlichen Rentenversicherung', 'Eine Zusatzversorgung wird dabei nicht nachversichert.', ['Anspruch auf halbe Pension', 'Auszahlung einer Abfindung', 'Keinerlei Ansprüche']]
]);
