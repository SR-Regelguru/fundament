/* Praxis-Inhalte: Einwände, Kurzschulungen, Anlass-Matrix, Gesprächsbegleitung, Antritt, Einarbeitung, Vergleich */
window.F_PRAXIS = {

einwaende: [
 // k = Kunde, b = Bankberater
 { id:'k-rente-reicht', wer:'Kunde', titel:'„Die gesetzliche Rente reicht mir.“',
   kern:'Nicht widersprechen – gemeinsam nachrechnen.',
   antwort:'„Das ist gut möglich – und wenn es so ist, ist das eine gute Nachricht. Haben Sie Ihre letzte Renteninformation griffbereit? Dann rechnen wir in fünf Minuten aus, was davon netto übrig bleibt, nach Kranken- und Pflegebeitrag und Steuer. Danach wissen Sie es sicher.“',
   warum:'Zahlen überzeugen mehr als Behauptungen. Die Bruttorente aus der Renteninformation minus rund 11 % KV/PV und Steuer zeigt oft eine Lücke, die der Kunde selbst entdeckt.' },
 { id:'k-riester-kuendigen', wer:'Kunde', titel:'„Riester war doch ein Reinfall, ich kündige.“',
   kern:'Kündigung ist die teuerste Option – ab 2027 gibt es bessere Wege.',
   antwort:'„Ich verstehe den Frust, die Erträge waren bei vielen Verträgen enttäuschend. Bei einer Kündigung müssten Sie aber alle Zulagen und Steuervorteile zurückzahlen. Seit 2027 gibt es drei bessere Wege: weiterlaufen lassen, in die neue Förderung wechseln oder das Guthaben förderunschädlich in ein Altersvorsorgedepot übertragen. Schauen wir uns an, was Ihr Vertrag garantiert?“',
   warum:'Anerkennen, Risiko der Kündigung klar benennen, Alternativen zeigen. Immer Garantiezins, Kosten und Restlaufzeit prüfen.' },
 { id:'k-versicherung-teuer', wer:'Kunde', titel:'„Rentenversicherungen sind viel zu teuer.“',
   kern:'Kosten fair vergleichen – und Leistung gegenüberstellen.',
   antwort:'„Kosten sind ein wichtiger Punkt, deshalb vergleichen wir die Effektivkosten aus dem Basisinformationsblatt. Eine Rentenversicherung kann etwas, das ein Depot nicht kann: Sie zahlt garantiert lebenslang, egal wie alt Sie werden, und im Alter wird nur ein kleiner Teil der Rente versteuert. Ob Ihnen das die Kosten wert ist, entscheiden Sie – ich zeige Ihnen beides nebeneinander.“',
   warum:'Nicht beschönigen. Die Stärke der Versicherung ist die Langlebigkeitsabsicherung und die günstige Besteuerung der Rente.' },
 { id:'k-bu-brauche-nicht', wer:'Kunde', titel:'„Ich sitze im Büro, mir passiert nichts.“',
   kern:'Die häufigste Ursache ist nicht der Unfall, sondern die Psyche.',
   antwort:'„Das denken viele. Tatsächlich sind Unfälle für weniger als zehn Prozent der Berufsunfähigkeitsfälle verantwortlich. Rund ein Drittel geht auf psychische Erkrankungen zurück, danach folgen Rücken und Krebs – das betrifft Büroberufe genauso. Und die gesetzliche Erwerbsminderungsrente zahlt nur, wenn Sie gar keinen Job mehr drei Stunden am Tag schaffen.“',
   warum:'Fakten aus der BU-Statistik (Morgen & Morgen 2026) plus die Lücke der gesetzlichen Absicherung.' },
 { id:'k-beamter-sicher', wer:'Kunde', titel:'„Als Beamter bin ich doch abgesichert.“',
   kern:'Das gilt erst ab Lebenszeit und nach 5 Dienstjahren – und auch dann nur teilweise.',
   antwort:'„Für Beamte auf Lebenszeit mit mehr als fünf Dienstjahren stimmt das teilweise – dann gibt es mindestens 35 Prozent der Bezüge. Als Anwärter oder auf Probe würden Sie bei einer Erkrankung aber entlassen und nur in der Rentenversicherung nachversichert. Genau für diese Zeit gibt es BU-Verträge mit echter Dienstunfähigkeitsklausel – und je jünger und gesünder Sie sind, desto günstiger.“',
   warum:'Statuslogik kennen: Widerruf, Probe, Lebenszeit. Die Lücke ist am Anfang der Laufbahn am größten.' },
 { id:'k-zu-jung', wer:'Kunde', titel:'„Für Altersvorsorge bin ich noch zu jung.“',
   kern:'Zeit ist der stärkste Renditefaktor – und die Förderung ist für kleine Beiträge am höchsten.',
   antwort:'„Gerade jetzt lohnt es sich am meisten. Im Altersvorsorgedepot bekommen Sie auf die ersten 30 Euro im Monat 50 Prozent Zulage, unter 25 einmalig 200 Euro extra. Mit 30 Euro starten und später erhöhen – das tut heute kaum weh.“',
   warum:'Niedrige Einstiegshürde, hohe Förderquote, Berufseinsteigerbonus.' },
 { id:'k-erbe-geregelt', wer:'Kunde', titel:'„Das regeln meine Kinder später.“',
   kern:'Ungeregeltes Erbe kostet Freibeträge, Liquidität und oft Familienfrieden.',
   antwort:'„Das ist verständlich – niemand beschäftigt sich gern damit. Aber wenn nichts geregelt ist, entscheidet das Gesetz, und Freibeträge, die man nur zu Lebzeiten alle zehn Jahre nutzen kann, gehen verloren. Darf ich Ihnen zeigen, welche einfachen Schritte schon viel bewirken – zum Beispiel ein passendes Bezugsrecht oder eine Vorsorgevollmacht? Die rechtliche Gestaltung übernimmt dann Ihr Notar.“',
   warum:'Konkreter, kleiner nächster Schritt statt großer Planung. Grenze nach dem Rechtsdienstleistungsgesetz klar benennen.' },
 { id:'k-pflege-staat', wer:'Kunde', titel:'„Die Pflegeversicherung zahlt doch.“',
   kern:'Sie zahlt einen Teil – der Eigenanteil liegt im Schnitt bei über 3.000 € im Monat.',
   antwort:'„Sie zahlt einen Zuschuss, ja. Im Pflegeheim blieben im ersten Jahr aber im Bundesschnitt rund 3.364 Euro im Monat selbst zu zahlen. Reicht Ihre Rente dafür? Wenn nicht, geht es an das Ersparte – oder an das Haus.“',
   warum:'Zahlen des vdek vom Juli 2026. Die Frage nach der eigenen Rente macht die Lücke greifbar.' },
 { id:'k-keine-zeit', wer:'Kunde', titel:'„Ich habe gerade keine Zeit dafür.“',
   kern:'Termin klein machen und Nutzen konkret.',
   antwort:'„Verstehe ich gut. Wie wäre es mit 20 Minuten, in denen wir nur eine Frage klären: Was hätten Sie im Alter netto? Danach entscheiden Sie, ob Sie weitermachen wollen.“',
   warum:'Zeit begrenzen, ein klares Ergebnis versprechen.' },
 { id:'b-lieber-depot', wer:'Bankberater', titel:'„Wir verkaufen lieber Fondssparpläne.“',
   kern:'Nicht gegen das Depot, sondern ergänzend.',
   antwort:'„Das ist auch richtig – für Vermögensaufbau ist der Fondssparplan stark. Wo das Depot an Grenzen kommt, ist die lebenslange Rente: Ab 85 ist ein Auszahlplan vorbei. Ich schlage vor: Wir nehmen bei Ruhestandskunden beides – Depot für Flexibilität, Rentenbaustein für die lebenslange Basis. Ihr Fondsgeschäft bleibt, und der Kunde ist rundum versorgt.“',
   warum:'Berater nicht in einen Zielkonflikt bringen. Kombination statt Konkurrenz.' },
 { id:'b-keine-zeit', wer:'Bankberater', titel:'„Ich habe keine Zeit für Versicherungsthemen.“',
   kern:'Du sparst ihm Zeit, statt welche zu kosten.',
   antwort:'„Genau deshalb bin ich da. Sie stellen im Gespräch eine einzige Frage, den Rest übernehme ich – Vorbereitung, Rechnung, Nachbereitung. Welche zwei Kunden fallen Ihnen spontan ein, bei denen eine Baufinanzierung oder ein Riester-Vertrag ansteht?“',
   warum:'Arbeitsteilung anbieten und sofort einen kleinen, konkreten Schritt vereinbaren.' },
 { id:'b-kunde-will-nicht', wer:'Bankberater', titel:'„Meine Kunden wollen keine Versicherungen.“',
   kern:'Kunden wollen keine Produkte, aber Sicherheit.',
   antwort:'„Das kenne ich. Kein Kunde will eine Versicherung – aber jeder will wissen, dass die Familie versorgt ist, wenn etwas passiert. Wenn wir über Absicherung der Baufinanzierung sprechen statt über eine Police, verändert sich das Gespräch. Probieren wir es beim nächsten Finanzierungstermin gemeinsam aus?“',
   warum:'Sprache vom Produkt zum Bedürfnis verschieben.' },
 { id:'b-provision', wer:'Bankberater', titel:'„Das bringt mir doch nichts.“',
   kern:'Nutzen für den Berater: Kundenbindung, Zielerreichung, Kompetenz.',
   antwort:'„Für Sie bringt es zweierlei: Kunden, die rundum abgesichert sind, bleiben der Bank treu. Und die Vorsorge zählt bei Ihren Zielen mit. Ich helfe Ihnen dabei, dass es nicht mehr Arbeit wird.“',
   warum:'Konkrete Ziel- und Vergütungsregeln der BBBank in der Einarbeitung klären und dann präzise argumentieren.' },
 { id:'b-zu-kompliziert', wer:'Bankberater', titel:'„Das Altersvorsorgedepot ist mir zu kompliziert.“',
   kern:'Drei Sätze reichen für den Einstieg.',
   antwort:'„Für den Einstieg reichen drei Sätze: Bis 540 Euro Zulage im Jahr. Jedes Kind bis 300 Euro dazu. Und auf die ersten 30 Euro im Monat legt der Staat die Hälfte drauf. Alles Weitere zeige ich Ihnen im Kundengespräch – oder in einer Viertelstunde im Team.“',
   warum:'Komplexität reduzieren, Kurzschulung anbieten.' },
 { id:'b-schon-partner', wer:'Bankberater', titel:'„Wir haben doch schon Union Investment.“',
   kern:'Union und Württembergische ergänzen sich.',
   antwort:'„Union ist bei Fonds ein starker Partner. Die Württembergische ergänzt dort, wo es um Garantien, lebenslange Renten und Absicherung geht – Berufsunfähigkeit, Dienstunfähigkeit, Hinterbliebene, Pflege. Das bietet ein Fondsdepot nicht.“',
   warum:'Positionierung als Ergänzung, nie als Konkurrenz zum Fondspartner der Bank.' },
 { id:'b-schlechte-erfahrung', wer:'Bankberater', titel:'„Mit Versicherern hatten wir schon schlechte Erfahrungen.“',
   kern:'Zuhören, konkret nachfragen, Verlässlichkeit beweisen.',
   antwort:'„Danke, dass Sie das offen sagen. Was ist damals passiert? … Ich kann nicht versprechen, dass nie etwas schiefgeht. Aber ich verspreche Ihnen: Ich bin erreichbar, und ich melde mich innerhalb eines Tages. Messen Sie mich daran.“',
   warum:'Vertrauen entsteht durch eingehaltene kleine Versprechen.' }
],

schulungen: [
 { id:'avd', titel:'Altersvorsorgedepot in 15 Minuten', ziel:'Berater können das AVD in drei Sätzen erklären und erkennen drei Kundengruppen.',
   ablauf:[ ['2 Min','Einstieg','Frage an die Runde: „Wer hat schon einen Kunden mit Riester-Vertrag gehabt, der fragt, was jetzt passiert?“'],
            ['5 Min','Die drei Sätze','Bis 540 € Grundzulage. Bis 300 € je Kind. Die ersten 360 € im Jahr werden zu 50 % gefördert.'],
            ['4 Min','Für wen?','Berufseinsteiger (200 € Bonus), Familien (Kinderzulage), Riester-Bestand (Übertrag förderunschädlich).'],
            ['3 Min','Übung','Jeder rechnet einen Kunden: 50 € im Monat, ein Kind → Zulage? (Lösung: 180 + 60 + 300 = 540 €)'],
            ['1 Min','Merksatz','„Kleiner Beitrag, große Förderung – und nie Riester einfach kündigen.“'] ],
   kern:['Max. 540 € Grundzulage, 300 € je Kind, 200 € Bonus unter 25','Drei Vertragsarten: Standarddepot, Depot ohne Garantie, Garantieprodukt','Auszahlung ab 65, Rente oder Auszahlplan bis mind. 85'] },
 { id:'du', titel:'Dienstunfähigkeit – die unterschätzte Lücke', ziel:'Berater erkennen junge Beamte als wichtigste Zielgruppe für DU-Absicherung.',
   ablauf:[ ['2 Min','Einstieg','„Was passiert mit einer Polizeianwärterin, die nach einem Bandscheibenvorfall dienstunfähig wird?“'],
            ['5 Min','Status-Logik','Widerruf und Probe: Entlassung und Nachversicherung. Lebenszeit: erst nach 5 Jahren Ruhegehalt, mindestens 35 %.'],
            ['4 Min','Lösung','BU mit echter DU-Klausel, für Polizei/Feuerwehr/Justiz spezielle Klausel. Nachversicherungsgarantie bei Verbeamtung auf Lebenszeit.'],
            ['3 Min','Übung','Zu zweit: Einstiegsfrage im Baufinanzierungsgespräch formulieren.'],
            ['1 Min','Merksatz','„Je früher in der Laufbahn, desto größer die Lücke und desto günstiger die Lösung.“'] ],
   kern:['Anwärter und Probebeamte haben bei Krankheit keine Pension','Echte DU-Klausel: Versicherer folgt dem Dienstherrn','Früh abschließen – Gesundheit bei Antrag entscheidet'] },
 { id:'generation', titel:'Erbschaft und Lebensversicherung', ziel:'Berater erkennen Generationenanlässe und kennen die Überkreuz-Gestaltung.',
   ablauf:[ ['2 Min','Einstieg','„Wer hat Kunden, die unverheiratet zusammenleben und gemeinsam finanziert haben?“'],
            ['4 Min','Freibeträge','Ehegatte 500.000 €, Kind 400.000 €, Enkel 200.000 €, Lebensgefährte nur 20.000 € – alle 10 Jahre neu.'],
            ['5 Min','Gestaltung','Bezugsrecht: schnell und am Nachlass vorbei. Über Kreuz: Begünstigter ist Versicherungsnehmer → keine Erbschaftsteuer.'],
            ['3 Min','Übung','Fall: Paar, unverheiratet, 300.000 € Kredit. Welche Lösung? (Zwei Risikoleben über Kreuz)'],
            ['1 Min','Merksatz','„Wer zahlt, wer ist versichert, wer bekommt das Geld? Diese drei Fragen entscheiden über die Steuer.“'] ],
   kern:['Freibeträge kennen und alle 10 Jahre nutzen','Überkreuz-Gestaltung spart Erbschaftsteuer','Rechtliche Gestaltung im Einzelfall: Anwalt oder Notar'] },
 { id:'pflege', titel:'Pflege: Was der Staat nicht zahlt', ziel:'Berater können die Pflegelücke in Zahlen erklären.',
   ablauf:[ ['2 Min','Einstieg','„Was schätzt ihr: Wie viel zahlt man im Pflegeheim selbst?“ – Auflösung: im Bundesschnitt 3.364 € im ersten Jahr.'],
            ['5 Min','Systematik','Pflegegrade, Pflegegeld, Heimleistung, Zuschläge 15–75 %. Unterkunft und Verpflegung bleiben voll beim Bewohner.'],
            ['4 Min','Lösung','Pflegetagegeld, Pflegerente, Pflege-Bahr. Leistungen steuerfrei.'],
            ['3 Min','Übung','Rente 1.800 € netto, Heimkosten 3.364 € – Lücke im Jahr? (rund 18.800 €)'],
            ['1 Min','Merksatz','„Pflege ist das teuerste Risiko im Alter – und das am wenigsten abgesicherte.“'] ],
   kern:['Eigenanteil Ø 3.364 € im ersten Jahr (Juli 2026)','Pflegegeld 2027 unverändert','Private Pflegeleistungen sind steuerfrei'] },
 { id:'riester', titel:'Riester-Bestand: behalten oder übertragen?', ziel:'Berater führen Riester-Kunden strukturiert durch die drei Optionen.',
   ablauf:[ ['2 Min','Einstieg','„Wie viele Riester-Verträge habt ihr im Bestand? Jeder ist 2027 ein Gesprächsanlass.“'],
            ['5 Min','Drei Wege','Weiterlaufen lassen, in die neue Förderung wechseln, Guthaben übertragen. Nie kündigen.'],
            ['4 Min','Prüfkriterien','Garantiezins, Kosten, Restlaufzeit, Risikobereitschaft, Zulagenhöhe bisher vs. neu.'],
            ['3 Min','Übung','Kundin 34, Riester seit 2012, 30 € im Monat: Was bringt die neue Förderung? (Neu: 50 % auf 360 € = 180 €. Alt: 175 € nur bei Mindesteigenbeitrag von 4 % des Vorjahreseinkommens, sonst gekürzt.)'],
            ['1 Min','Merksatz','„Riester-Kunden zuerst anrufen – bevor die Konkurrenz es tut.“'] ],
   kern:['Neuabschluss nur bis 31.12.2026','Übertrag förderunschädlich, aber unumkehrbar','Kündigung kostet Zulagen und Steuervorteile'] }
],

anlass: [
 { anlass:'Baufinanzierung', thema:'Todesfall- und Dienstunfähigkeitsabsicherung', frage:'„Wenn einem von Ihnen etwas passiert – wer zahlt dann die Rate weiter?“', loesung:'Risikoleben (fallende Summe), BU mit DU-Klausel', achtung:'Gesundheitsfragen sorgfältig; über Kreuz bei Unverheirateten', bbbank:true },
 { anlass:'Berufsstart im öffentlichen Dienst', thema:'DU-Absicherung und erste Altersvorsorge', frage:'„Wissen Sie, was als Anwärter bei Dienstunfähigkeit passiert?“', loesung:'BU mit echter DU-Klausel, Altersvorsorgedepot mit 200 € Bonus', achtung:'Spezielle Klausel für Polizei, Feuerwehr, Justizvollzug', bbbank:true },
 { anlass:'Verbeamtung auf Lebenszeit / Beförderung', thema:'BU erhöhen, Altersvorsorge ausbauen', frage:'„Ihr Einkommen ist gestiegen – passt Ihre Absicherung noch?“', loesung:'Nachversicherungsgarantie nutzen, Basisrente oder AVD', achtung:'Fristen der Nachversicherungsgarantie', bbbank:true },
 { anlass:'Riester-Vertrag im Bestand', thema:'Neue Förderung ab 2027', frage:'„Haben Sie schon gehört, was sich 2027 bei Ihrem Riester-Vertrag ändert?“', loesung:'Behalten, Förderwechsel oder Übertrag in ZukunftsGarant/-Depot', achtung:'Garantie und Kosten des Altvertrags prüfen; nicht kündigen', bbbank:true },
 { anlass:'Geburt eines Kindes', thema:'Kinderzulage, Frühstart-Rente, Hinterbliebene', frage:'„Wussten Sie, dass der Staat für Ihr Kind bis zu 300 Euro im Jahr dazugibt?“', loesung:'AVD mit Kinderzulage, Risikoleben, Frühstart-Rente ab 6', achtung:'Kinderzulage beim Elternteil mit Kindergeld', bbbank:false },
 { anlass:'Fällige Lebensversicherung, Erbe, Abfindung', thema:'Lebenslanges Einkommen, Generationen', frage:'„Soll dieses Geld Ihr Einkommen im Ruhestand sichern oder einmal an Ihre Kinder gehen?“', loesung:'Sofortrente, Rentenversicherung mit Rentengarantiezeit, Bezugsrecht', achtung:'Steuer der Kapitalauszahlung; Generationengestaltung mit Anwalt/Notar', bbbank:true },
 { anlass:'Ruhestand in den nächsten 10 Jahren', thema:'Rentenlücke netto, Pflege', frage:'„Was bleibt Ihnen nach Krankenkasse und Steuer von der Rente?“', loesung:'Lückenrechnung, Rentenbaustein, Pflegezusatz', achtung:'KVdR-Status und Besteuerungsanteil klären', bbbank:true },
 { anlass:'Gehaltssprung oder hoher Steuersatz', thema:'Steueroptimierte Vorsorge', frage:'„Möchten Sie, dass ein Teil Ihrer Steuer in Ihre Altersvorsorge fließt?“', loesung:'Basisrente, bAV, AVD', achtung:'Höchstbetrag minus GRV-Beiträge; bei Beamten Kürzung', bbbank:false },
 { anlass:'Unverheiratetes Paar', thema:'Absicherung des Partners, Erbschaftsteuer', frage:'„Wussten Sie, dass Lebenspartner ohne Trauschein gesetzlich nichts erben?“', loesung:'Risikoleben über Kreuz, Testament (Notar)', achtung:'Steuerklasse III: 20.000 € Freibetrag', bbbank:false },
 { anlass:'Kunde 60+ mit Vermögen', thema:'Pflege, Vollmachten, Nachfolge', frage:'„Wer kümmert sich um Ihre Finanzen, wenn Sie es einmal nicht können?“', loesung:'Vorsorgevollmacht, Pflegezusatz, Generationenvertrag', achtung:'Rechtsdienstleistungsgrenze beachten', bbbank:false },
 { anlass:'Teilzeit oder Elternzeit', thema:'Rentenlücke durch geringere Anwartschaften', frage:'„Wissen Sie, wie sich die Teilzeit auf Ihre Pension oder Rente auswirkt?“', loesung:'AVD mit Kinderzulage, Ausbau privater Vorsorge', achtung:'Bei Beamten: Ruhegehaltssatz nach Dienstzeitanteil', bbbank:false },
 { anlass:'Tarifbeschäftigte im öffentlichen Dienst', thema:'Zusatzversorgung realistisch einschätzen', frage:'„Haben Sie Ihre Mitteilung der Zusatzversorgungskasse schon einmal mit Ihrer Rentenlücke verglichen?“', loesung:'Lückenrechnung inkl. Zusatzrente, AVD, private Rente', achtung:'Zusatzrente ist steuer- und KV-pflichtig', bbbank:true }
],

begleitung: [
 { phase:'Vorher (mit dem Berater, 10 Minuten)', punkte:['Ziel des Termins: Was soll der Kunde am Ende wissen oder entscheiden?','Rollen: Der Berater führt, du ergänzt fachlich. Wann übernimmst du?','Unterlagen: Renteninformation, Bezügemitteilung, bestehende Verträge, Gesundheitsfragen vorab ankündigen','Kundeninfos: Familie, Beruf, Status (Beamter?), Anlass','Ein gemeinsamer Einstiegssatz'] },
 { phase:'Im Gespräch', punkte:['Berater eröffnet und stellt dich vor (Nutzen für den Kunden, nicht dein Titel)','Bedarf vor Produkt: Fragen, zuhören, zusammenfassen','Rechnen statt behaupten: Lücke gemeinsam ermitteln','Höchstens zwei Lösungen zeigen, Entscheidung beim Kunden lassen','Dokumentation sauber: Wünsche, Bedürfnisse, Rat und Begründung','Nächsten Schritt mit Datum vereinbaren'] },
 { phase:'Danach (mit dem Berater, 5 Minuten)', punkte:['Was lief gut? (konkret, ein Beispiel)','Was nimmt der Berater mit? (eine Sache, nicht zehn)','Aufgabenverteilung: Wer macht was bis wann?','Nächste Begleitung oder nächster Kunde vereinbaren','Kurze Notiz in „Heute gelernt“'] },
 { phase:'Feedback-Formel', punkte:['Situation: „Als der Kunde nach den Kosten fragte …“','Verhalten: „… hast du die Effektivkosten direkt gezeigt …“','Wirkung: „… und er hat sofort Vertrauen gefasst.“','Nach vorne: „Beim nächsten Mal könntest du noch …“'] }
],

antritt: {
 prinzipien:[
  'Nutzen vor Titel: Bankberater interessiert, was du ihnen abnimmst, nicht deine Funktionsbezeichnung.',
  'Zuerst zuhören: Im ersten Termin mehr fragen als erzählen. Ziel: verstehen, wie das Team arbeitet.',
  'Ein Versprechen geben, das du sicher hältst – z. B. „Rückmeldung innerhalb eines Arbeitstags“.',
  'Respekt vor der Bankkultur: Die Bank führt ihre Kunden. Du unterstützt.',
  'Kompetenz zeigen, nicht vorführen: eine Zahl, ein Beispiel, ein konkreter Nutzen.',
  'Name, Gesicht, Erreichbarkeit: Visitenkarte, Mobilnummer, feste Sprechzeiten.'
 ],
 pitches:[
  { id:'30s', titel:'30 Sekunden (Flur, Telefon, Teamrunde)', muster:'Guten Morgen, ich bin Vincenzo Amoro, ab sofort Ihr Ansprechpartner der Württembergischen für Vorsorge und Absicherung. Ich komme selbst aus der Bank – Ausbildung und fast zehn Jahre Deutsche Bank, zuletzt in einer Genossenschaftsbank – und weiß, wie wenig Zeit im Beratungsalltag bleibt. Mein Angebot: Sie stellen Ihrem Kunden eine Frage, ich übernehme Vorbereitung, Rechnung und Nachbereitung. Sie erreichen mich unter meiner Mobilnummer, und Sie bekommen innerhalb eines Arbeitstags eine Rückmeldung.' },
  { id:'2min', titel:'2 Minuten (Teamrunde, Filialleitung)', muster:'Guten Morgen und danke, dass ich heute dabei sein darf. Mein Name ist Vincenzo Amoro, ich bin seit Januar Direktionsbeauftragter der Württembergischen für die BBBank. Ich habe bei der Deutschen Bank gelernt, dort fast zehn Jahre gearbeitet, unter anderem in der Leitung im Private Banking, bin Bankfachwirt und habe zuletzt in einer Genossenschaftsbank beraten und als Trainer Bankberater geschult. Ich kenne Ihren Alltag also von Ihrer Seite des Schreibtischs.\n\nWarum Vorsorge? Weil hier die Fragen liegen, die Ihre Kunden nachts wachhalten: Reicht das Geld im Alter? Was passiert, wenn ich krank werde? Ist meine Familie versorgt? Gerade bei Kunden aus dem öffentlichen Dienst gibt es Lücken, die viele nicht kennen – etwa bei Dienstunfähigkeit in den ersten Berufsjahren.\n\nWas kann ich für Sie tun? Drei Dinge: kurze Schulungen zu dem, was gerade ansteht, Begleitung bei Kundengesprächen, wenn es komplex wird, und schnelle Antworten, wenn Sie eine Frage haben. 2027 stehen zwei große Themen an: das neue Altersvorsorgedepot und die Millionen Riester-Verträge, deren Inhaber jetzt Fragen haben.\n\nMeine Bitte zum Start: Nennen Sie mir zwei Kunden, bei denen wir in den nächsten Wochen gemeinsam beginnen. Ich bereite alles vor.' },
  { id:'5min', titel:'5 Minuten (Regionalleitung, Vorstandstermin)', muster:'Vielen Dank für den Termin. Ich möchte Ihnen in fünf Minuten zeigen, wie ich die Zusammenarbeit angehen will, und Sie um Ihre Sicht bitten.\n\nZur Ausgangslage: Die BBBank hat eine starke Zielgruppe im öffentlichen Dienst – Beamte, Tarifbeschäftigte, Versorgungsempfänger. Diese Kunden haben spezifische Lücken: Dienstunfähigkeit in den ersten Jahren, Krankenversicherung im Ruhestand, Teilzeitphasen und Pflege. Gleichzeitig liegen bei vielen Kunden bestehende Riester-Verträge, die 2027 neu bewertet werden müssen.\n\nDie Chancen für 2027 sehe ich in vier Feldern: erstens das Altersvorsorgedepot mit Familien und Berufseinsteigern, zweitens die Beratung des Riester-Bestands, drittens die Absicherung bei Berufsstart und Baufinanzierung, viertens Generationen- und Ruhestandsthemen bei Kunden ab 55.\n\nMein Vorgehen in den ersten 90 Tagen: Im ersten Monat verstehe ich Ihre Organisation, Ihre Ziele und Prozesse. Im zweiten Monat besuche ich die Standorte, beginne mit Begleitungen und lerne die Berater kennen. Im dritten Monat starten regelmäßige Kurzschulungen und ein gemeinsamer Themenkalender.\n\nWas ich von Ihnen brauche: einen festen Ansprechpartner, Zugang zu den Teamrunden und Ihre Unterstützung, wenn es um Prioritäten geht.\n\nUnd wie messen wir Erfolg? Ich schlage vor: Anzahl der Begleitungen und Schulungen, Neugeschäft und Ihre Zufriedenheit – die wir nach drei Monaten gemeinsam besprechen. Was ist Ihnen besonders wichtig?' },
  { id:'nutzen', titel:'Nutzenversprechen in einem Satz', muster:'Ich helfe Ihren Beratern, Kunden aus dem öffentlichen Dienst so zu Vorsorge und Absicherung zu beraten, dass die Kunden ruhiger schlafen und die Berater dabei Zeit sparen und ihre Ziele erreichen.' }
 ],
 fragen:[
  'Was läuft im Vorsorgegeschäft heute schon gut – was soll anders werden?',
  'Welche Kundengruppen sind für euch am wichtigsten?',
  'Wie arbeiten Berater und Partner hier zusammen? Was hat in der Vergangenheit gut funktioniert, was nicht?',
  'Welche Ziele habt ihr für 2027 im Bereich Vorsorge und Absicherung?',
  'Wie möchtet ihr, dass ich mich in Termine einbringe?',
  'Was soll ich unbedingt vermeiden?'
 ],
 dos:['Pünktlich, vorbereitet, Namen merken','Notizen machen und zeitnah nachfassen','Erfolge der Berater sichtbar machen','Eigene Fehler offen zugeben'],
 donts:['Mit Produkten einsteigen','Über frühere Partner oder Kollegen schlecht reden','Zu viele Folien, zu viel Fachsprache','Versprechen, die du nicht selbst einlösen kannst']
},

einarbeitung: {
 plan:[
  { tag:'Mo 04.01.', fokus:'Ankommen, Organisation, Ansprechpartner kennenlernen, Einarbeitungsplan klären' },
  { tag:'Di 05.01.', fokus:'Produktwelt Leben: Genius, ZukunftsGarant/-Depot, Standarddepot, BU' },
  { tag:'Mi 06.01.', fokus:'Feiertag (Heilige Drei Könige) – frei' },
  { tag:'Do 07.01.', fokus:'Bankkooperation BBBank: Prozesse, Ansprechpartner, Ziele' },
  { tag:'Fr 08.01.', fokus:'Systeme, Angebotsprogramme, Antragsprozess, Dokumentation' },
  { tag:'Mo 11.01.', fokus:'Schulungsformate und digitale Medien kennenlernen' },
  { tag:'Di 12.01.', fokus:'Hospitation bei erfahrenen Direktionsbeauftragten' },
  { tag:'Mi 13.01.', fokus:'Annahmerichtlinien BU/DU, Gesundheitsfragen, Risikoprüfung' },
  { tag:'Do 14.01.', fokus:'Generationen- und Vermögensthemen, Netzwerk Anwalt/Notar/Steuer' },
  { tag:'Fr 15.01.', fokus:'Selbstcheck, offene Fragen, Planung erste Wochen im Außendienst' }
 ],
 fragen:[
  { an:'Führungskraft', fragen:['Woran wird mein Erfolg in den ersten 6 Monaten gemessen?','Welche Filialen und Berater sind für den Start besonders wichtig?','Wie sieht die Zusammenarbeit mit der Regionalleitung der BBBank aus?','Welche Freiheiten habe ich bei Schulungsformaten?'] },
  { an:'Kollegen im Außendienst', fragen:['Was hättest du in deinen ersten Wochen gern gewusst?','Welche Kurzschulungen kommen bei Bankberatern am besten an?','Welche Einwände hörst du am häufigsten?'] },
  { an:'Innendienst', fragen:['Wie läuft ein Antrag vom Angebot bis zur Police?','Wo finde ich aktuelle Tarife, Annahmerichtlinien und Unterlagen?','Wer hilft bei Risikovoranfragen?'] },
  { an:'BBBank', fragen:['Welche AVD-Produkte bietet die BBBank ab 2027 an?','Wie werden Vorsorgethemen in der Bank heute angestoßen?','Welche Kundengruppen haben Vorrang?'] }
 ],
 selbstcheck:[
  'Ich kann die Rechengrößen 2027 ohne Nachschauen nennen.',
  'Ich kann die Beamtenversorgung in Bayern in 2 Minuten erklären.',
  'Ich kann die DU-Lücke nach Status erklären und eine Lösung zeigen.',
  'Ich kann das Altersvorsorgedepot in drei Sätzen erklären.',
  'Ich kenne die drei Wege für Riester-Bestandskunden.',
  'Ich kann die AVD-Produkte der Württembergischen und von Union Investment fair vergleichen.',
  'Ich kann die Überkreuz-Gestaltung und die Freibeträge erklären.',
  'Ich kenne meine Grenze nach dem Rechtsdienstleistungsgesetz.',
  'Ich kann eine 15-Minuten-Kurzschulung frei halten.',
  'Ich kenne den Antragsprozess und meine Ansprechpartner im Innendienst.',
  'Ich habe meine 2-Minuten-Vorstellung mehrfach laut geübt.',
  'Ich weiß, welche Filialen und Berater ich als Erstes besuche.'
 ]
},

vergleich: {
 stand:'Stand 13.12.2026 – vor Gesprächen immer aktuelle Basisinformationsblätter prüfen',
 spalten:['Union Investment (UniVorsorge)','Württembergische'],
 zeilen:[
  ['Standarddepot','UniVorsorge Basis: aktive Aktien- und Renten-ETFs, Effektivkosten ca. 0,65 % (Angabe Union)','Standarddepot: Welt-Aktien-ETF + Geldmarktfonds, ab 10 €/Monat, nur online, Rentengarantiezeit fest 10 Jahre'],
  ['Ohne Garantie','UniVorsorge Pro: aktiv gemanagtes Welt-Aktienportfolio, Ablaufmanagement ab 10 Jahren vor Rentenbeginn; Effektivkosten 1,50 % laut Auskunft an Vergleichsportale','ZukunftsDepot: über 60 Fonds, bis zu 10 gleichzeitig, Fondsbaskets, wählbares Umschichten vor Rentenbeginn, Rentengarantiezeit 0/10/20 Jahre'],
  ['Mit Garantie','UniVorsorge Garantie: 100 % auf Beiträge und Zulagen, ausgewogenes Portfolio; Effektivkosten 1,50 % laut Auskunft','ZukunftsGarant: 80 % oder 100 %, Sicherungsguthaben + Wertsicherungsfonds Genius Strategie + Fonds; Garantieplan und Ablaufmanagement'],
  ['Vertrieb','Exklusiv über genossenschaftliche Banken, ohne Ausgabeaufschlag','Mit Beratung (Garant, Depot), Standarddepot online'],
  ['Auszahlung','Nach Gesetz: ab 65, Rente oder Auszahlplan bis mind. 85, bis 30 % Kapital','Lebenslange Rente mit garantierter Mindestrente und Rentenfaktor oder Auszahlplan bis mind. 85; Rentengarantiezeit'],
  ['Riester-Übertrag','Übertrag aus UniProfiRente ins UniVorsorge möglich','Eingehender Übertrag ohne Gebühren der Württembergischen'],
  ['Stärke','Fondskompetenz, Bekanntheit in Genossenschaftsbanken, günstiges Standardprodukt','Garantie mit Sicherungsvermögen, lebenslange Rente, Kombination mit Absicherung (BU/DU, Hinterbliebene, Pflege)']
 ],
 fair:[
  'Für renditeorientierte Kunden mit langem Horizont ist ein günstiges Depot oft die bessere Wahl – sag das offen.',
  'Für sicherheitsorientierte Kunden (häufig im öffentlichen Dienst) und für alle, die lebenslanges Einkommen wollen, ist die Versicherungslösung stark.',
  'Union und Württembergische ergänzen sich: Fondsvermögen hier, lebenslange Rente und Absicherung dort.',
  'Bei der BBBank vor dem ersten Termin klären, welche AVD-Produkte die Bank tatsächlich anbietet.'
 ]
}
};
