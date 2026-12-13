# Fundament

Private Lern-App zu Altersvorsorge, Personenabsicherung und Generationenberatung –
Vorbereitung auf die Tätigkeit als Direktionsbeauftragter im Bankenvertrieb.

Statische Web-App (HTML/CSS/JS, kein Build), optimiert für das iPhone (Home-Bildschirm).
Speicherung: localStorage + IndexedDB auf dem Gerät, Cloud-Sync über eine
Cloudflare Pages Function mit D1. Zugriff nur über Cloudflare Access (E-Mail-Code).

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html`, `css/`, `js/` | App |
| `js/store.js` | Speicherung (Gerät, Zweitkopie, Tages-Wiederherstellungspunkte, Cloud) |
| `js/rechner.js` | 8 Rechner |
| `data/zahlen.js` | **Alle Rechengrößen mit Status und Quelle – jährliches Update nur hier** |
| `data/karten*.js` | Karteikarten `[id, lektion, stufe, frage, antwort, erklärung, [3 falsche]]` |
| `data/lektionen.js` | 30 Lektionen (Vorbereitung 14.12.–03.01., Einarbeitung ab 04.01.) |
| `data/praxis.js`, `data/wissen.js` | Einwände, Kurzschulungen, Anlass-Matrix, Glossar, Radar |
| `functions/api/state.js` | Cloud-Speicher (`GET`/`PUT /api/state`, D1-Binding `DB`) |
| `sw.js`, `manifest.webmanifest` | Offline-Fähigkeit, Installation |

Nach Inhaltsänderungen die `?v=`-Nummern in `index.html` und `sw.js` sowie `CACHE` in `sw.js` erhöhen.

## Cloudflare

- **Pages-Projekt** mit diesem Repository verbunden: kein Build-Befehl, Ausgabeverzeichnis `/`.
- **D1-Datenbank** als Binding `DB` (Tabellen legt die Function selbst an).
- **Umgebungsvariablen:** `ACCESS_TEAM` (Team-Name der Zero-Trust-Organisation), `ACCESS_AUD` (Audience-Tag der Access-Anwendung). Damit prüft die Function das signierte Access-Token.
- **Cloudflare Access:** Self-hosted-Anwendung für die Pages-Domain inkl. Vorschau-Domains, Richtlinie „Allow“ nur für die eigene E-Mail, Login per One-time PIN.
- Keine `wrangler.toml` einchecken (würde die Einstellungen im Dashboard überschreiben).

Lokaler Test: `wrangler pages dev . --d1 DB=fundament-test --binding ALLOW_NO_AUTH=1`
(`ALLOW_NO_AUTH` niemals in Produktion setzen).

## Datenschutz

Keine Kunden-, Personal- oder internen Unternehmensdaten eintragen. Inhalte sind eigene
Zusammenfassungen aus Gesetzen und öffentlichen Quellen, ohne Gewähr.
