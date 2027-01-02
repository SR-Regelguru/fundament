/* Fundament – Fachtexte Lektionen 21–25 */
window.F_FACH = window.F_FACH || {};

window.F_FACH[21] = {
  min: 13,
  teile: [
    { t: 'Rollen im Bankvertrieb', h: `
<p>Im Bankkanal arbeiten mehrere Rollen zusammen: Die <strong>Bank</strong> ist als Versicherungsvermittler tätig und im Vermittlerregister der IHK eingetragen; ihre <strong>Bankberater</strong> führen die Kundengespräche. Der <strong>Direktionsbeauftragte</strong> ist Angestellter des Versicherers und betreut die Bank: Er schult, begleitet Gespräche, unterstützt bei Konzepten und sorgt für reibungslose Prozesse. Dahinter stehen Innendienst, Spezialisten und Produktmanagement des Versicherers.</p>
<p>Die Rollen haben Folgen für die Haftung: Für die Beratung des Kunden ist der Vermittler (die Bank) verantwortlich, für Produkt und Vertrag der Versicherer. Wenn du im Gespräch berätst, gelten die Beratungspflichten auch für dich.</p>` },
    { t: 'Beratungs- und Dokumentationspflichten', h: `
<ul><li><strong>Statusinformation:</strong> Beim ersten Kontakt erfährt der Kunde, wer ihn berät und in welcher Eigenschaft (Vertreter, Makler).</li>
<li><strong>Beratungspflicht</strong> (§§ 6 und 61 VVG): Wünsche und Bedürfnisse erfragen, beraten und die Gründe für den Rat angeben – angemessen zur Komplexität des Produkts.</li>
<li><strong>Dokumentation:</strong> vor Vertragsschluss in Textform an den Kunden.</li>
<li><strong>Beratungsverzicht</strong> nur durch eine gesonderte schriftliche Erklärung des Kunden mit Hinweis auf die Nachteile.</li>
<li><strong>Versicherungsanlageprodukte</strong> (z. B. Fondspolicen): zusätzlich Geeignetheitsprüfung mit Kenntnissen, Erfahrungen, finanziellen Verhältnissen, Anlagezielen, Risikobereitschaft und <strong>Nachhaltigkeitspräferenzen</strong>.</li>
<li><strong>Basisinformationsblatt:</strong> rechtzeitig vor Vertragsschluss aushändigen.</li></ul>` },
    { t: 'Weiterbildung, Widerruf, Provisionen', h: `
<ul><li><strong>IDD-Weiterbildung:</strong> 15 Stunden pro Jahr (§ 34d Abs. 9 GewO) für alle, die unmittelbar am Vertrieb mitwirken – auch die Bankberater. Deine Schulungen können anerkannt werden, wenn sie die Anforderungen erfüllen.</li>
<li><strong>Widerrufsrecht:</strong> 30 Tage bei Lebens- und Rentenversicherungen (§ 152 VVG), sonst 14 Tage (§ 8 VVG).</li>
<li><strong>Provisionsabgabeverbot</strong> (§ 48b VAG): Provisionen dürfen nicht an Kunden weitergegeben werden.</li>
<li><strong>Interessenkonflikte</strong> sind zu vermeiden oder offenzulegen; Vergütung darf nicht dazu verleiten, gegen Kundeninteressen zu empfehlen.</li></ul>` },
    { t: 'Datenschutz und Gesundheitsdaten', h: `
<p>Gesundheitsdaten gehören zu den besonders geschützten Daten nach der DSGVO. Für ihre Verarbeitung braucht es eine ausdrückliche Einwilligung; Auskünfte bei Ärzten erfordern eine Schweigepflichtentbindung (§ 213 VVG). Für dich heißt das: Gesundheitsangaben nur über die vorgesehenen Formulare und Wege, nie per privater Nachricht oder in eigenen Notizen speichern – auch nicht in dieser App.</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Fehlende Dokumentation</strong> ist im Streitfall gleichbedeutend mit fehlender Beratung.</li>
<li><strong>Produktempfehlung ohne Bedarfsanalyse</strong> verletzt die Beratungspflicht.</li>
<li><strong>„Mal eben“ eine Gesundheitsfrage beantworten lassen</strong> – Kunden dürfen nicht zu Falschangaben verleitet werden.</li>
<li><strong>EU-Kleinanlegerstrategie und Provisionsfragen:</strong> Auf EU-Ebene wird über strengere Regeln diskutiert; aktuellen Stand im Wochenbriefing verfolgen.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Deine Glaubwürdigkeit bei der Bank hängt auch an Regelkonformität. Kläre in der Einarbeitung die Prozesse: Welche Beratungssoftware nutzt die Bank, wie wird dokumentiert, wer prüft Anträge? Wer die Spielregeln beherrscht, wird als Partner wahrgenommen, nicht als Verkäufer.</p>` }
  ],
  lt: { text: 'Für die Kundenberatung ist in erster Linie der {0} verantwortlich. Die Beratung muss vor Vertragsschluss in {1} dokumentiert werden. Ein Beratungsverzicht braucht eine {2} Erklärung. Die IDD-Weiterbildung umfasst {3} Stunden pro Jahr. Bei Lebensversicherungen beträgt die Widerrufsfrist {4}. Provisionen an Kunden weiterzugeben ist {5}.',
    g: [['Vermittler', 'Kunde', 'Staat'], ['Textform', 'mündlicher Form', 'notarieller Form'], ['gesonderte schriftliche', 'mündliche', 'stillschweigende'], ['15', '10', '20'], ['30 Tage', '14 Tage', '7 Tage'], ['verboten', 'erlaubt', 'Pflicht']] },
  fall: { t: 'Schnellabschluss am Freitagnachmittag', s: `<p>Ein Bankberater ruft an: „Mein Kunde will heute noch eine Fondspolice über 200 € abschließen, er kennt sich aus. Können wir die Beratung abkürzen?“</p>`,
    l: `<ul><li><b>Pflichten:</b> Bei einer Fondspolice (Versicherungsanlageprodukt) sind Bedarfsanalyse und Geeignetheitsprüfung inklusive Nachhaltigkeitspräferenzen Pflicht. Das Basisinformationsblatt muss rechtzeitig vorliegen.</li><li><b>Beratungsverzicht:</b> nur mit gesonderter schriftlicher Erklärung des Kunden; bei Anlageprodukten kein Ersatz für die Geeignetheitsprüfung.</li><li><b>Lösung:</b> Beratung strukturiert, aber zügig durchführen; Dokumentation vollständig. Abschluss heute ist möglich, wenn alles sauber erfolgt.</li><li><b>Botschaft an den Berater:</b> Saubere Dokumentation schützt ihn selbst.</li></ul>` },
  quellen: [['§ 6 VVG – Beratung', 'https://www.gesetze-im-internet.de/vvg_2008/__6.html'], ['§ 34d GewO – Versicherungsvermittler', 'https://www.gesetze-im-internet.de/gewo/__34d.html'], ['§ 152 VVG – Widerruf', 'https://www.gesetze-im-internet.de/vvg_2008/__152.html'], ['§ 48b VAG – Provisionsabgabeverbot', 'https://www.gesetze-im-internet.de/vag_2016/__48b.html']]
};

