# Anleitung: Wochenbriefing für Fundament

Diese Datei beschreibt, wie das wöchentliche Briefing erstellt wird. Sie ist die verbindliche Vorlage für die geplante Aufgabe.

## Zielgruppe und Zweck
Die Nutzerin der App bereitet sich auf die Stelle als Direktionsbeauftragte der Württembergischen im Bankenvertrieb vor (Partnerbank BBBank, Region Bayern, Start 04.01.2027). Das Briefing zeigt jeden Montag ab 6 Uhr, was sich in der Vorwoche bei Vorsorge und Personenabsicherung getan hat und was das für die Beratung heißt.

## Umfang
- 5 bis 8 Meldungen, zusammen etwa 5 Minuten Lesezeit.
- Pro Meldung: Titel, 2–3 Sätze Inhalt, 1–2 Sätze „Für die Beratung“, 1–2 Quellen.
- Keine Quizfragen.

## Themen (nur Relevantes aus der Vorwoche)
Gesetzliche Rente und Rentenreform · Altersvorsorgedepot, Riester, Frühstart-Rente · bAV und Basisrente · Kranken- und Pflegeversicherung · BU/DU und Absicherung · Steuern (Einkommensteuer, Erbschaft-/Schenkungsteuer) · Beamte und öffentlicher Dienst in Bayern (Besoldung, Versorgung, Beihilfe, Zusatzversorgung) · Württembergische, W&W, Union Investment, BBBank (nur öffentliche Meldungen) · Regulatorik (IDD, Provisionen, EU-Kleinanlegerstrategie).
Keine Firmen- oder Gewerbekundenthemen, keine Sachversicherungen.

## Offene Beobachtungspunkte (Stand 02.01.2027)
Jede Woche gezielt prüfen. Sobald es etwas Neues gibt: als Meldung bringen und, wenn eine Zahl betroffen ist, als Vorschlag in `zahlen` aufnehmen.
- vdek: Eigenanteile im Pflegeheim zum 01.01.2027 (bisher Ø 3.364 €, Stand 01.07.2026)
- Bayern: Einkommensgrenze für Ehepartner in der Beihilfe 2027 (bisher 22.648 €; Bund 23.608 €)
- Einkommensteuerreform 2027: Grundfreibetrag und Kindergeld, mögliche Rückwirkung
- Rentenpaket: Kabinettsbeschluss 2027
- Bundesverfassungsgericht: Urteil zur Erbschaftsteuer (1 BvF 1/23 und 1 BvR 804/22)
- Württembergische: veröffentlichte Kosten von ZukunftsGarant, ZukunftsDepot und Standarddepot
- BBBank: Altersvorsorge-Angebot neben UniVorsorge; Start von UniVorsorge Lite

## Qualitätsregeln
- Jede Tatsache mit Quelle belegen; Primärquellen bevorzugen (Ministerien, Bundestag/Bundesrat, DRV, Gesetzesblätter, Unternehmen selbst).
- Status ehrlich angeben: `beschlossen` (Gesetz verabschiedet/verkündet), `entwurf` (im Verfahren), `vorschlag` (Idee, Kommission, Referentenentwurf), `info` (Markt/Unternehmen).
- Unsicheres ausdrücklich als unsicher kennzeichnen. Lieber eine Meldung weglassen als raten.
- Alle Texte in eigenen Worten, keine Zitate über wenige Wörter hinaus, keine Absätze aus Artikeln übernehmen.
- Keine Kunden- oder internen Unternehmensdaten.
- Rechengrößen in `public/data/zahlen.js` NICHT ändern. Änderungsbedarf nur als Eintrag in `zahlen` (Vorschlag) aufnehmen – Bestätigung erfolgt im Chat.

## Technisch
- Neue Ausgabe als ERSTES Element in `window.F_BRIEFING` in `public/data/briefing.js` einfügen (ältere bleiben, maximal 26 Ausgaben behalten).
- Felder: `id` (`JJJJ-KWnn`, ISO-Kalenderwoche des Montags), `kw`, `jahr`, `ab` (Montag 06:00 Europe/Berlin als ISO mit Offset, z. B. `2026-12-21T06:00:00+01:00`), `zeitraum` (Montag–Sonntag der Vorwoche), `titel` (kurz, max. ca. 60 Zeichen), `intro` (1–2 Sätze), `meldungen[]` mit `thema`, `status`, `titel`, `text`, `beratung`, `quellen[]` (`t`, `u`), optional `zahlen[]` mit `k`, `vorschlag`, `grund`.
- Gültige Themen für die Farbmarkierung: Rente, Pflege, Altersvorsorgedepot, Steuer, Öffentlicher Dienst, Erbschaftsteuer, Württembergische (andere sind erlaubt, erscheinen grau).
- Prüfen: `node --check public/data/briefing.js` und `node -e "global.window={};require('./public/data/briefing.js');console.log(window.F_BRIEFING[0].id)"`.
- Commit-Nachricht: `Briefing KW nn`, Autor `Fundament <fundament@users.noreply.github.com>` (keine persönlichen Daten). Push auf `main` – Cloudflare veröffentlicht automatisch.
