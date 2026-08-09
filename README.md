# Happy Birthday, Mama

Einfache Single-Page-Website zum 50. Geburtstag. Keine Navigation, beiges Design, mehrere aufklappbare Kapitel mit Bild und Text pro Element. Kapitel 1 ist frei offen, Kapitel 2-8 sind mit einem einfachen Code gesichert.

## Struktur

- `index.html` - Seiteninhalt: Header, Kapitel 1 frei (`<details>/<summary>`), Kapitel 2-8 mit Code-Sperre (`div.accordion-item.locked`)
- `css/style.css` - Beiges Design, Karten-Layout, responsive fuer Desktop/Tablet/Handy
- `js/app.js` - Logik fuer Code-Sperre (Aufklappen, Code pruefen, Freischalten)
- `img/` - Platz fuer echte Bilder

## Inhalte abfuellen

In `index.html` jedes Kapitel anpassen:
- `TODO: Titel` in `<summary>` bzw. `<button class="accordion-toggle">` ersetzen
- `<div class="placeholder-img"></div>` durch echtes `<img src="img/....jpg" alt="...">` ersetzen
- `TODO: Text ...` Absaetze durch echten Text ersetzen
- Datum im Untertitel im Header eintragen

## Codes fuer Kapitel 2-8

Jedes gesperrte Kapitel (`div.accordion-item.locked`) hat ein `data-code="..."` Attribut in `index.html`. Aktuell einfache Platzhalter-Codes (2222, 3333, ... 8888) - im HTML direkt anpassen und den Mitgliedern der Familie separat mitteilen (z.B. per Nachricht). Die Codes sind rein clientseitig und dienen nur als spielerische Sperre, kein echter Schutz.

## Lokal ansehen

`index.html` direkt im Browser oeffnen, oder lokalen Server starten:

```
python3 -m http.server 8000
```

und `http://localhost:8000` oeffnen.