window.F_FACH[22] = {
  min: 12,
  teile: [
    { t: 'Bancassurance: warum Banken Versicherungen vermitteln', h: `
<p>Banken haben, was Versicherer suchen: Kundenkontakt, Vertrauen und Einblick in die Finanzsituation. Versicherer haben, was Banken brauchen: Produkte zur Absicherung und Altersvorsorge, Spezialwissen und zusätzliche Erträge. Diese Zusammenarbeit heißt <strong>Bancassurance</strong> oder Allfinanz.</p>
<p>Für die Bank zählen drei Ziele: Provisionserträge, Kundenbindung (Kunden mit mehreren Produkten wechseln seltener) und Risikominderung (ein abgesicherter Kreditkunde ist ein besserer Kreditkunde).</p>` },
    { t: 'Deine Rolle als Direktionsbeauftragte', h: `
<ul><li><strong>Betreuung:</strong> feste Ansprechperson für Vorstand, Bereichsleitung und Berater der Partnerbank.</li>
<li><strong>Qualifizierung:</strong> Schulungen, Kurzimpulse, Produkteinführungen.</li>
<li><strong>Gesprächsbegleitung:</strong> gemeinsam mit Beratern beim Kunden, vor allem bei komplexen Themen.</li>
<li><strong>Vertriebssteuerung:</strong> gemeinsam mit der Bank Ziele, Aktionen und Potenziale planen und nachhalten.</li>
<li><strong>Prozesse:</strong> Ansprechpartner für Anträge, Rückfragen und Probleme – der Draht zum Innendienst.</li></ul>
<p>Erfolg wird meist an Neugeschäft (z. B. Beitragssumme oder Bewertungssumme), Aktivität (Begleitungen, Schulungen) und Zufriedenheit der Bank gemessen. Wie genau, klärst du mit deiner Führungskraft.</p>` },
    { t: 'Die ersten 90 Tage', h: `
<ol><li><strong>Tage 1 bis 30 – Verstehen:</strong> Organisation, Produkte, Systeme, Ansprechpartner. Mehr fragen als sagen.</li>
<li><strong>Tage 31 bis 60 – Beziehungen:</strong> Antrittsbesuche in den Regionen, mit Führungskräften der Bank sprechen, erste Begleitungen.</li>
<li><strong>Tage 61 bis 90 – Wirkung:</strong> erste eigene Schulungen, wiederkehrende Formate, ein gemeinsamer Plan mit der Bank.</li></ol>` },
    { t: 'Was du am ersten Tag klären solltest', h: `
<ul><li>Wer ist deine direkte Führungskraft, wer dein Pate oder Mentor?</li>
<li>Wie sieht dein Einarbeitungsplan aus, und welche Termine stehen fest?</li>
<li>Welche Systeme brauchst du (Angebot, Antrag, CRM), und wann bekommst du Zugänge?</li>
<li>Welche Regionen und Standorte der Bank betreust du?</li>
<li>Welche Ziele gelten für dein erstes Jahr?</li></ul>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Zu schnell zu viel versprechen</strong> – Glaubwürdigkeit entsteht durch eingehaltene kleine Zusagen.</li>
<li><strong>Nur nach oben netzwerken</strong> – die Berater vor Ort entscheiden, ob sie dich anrufen.</li>
<li><strong>Vorgänger kritisieren</strong> – wirkt unprofessionell, auch wenn es Probleme gab.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die BBBank ist bundesweit tätig mit über 70 Kompetenzzentren und Filialen. Frage früh, wie die Bank Vorsorge heute steuert, welche Rolle Union Investment und R+V im Verbund spielen und wo die Württembergische ihren Platz hat. Wer das Gefüge versteht, positioniert sich richtig.</p>` }
  ],
  lt: { text: 'Die Zusammenarbeit von Banken und Versicherern heißt {0}. Kunden mit mehreren Produkten {1} seltener. Die ersten 30 Tage dienen dem {2}. Glaubwürdigkeit entsteht durch eingehaltene {3} Zusagen. Ob Berater dich anrufen, entscheiden vor allem die Berater {4}.',
    g: [['Bancassurance', 'Bausparen', 'Leasing'], ['wechseln', 'zahlen', 'sparen'], ['Verstehen', 'Verkaufen', 'Delegieren'], ['kleine', 'große', 'schriftliche'], ['vor Ort', 'im Vorstand', 'im Innendienst']] },
  fall: { t: 'Erster Kontakt mit einem skeptischen Filialleiter', s: `<p>Bei deinem Antrittsbesuch sagt ein Filialleiter: „Ihr Vorgänger war zweimal im Jahr da. Was machen Sie anders?“</p>`,
    l: `<ul><li><b>Haltung:</b> Nicht rechtfertigen und nicht über den Vorgänger reden.</li><li><b>Zuhören:</b> Nachfragen, was er sich wünscht und was gefehlt hat.</li><li><b>Konkretes Angebot:</b> ein fester Rhythmus (z. B. monatlicher Termin), Erreichbarkeit mit Reaktionszeit, ein erster gemeinsamer Termin bei einem Kunden in den nächsten zwei Wochen.</li><li><b>Nachfassen:</b> Am nächsten Tag kurz schriftlich zusammenfassen, was vereinbart wurde.</li></ul>` },
  quellen: [['BBBank – Über uns', 'https://www.bbbank.de'], ['GDV – Versicherungsvertrieb', 'https://www.gdv.de']]
};

