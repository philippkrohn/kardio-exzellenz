# Kardio-Exzellenz

Interne Recruiting- und Marketing-Demo für das Facharztzentrum Kardiologie Angiologie Nürnberg.

## Ziel

Die Website zeigt zwei Perspektiven in einer gemeinsamen Demo:

1. **Karriere erleben** – eine mögliche Recruiting-Landingpage für Bewerberinnen und Bewerber.
2. **Strategie verstehen** – die Analyse-, Kampagnen- und Betreuungslogik für die Geschäftsführung.

Die Seite ist rein statisch, responsiv und für GitHub Pages oder Netlify vorbereitet. Es werden keine Formulardaten übertragen und keine Trackingdienste geladen.

## Lokal öffnen

Die Datei `index.html` kann direkt im Browser geöffnet werden. Für ein lokales Webserver-Setup:

```bash
python3 -m http.server 8080
```

Danach im Browser öffnen:

```text
http://localhost:8080
```

## GitHub Pages

Das Repository sollte `kardio-exzellenz` heißen.

1. Dateien in das Repository hochladen.
2. Unter **Settings → Pages** als Quelle **GitHub Actions** auswählen.
3. Der enthaltene Workflow `.github/workflows/pages.yml` veröffentlicht die Seite automatisch nach einem Push auf `main`.

Die spätere URL lautet typischerweise:

```text
https://philippkrohn.github.io/kardio-exzellenz/
```

## Netlify

Das Projekt kann ohne Build-Schritt per Drag-and-drop oder durch Verknüpfung mit GitHub veröffentlicht werden.

- Publish directory: `.`
- Build command: leer lassen

Die Datei `netlify.toml` enthält die nötige Grundkonfiguration.

## Vor einem echten Einsatz prüfen

- Freigabe von Texten, Bildern, Logo und Praxisdaten
- tatsächliche Stellen, Arbeitszeiten, Benefits und Gehaltsangaben
- Verantwortliche Stelle für Bewerbungen und Rückfragen
- Datenschutzerklärung, Einwilligung und Löschfristen
- Tracking- und Consent-Konzept
- Google Ads, Meta Ads und Google Business Zugriffsrechte
- finale Foto- und Videoproduktion
- medizinische Aussagen und berufsrechtliche Anforderungen

## Projektstruktur

```text
kardio-exzellenz/
├── index.html
├── styles.css
├── app.js
├── assets/
├── netlify.toml
├── .nojekyll
└── .github/workflows/pages.yml
```
