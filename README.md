# Fundament

Private Lern-App zu Altersvorsorge, Personenabsicherung und Generationenberatung –
Vorbereitung auf die Tätigkeit als Direktionsbeauftragter im Bankenvertrieb.

Statische Web-App (HTML/CSS/JS, kein Build), optimiert für das iPhone (Home-Bildschirm).
Speicherung: localStorage + IndexedDB auf dem Gerät, Cloud-Sync über einen
Cloudflare Worker mit D1. Zugriff nur über Cloudflare Access (E-Mail-Code).

## Aufbau

| Pfad | Inhalt |
|---|---|
| `public/` | App (statische Dateien: `index.html`, `css/`, `js/`, `data/`, `icons/`) |
| `public/js/store.js` | Speicherung (Gerät, Zweitkopie, Tages-Wiederherstellungspunkte, Cloud) |
| `public/js/rechner.js` | 8 Rechner |
| `public/data/zahlen.js` | **Alle Rechengrößen mit Status und Quelle – jährliches Update nur hier** |
| `public/data/karten*.js` | Karteikarten `[id, lektion, stufe, frage, antwort, erklärung, [3 falsche]]` |
| `public/data/lektionen.js` | 30 Lektionen (Vorbereitung 14.12.–03.01., Einarbeitung ab 04.01.) |
| `public/data/fach1–6.js` | Fachtexte je Lektion (Abschnitte, Lückentext, Fallstudie, Quellen) und Karten der Stufe 3 |
| `public/data/fachx1–6.js` | Vertiefungen und häufige Kundenfragen je Lektion |
| `public/data/praxis.js`, `public/data/wissen.js` | Einwände, Kurzschulungen, Anlass-Matrix, Glossar, Radar |
| `worker/index.js`, `worker/api.js` | Worker: `/api/state` (D1-Binding `DB`), sonst statische Dateien |
| `wrangler.jsonc` | Worker-Konfiguration (Assets, D1, Access-Variablen) |
| `public/sw.js`, `public/manifest.webmanifest` | Offline-Fähigkeit, Installation |

Nach Inhaltsänderungen die `?v=`-Nummern in `public/index.html` und `public/sw.js` sowie `CACHE` in `public/sw.js` erhöhen.

## Cloudflare

- **Worker `fundament`** mit diesem Repository verbunden (Workers Builds): jeder Push auf `main` wird mit `npx wrangler deploy` veröffentlicht.
- **D1-Datenbank** `fundament` (EU) als Binding `DB`; die Tabellen legt der Worker selbst an.
- **Cloudflare Access** schützt die workers.dev-Adresse (Login per E-Mail-Code, nur eigene Adresse). `ACCESS_TEAM` und `ACCESS_AUD` in `wrangler.jsonc` aktivieren die Prüfung des signierten Access-Tokens. Ohne diese Werte lehnt `/api/state` jeden Zugriff ab.
- Vorschau-URLs sind abgeschaltet (`preview_urls: false`).

Lokaler Test: `.dev.vars` mit `ALLOW_NO_AUTH=1` anlegen, dann `wrangler dev --local`
(`ALLOW_NO_AUTH` niemals in Produktion setzen).

## Datenschutz

Keine Kunden-, Personal- oder internen Unternehmensdaten eintragen. Inhalte sind eigene
Zusammenfassungen aus Gesetzen und öffentlichen Quellen, ohne Gewähr.