window.F_FACH[23] = {
  min: 13,
  teile: [
    { t: 'Wie Garantien in Fondspolicen funktionieren', h: `
<p>Moderne Rentenversicherungen verbinden Sicherheit und Chancen. Es gibt drei Grundmodelle:</p>
<ul><li><strong>Statisches Hybrid:</strong> Ein fester Teil geht ins Sicherungsvermögen, der Rest in Fonds. Einfach, aber wenig Renditechance.</li>
<li><strong>Dynamisches Hybrid:</strong> Das Kapital wird laufend zwischen Sicherungsvermögen, Wertsicherungsfonds und freien Fonds umgeschichtet – je nachdem, wie viel Puffer zur Garantie besteht.</li>
<li><strong>Wertsicherungsfonds-Konzepte:</strong> Ein Fonds sichert einen Teil seines Höchststands ab (z. B. 80 %), sodass Verluste begrenzt bleiben.</li></ul>
<p>Die Württembergische arbeitet etwa im ZukunftsGarant mit Sicherungsguthaben, dem Wertsicherungsfonds Genius Strategie und Fonds. Die genaue Mechanik und Parameter lernst du in der Produktschulung.</p>` },
    { t: 'Überschussbeteiligung', h: `
<p>Versicherer müssen Kunden angemessen an Überschüssen beteiligen. Überschüsse entstehen aus drei Quellen: <strong>Zinsüberschuss</strong> (Kapitalerträge über dem Garantiezins), <strong>Risikoüberschuss</strong> (weniger Leistungsfälle als kalkuliert) und <strong>Kostenüberschuss</strong> (geringere Kosten als kalkuliert).</p>
<ul><li><strong>Laufende Überschussbeteiligung:</strong> wird jährlich gutgeschrieben und ist dann garantiert.</li>
<li><strong>Schlussüberschuss:</strong> wird erst bei Ablauf fällig und ist bis dahin nicht garantiert.</li>
<li><strong>Bewertungsreserven:</strong> Kunden sind zur Hälfte an stillen Reserven beteiligt, soweit gesetzlich vorgesehen.</li>
<li><strong>Gesamtverzinsung:</strong> Summe aus Garantie- und Überschusszins (Württembergische Leben 2027: durchschnittlich 3,66 %).</li></ul>` },
    { t: 'Die Rentenphase', h: `
<ul><li><strong>Garantierte Rente:</strong> aus dem Kapital und dem garantierten Rentenfaktor.</li>
<li><strong>Überschussrente:</strong> Dynamische Form (Rente steigt jährlich, startet niedriger), teildynamische oder flexible Form (höherer Start, Überschuss kann schwanken).</li>
<li><strong>Rentengarantiezeit oder Kapitalrückgewähr:</strong> schützen Hinterbliebene bei frühem Tod.</li>
<li><strong>Kapitalwahlrecht:</strong> statt Rente einmalig Kapital, meist bis kurz vor Rentenbeginn auszuüben.</li></ul>` },
    { t: 'Produktfamilien im Überblick', h: `
<table class="tbl"><tbody>
<tr><td><b>Altersvorsorge (Schicht 3)</b></td><td>Fondsgebundene Rentenversicherung mit wählbarer Garantie (Genius Vorsorge), Sofortrente</td></tr>
<tr><td><b>Basisrente</b></td><td>Genius Vorsorge als Basisrente</td></tr>
<tr><td><b>Geförderte Vorsorge (seit 2027)</b></td><td>ZukunftsGarant, ZukunftsDepot, Standarddepot</td></tr>
<tr><td><b>Biometrie</b></td><td>Berufsunfähigkeit, Risikoleben, weitere Absicherungen</td></tr></tbody></table>
<p>Tarife, Bedingungen und Annahmerichtlinien ändern sich; maßgeblich sind immer die aktuellen internen Unterlagen.</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Überschüsse als Garantie verkaufen:</strong> Nur der garantierte Teil ist sicher – Beispielrechnungen immer mit Hinweis.</li>
<li><strong>Dynamische Rente ohne Erklärung:</strong> Kunden erwarten oft eine hohe Startrente.</li>
<li><strong>Kapitalwahlrecht vergessen:</strong> Frist im Blick behalten.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Erkläre jedes Produkt in einem Satz für Berater und in einem Satz für Kunden. Beispiel Sofortrente: „Aus Ihrem Kapital wird eine Rente, die ab sofort lebenslang fließt.“ Ein Produkt, das du nicht in einem Satz erklären kannst, wird kein Berater anbieten.</p>` }
  ],
  lt: { text: 'Bei einem {0} Hybrid wird das Kapital laufend umgeschichtet. Überschüsse entstehen aus Zins, Risiko und {1}. Laufend gutgeschriebene Überschüsse sind {2}. Der Schlussüberschuss ist bis Ablauf {3}. Eine dynamische Überschussrente startet {4} und steigt dann jährlich.',
    g: [['dynamischen', 'statischen', 'klassischen'], ['Kosten', 'Steuern', 'Provisionen'], ['garantiert', 'nicht garantiert', 'steuerfrei'], ['nicht garantiert', 'garantiert', 'verzinst'], ['niedriger', 'höher', 'gleich']] },
  fall: { t: 'Kunde vergleicht Beispielrechnungen', s: `<p>Ein Kunde hat zwei Angebote: Rente A mit Startrente 620 € (dynamisch), Rente B mit 710 € (flexibel). Er will das höhere Angebot.</p>`,
    l: `<ul><li><b>Garantierte Rente vergleichen:</b> Beide Angebote enthalten einen garantierten Teil – nur der ist sicher.</li><li><b>Form erklären:</b> Die dynamische Rente startet niedriger und steigt jährlich; die flexible Rente ist anfangs höher, kann aber sinken, wenn Überschüsse zurückgehen.</li><li><b>Entscheidungshilfe:</b> Wer früh mehr Geld braucht oder kürzere Lebenserwartung annimmt, wählt eher flexibel; wer Kaufkraft sichern will, eher dynamisch.</li><li><b>Dokumentation:</b> Die Entscheidung und die Gründe festhalten.</li></ul>` },
  quellen: [['Württembergische – Altersvorsorge', 'https://www.wuerttembergische.de'], ['BaFin – Überschussbeteiligung', 'https://www.bafin.de'], ['§ 153 VVG – Überschussbeteiligung', 'https://www.gesetze-im-internet.de/vvg_2008/__153.html']]
};

