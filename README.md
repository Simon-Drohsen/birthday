# Happy Birthday, Mama

Einfache Single-Page-Website zum 50. Geburtstag. Keine Navigation, beiges Design, mehrere aufklappbare Kapitel mit Bild und Text pro Element.

## Struktur

- `index.html` - Seiteninhalt: Header + 8 aufklappbare Kapitel (`<details>/<summary>`)
- `css/style.css` - Beiges Design, Karten-Layout, responsive fuer Desktop/Tablet/Handy
- `js/app.js` - aktuell leer, `<details>` funktioniert ohne JS
- `img/` - Platz fuer echte Bilder

## Inhalte abfuellen

In `index.html` jedes Kapitel anpassen:
- `TODO: Titel` in jedem `<summary>` ersetzen
- `<div class="placeholder-img"></div>` durch echtes `<img src="img/....jpg" alt="...">` ersetzen
- `TODO: Text ...` Absaetze durch echten Text ersetzen
- Datum im Untertitel im Header eintragen

## Lokal ansehen

`index.html` direkt im Browser oeffnen, oder lokalen Server starten:

```
python3 -m http.server 8000
```

und `http://localhost:8000` oeffnen.