window.F_FACH[24] = {
  min: 13,
  teile: [
    { t: 'Zielgruppe öffentlicher Dienst', h: `
<p>Der öffentliche Dienst ist keine einheitliche Gruppe. Für die Beratung zählen vier Merkmale:</p>
<ul><li><strong>Status:</strong> Beamter (Widerruf, Probe, Lebenszeit) oder Tarifbeschäftigter.</li>
<li><strong>Dienstherr:</strong> Bund, Land oder Kommune – mit unterschiedlichen Regeln zu Besoldung, Beihilfe und Versorgung.</li>
<li><strong>Laufbahn:</strong> In Bayern gibt es seit 2011 die Leistungslaufbahn mit vier Qualifikationsebenen statt der früheren Laufbahngruppen.</li>
<li><strong>Berufsgruppe:</strong> Verwaltung, Lehrkräfte, Polizei, Justiz, Feuerwehr – mit unterschiedlichen Risiken und Altersgrenzen.</li></ul>` },
    { t: 'Laufbahn und Lebensphasen', h: `
<table class="tbl"><thead><tr><th>Phase</th><th>Typische Themen</th></tr></thead><tbody>
<tr><td>Anwärter, Referendare</td><td>DU-Absicherung mit spezieller Klausel, PKV-Einstieg, erstes Konto, AVD mit Berufseinsteigerbonus</td></tr>
<tr><td>Probezeit (in Bayern in der Regel zwei Jahre)</td><td>DU-Lücke weiterhin groß, Familiengründung, Baufinanzierung</td></tr>
<tr><td>Lebenszeit, Familienphase</td><td>Nachversicherung BU/DU, Hinterbliebene, Kinderzulage, Teilzeitlücke</td></tr>
<tr><td>Beförderungen</td><td>BU-Rente anpassen, Basisrente bei steigendem Steuersatz</td></tr>
<tr><td>Ab 50</td><td>Versorgungsauskunft, Pflege, Ruhestandsplanung, Generationen</td></tr>
<tr><td>Ruhestand</td><td>Beihilfe 70 %, Pflege, Vermögensübertragung</td></tr></tbody></table>` },
    { t: 'Besonderheiten einzelner Gruppen', h: `
<ul><li><strong>Lehrkräfte:</strong> oft spät verbeamtet, häufig Teilzeit, Ruhestand zum Schulhalbjahr; psychische Belastung ist ein relevantes DU-Risiko.</li>
<li><strong>Polizei und Justizvollzug:</strong> besondere Altersgrenze (62), Polizeidienstunfähigkeit, spezielle DU-Klausel nötig.</li>
<li><strong>Verwaltung:</strong> planbare Laufbahn, gute Ausgangslage für langfristige Vorsorge.</li>
<li><strong>Tarifbeschäftigte:</strong> gesetzliche Rente plus Zusatzversorgung; BU-Absicherung ohne DU-Klausel; bAV-Angebote der Zusatzversorgungskassen.</li></ul>
<p>Für eine Verbeamtung gelten Höchstaltersgrenzen; in Bayern liegt sie in der Regel bei 45 Jahren. Quereinsteiger, die knapp davor verbeamtet werden, erreichen nur wenige Dienstjahre.</p>` },
    { t: 'Die wichtigsten Unterlagen', h: `
<ul><li><strong>Bezügemitteilung:</strong> Besoldungsgruppe, Stufe, Familienzuschlag, Zulagen.</li>
<li><strong>Versorgungsauskunft:</strong> voraussichtliches Ruhegehalt, auf Antrag beim Landesamt für Finanzen (Bayern).</li>
<li><strong>Beihilfebescheide und PKV-Police:</strong> Bemessungssatz und Tarif.</li>
<li><strong>Renteninformation:</strong> bei Beamten mit früheren Angestelltenzeiten.</li>
<li><strong>Versicherungsmitteilung der Zusatzversorgung:</strong> bei Tarifbeschäftigten.</li></ul>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Status nicht erfragen:</strong> Alle Folgen hängen daran.</li>
<li><strong>Bundesregeln auf Bayern übertragen:</strong> Werte und Altersgrenzen unterscheiden sich.</li>
<li><strong>Ruhensregelungen übersehen:</strong> Frühere Renten können die Pension mindern.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Die BBBank kennt ihre Kunden aus dem öffentlichen Dienst über Gehaltskonten. Ein Anlasskalender nach Lebensphasen (Berufsstart, Verbeamtung auf Lebenszeit, Beförderung, 50. Geburtstag, Ruhestand) macht aus diesem Wissen systematische Gesprächsanlässe – ohne Kaltakquise.</p>` }
  ],
  lt: { text: 'In Bayern gibt es seit 2011 die {0} mit vier Qualifikationsebenen. Die Probezeit dauert in Bayern in der Regel {1}. Für Polizei und Justizvollzug gilt eine besondere Altersgrenze von {2}. Die Höchstaltersgrenze für eine Verbeamtung liegt in Bayern in der Regel bei {3}. Die Versorgungsauskunft gibt es in Bayern beim {4}.',
    g: [['Leistungslaufbahn', 'Regellaufbahn', 'Einheitslaufbahn'], ['zwei Jahre', 'fünf Jahre', 'sechs Monate'], ['62', '67', '58'], ['45', '50', '35'], ['Landesamt für Finanzen', 'Finanzamt', 'Rentenversicherung']] },
  fall: { t: 'Quereinsteiger mit 43', s: `<p>Herr P., 43, war 15 Jahre als Ingenieur in der Privatwirtschaft und wird jetzt bei einer bayerischen Behörde verbeamtet. Er fragt, was das für seine Altersversorgung bedeutet.</p>`,
    l: `<ul><li><b>Pension:</b> Bis 67 erreicht er rund 24 Dienstjahre → etwa 43 % Ruhegehaltssatz.</li><li><b>Gesetzliche Rente:</b> Seine 15 Jahre Beiträge bleiben erhalten und werden als Rente gezahlt.</li><li><b>Ruhensregelung:</b> Rente und Pension zusammen dürfen eine Höchstgrenze nicht überschreiten – der übersteigende Teil der Pension ruht. Versorgungsauskunft einholen.</li><li><b>Lücke schließen:</b> private Rente (keine Anrechnung) und Altersvorsorgedepot.</li><li><b>Absicherung:</b> DU-Schutz für die Probezeit prüfen; PKV-Einstieg mit 43 sorgfältig wählen.</li></ul>` },
  quellen: [['Leistungslaufbahngesetz Bayern (LlbG)', 'https://www.gesetze-bayern.de/Content/Document/BayLlbG'], ['Landesamt für Finanzen Bayern', 'https://www.lff.bayern.de'], ['BBBank', 'https://www.bbbank.de']]
};

window.F_FACH[25] = {
  min: 12,
  teile: [
    { t: 'Der Beratungsprozess in sechs Schritten', h: `
<ol><li><strong>Vorbereitung:</strong> Ziel, Rollen, Unterlagen, Kundeninformationen.</li>
<li><strong>Einstieg:</strong> Vorstellung, Statusinformation, Gesprächsziel vereinbaren.</li>
<li><strong>Bedarfsanalyse:</strong> Situation, Wünsche, Prioritäten, vorhandene Absicherung.</li>
<li><strong>Lösung:</strong> höchstens zwei Varianten, verständlich und mit Begründung.</li>
<li><strong>Entscheidung und Dokumentation:</strong> Wunsch des Kunden, Rat, Begründung.</li>
<li><strong>Nachbetreuung:</strong> Policierung, Folgetermin, Anpassungen bei Lebensereignissen.</li></ol>` },
    { t: 'Gesprächstechniken', h: `
<ul><li><strong>Offene Fragen</strong> („Was ist Ihnen im Ruhestand wichtig?“) öffnen, geschlossene Fragen bestätigen.</li>
<li><strong>Aktives Zuhören:</strong> Nachfragen, Zusammenfassen, Gefühle spiegeln.</li>
<li><strong>Nutzenargumentation:</strong> Merkmal → Vorteil → Nutzen für genau diesen Kunden („Die Rente ist garantiert – Sie wissen also, dass Ihre Miete bis zum Lebensende bezahlt ist.“).</li>
<li><strong>Visualisieren:</strong> Lücke aufzeichnen, Zahlen zeigen statt erzählen.</li>
<li><strong>Abschlussfrage:</strong> „Sollen wir das so umsetzen?“ – eine Entscheidung braucht eine Frage.</li></ul>` },
    { t: 'Rollenverteilung in der Begleitung', h: `
<p>In einer Begleitung führt der Bankberater, du ergänzt. Bewährt hat sich eine klare Absprache: Der Berater eröffnet und stellt dich mit dem Nutzen für den Kunden vor, übernimmt die Bedarfsanalyse und übergibt dir an einem verabredeten Punkt (z. B. „Unser Vorsorgespezialist rechnet Ihnen das kurz durch“). Am Ende führt der Berater zum Abschluss und vereinbart den nächsten Schritt.</p>
<p>So bleibt der Kunde beim Berater, und der Berater lernt bei jeder Begleitung etwas dazu.</p>` },
    { t: 'Feedback nach der Begleitung', h: `
<p>Kurzes, konkretes Feedback direkt nach dem Termin wirkt am stärksten. Ein bewährtes Schema ist Situation → Verhalten → Wirkung → nach vorn. Ein Lob und ein Entwicklungspunkt reichen. Danach Aufgaben verteilen: Wer schickt Unterlagen, wer stellt den Antrag, wann ist der Folgetermin?</p>` },
    { t: 'Fallstricke', h: `
<ul><li><strong>Den Berater überrollen:</strong> Wer das Gespräch an sich reißt, wird nicht wieder eingeladen.</li>
<li><strong>Zu viele Optionen:</strong> Mehr als zwei Varianten lähmen die Entscheidung.</li>
<li><strong>Keine Abschlussfrage:</strong> Gute Gespräche enden sonst mit „Wir überlegen es uns“.</li>
<li><strong>Dokumentation nachreichen:</strong> Sie gehört vor den Vertragsschluss.</li></ul>` },
    { t: 'Praxisbezug BBBank', h: `
<p>Begleitungen sind dein wirksamstes Werkzeug: Sie bringen Geschäft und schulen zugleich. Ein realistisches Ziel für den Start sind zwei bis drei Begleitungen pro Woche, verteilt auf unterschiedliche Berater.</p>` }
  ],
  lt: { text: 'In der Begleitung {0} der Bankberater. Die Lösung sollte höchstens {1} Varianten enthalten. Die Nutzenargumentation führt vom Merkmal über den Vorteil zum {2}. Eine Entscheidung braucht eine {3}. Feedback wirkt am stärksten {4} nach dem Termin.',
    g: [['führt', 'schweigt', 'dokumentiert'], ['zwei', 'fünf', 'vier'], ['Nutzen', 'Preis', 'Produkt'], ['Abschlussfrage', 'Einwandbehandlung', 'Bedarfsanalyse'], ['direkt', 'eine Woche', 'einen Monat']] },
  fall: { t: 'Die Begleitung, die aus dem Ruder lief', s: `<p>In einer Begleitung zur Ruhestandsplanung hast du dem Kunden vier Varianten gezeigt. Der Berater kam kaum zu Wort, der Kunde sagte am Ende: „Das ist mir zu viel, ich melde mich.“</p>`,
    l: `<ul><li><b>Ursachen:</b> zu viele Varianten, keine klare Rollenverteilung, keine Abschlussfrage.</li><li><b>Mit dem Berater nachbesprechen:</b> offen sagen, was du anders machen würdest, und nach seiner Sicht fragen.</li><li><b>Nächster Schritt mit dem Kunden:</b> Der Berater meldet sich mit einer Zusammenfassung und einer empfohlenen Variante, Folgetermin anbieten.</li><li><b>Für künftige Begleitungen:</b> Vorgespräch mit festgelegtem Übergabepunkt und maximal zwei Varianten.</li></ul>` },
  quellen: [['§ 61 VVG – Beratungspflicht des Vermittlers', 'https://www.gesetze-im-internet.de/vvg_2008/__61.html'], ['§ 6 VVG – Beratung und Dokumentation', 'https://www.gesetze-im-internet.de/vvg_2008/__6.html']]
};

window.F_KARTEN = (window.F_KARTEN || []).concat([
  ['f21a', 21, 3, 'Was regelt § 6 Abs. 3 VVG beim Beratungsverzicht?', 'Er ist nur durch eine gesonderte schriftliche Erklärung des Kunden mit Hinweis auf die Nachteile möglich', 'Bei Anlageprodukten ersetzt er nicht die Geeignetheitsprüfung.', ['Er ist mündlich möglich', 'Er ist verboten', 'Er gilt automatisch bei Online-Abschluss']],
  ['f21b', 21, 3, 'Was regelt § 48b VAG?', 'Das Provisionsabgabeverbot', 'Provisionen dürfen nicht an Kunden weitergegeben werden.', ['Die Weiterbildungspflicht', 'Das Widerrufsrecht', 'Die Überschussbeteiligung']],
  ['f21c', 21, 3, 'Welche Angaben gehören zur Geeignetheitsprüfung bei Versicherungsanlageprodukten?', 'Kenntnisse, Erfahrungen, finanzielle Verhältnisse, Anlageziele, Risikobereitschaft und Nachhaltigkeitspräferenzen', 'Sie geht über die normale Bedarfsanalyse hinaus.', ['Nur das Einkommen', 'Nur die Risikobereitschaft', 'Nur Gesundheitsdaten']],
  ['f21d', 21, 3, 'Was regelt § 213 VVG?', 'Die Erhebung von Gesundheitsdaten bei Dritten mit Einwilligung bzw. Schweigepflichtentbindung', 'Gesundheitsdaten sind besonders geschützt.', ['Die Beitragsanpassung', 'Den Rücktritt', 'Die Vermittlerregistrierung']],
  ['f22a', 22, 3, 'Welche drei Ziele verfolgt eine Bank mit Bancassurance?', 'Provisionserträge, Kundenbindung und Risikominderung im Kreditgeschäft', 'Ein abgesicherter Kreditkunde ist ein besserer Kreditkunde.', ['Nur Provisionserträge', 'Steuerersparnis und Zinsgewinne', 'Personalabbau und Kostensenkung']],
  ['f22b', 22, 3, 'Worauf liegt der Fokus in den ersten 30 Tagen?', 'Verstehen: Organisation, Produkte, Systeme, Ansprechpartner', 'Mehr fragen als sagen.', ['Möglichst viele Abschlüsse', 'Eigene Schulungen halten', 'Prozesse umbauen']],
  ['f22c', 22, 3, 'Wie misst man den Erfolg eines Direktionsbeauftragten typischerweise?', 'Neugeschäft, Aktivität (Begleitungen, Schulungen) und Zufriedenheit der Bank', 'Die genaue Systematik klärst du mit der Führungskraft.', ['Nur an Kundenbeschwerden', 'Nur an Reisekilometern', 'An der Anzahl der E-Mails']],
  ['f22d', 22, 3, 'Wer entscheidet vor Ort maßgeblich, ob dich Berater einbinden?', 'Die Berater selbst', 'Deshalb ist Netzwerken in die Breite so wichtig.', ['Nur der Vorstand', 'Der Innendienst', 'Die Kunden']],
  ['f23a', 23, 3, 'Was unterscheidet statische und dynamische Hybridprodukte?', 'Statisch: feste Aufteilung; dynamisch: laufende Umschichtung je nach Puffer zur Garantie', 'Dynamische Modelle bieten mehr Chancen bei gleicher Garantie.', ['Statische sind immer teurer', 'Dynamische haben keine Garantie', 'Es gibt keinen Unterschied']],
  ['f23b', 23, 3, 'Aus welchen drei Quellen entstehen Überschüsse?', 'Zins, Risiko und Kosten', 'Daran werden Kunden beteiligt.', ['Steuern, Gebühren und Provisionen', 'Aktien, Anleihen und Gold', 'Beiträge, Zulagen und Prämien']],
  ['f23c', 23, 3, 'Sind laufend gutgeschriebene Überschüsse garantiert?', 'Ja, nach Gutschrift', 'Der Schlussüberschuss ist dagegen bis Ablauf nicht garantiert.', ['Nein, nie', 'Nur bei Fondspolicen', 'Nur bei Rentenbeginn']],
  ['f23d', 23, 3, 'Was ist der Nachteil einer flexiblen Überschussrente?', 'Sie kann sinken, wenn die Überschüsse zurückgehen', 'Dafür startet sie höher als die dynamische Form.', ['Sie startet immer niedriger', 'Sie ist steuerpflichtig, die anderen nicht', 'Sie endet nach 10 Jahren']],
  ['f24a', 24, 3, 'Was ersetzt in Bayern seit 2011 die früheren Laufbahngruppen?', 'Die Leistungslaufbahn mit vier Qualifikationsebenen', 'Geregelt im Leistungslaufbahngesetz.', ['Die Einheitslaufbahn', 'Das Tarifsystem TV-L', 'Die Besoldungsordnung B']],
  ['f24b', 24, 3, 'Was beantragt man beim Landesamt für Finanzen in Bayern?', 'Die Versorgungsauskunft', 'Sie zeigt das voraussichtliche Ruhegehalt.', ['Die Renteninformation', 'Die Beihilfeberechtigung des Partners', 'Den Steuerbescheid']],
  ['f24c', 24, 3, 'Warum sind Lehrkräfte eine besondere Zielgruppe?', 'Oft späte Verbeamtung, viel Teilzeit, Ruhestand zum Schulhalbjahr und relevantes psychisches DU-Risiko', 'Das erzeugt Lücken in Versorgung und Absicherung.', ['Sie haben keine Beihilfe', 'Sie sind nie verbeamtet', 'Sie haben die höchste Pension']],
  ['f24d', 24, 3, 'Was regeln Ruhensregelungen bei Quereinsteigern?', 'Gesetzliche Rente und Pension zusammen dürfen eine Höchstgrenze nicht überschreiten', 'Der übersteigende Teil der Pension ruht.', ['Die Rente verfällt bei Verbeamtung', 'Private Renten werden angerechnet', 'Die Pension wird verdoppelt']],
  ['f25a', 25, 3, 'Wie läuft die Nutzenargumentation ab?', 'Merkmal → Vorteil → Nutzen für genau diesen Kunden', 'Der Nutzen muss zur Situation des Kunden passen.', ['Preis → Rabatt → Abschluss', 'Produkt → Name → Anbieter', 'Einwand → Gegenargument → Druck']],
  ['f25b', 25, 3, 'Welche Feedback-Struktur hat sich bewährt?', 'Situation → Verhalten → Wirkung → nach vorn', 'Ein Lob und ein Entwicklungspunkt reichen.', ['Kritik → Kritik → Lob', 'Nur Lob', 'Nur schriftlich nach einer Woche']],
  ['f25c', 25, 3, 'Was ist der sechste Schritt des Beratungsprozesses?', 'Nachbetreuung', 'Policierung, Folgetermin und Anpassung bei Lebensereignissen.', ['Vorbereitung', 'Bedarfsanalyse', 'Statusinformation']],
  ['f25d', 25, 3, 'Wie viele Begleitungen pro Woche sind zum Start ein realistisches Ziel?', 'Zwei bis drei, verteilt auf unterschiedliche Berater', 'So lernst du viele Berater kennen.', ['Eine im Monat', 'Zehn pro Woche', 'Keine in der Einarbeitung']]
]);
