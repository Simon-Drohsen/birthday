# Happy Birthday, Mama

Einfache Single-Page-Website zum 50. Geburtstag. Keine Navigation, beiges Design, mehrere aufklappbare Kapitel mit Bild und Text pro Element. Kapitel 1 ist frei offen, Kapitel 2-10 sind mit einem einfachen Code gesichert.

## Struktur

- `index.html` - Seiteninhalt: Header, Kapitel 1 frei (`<details>/<summary>`), Kapitel 2-10 mit Code-Sperre (`div.accordion-item.locked`)
- `css/style.css` - Beiges Design, Karten-Layout, responsive fuer Desktop/Tablet/Handy
- `js/app.js` - Logik fuer Code-Sperre (Aufklappen, Code pruefen, Freischalten)
- `img/` - Platz fuer echte Bilder

## Inhalte abfuellen

In `index.html` jedes Kapitel anpassen:
- `TODO: Titel` in `<summary>` bzw. `<button class="accordion-toggle">` ersetzen
- `<div class="placeholder-img"></div>` durch echtes `<img src="img/....jpg" alt="...">` ersetzen
- `TODO: Text ...` Absaetze durch echten Text ersetzen
- Datum im Untertitel im Header eintragen

## Codes fuer Kapitel 2-10

Jedes gesperrte Kapitel (`div.accordion-item.locked`) hat ein `data-code="..."` Attribut in `index.html`. Der Buchstabe von "KOCHAMCIE" wandert pro Kapitel eine Position weiter durch den Code (Format `XXXX-XXXX`, Positionen 1-8, Bindestrich zaehlt nicht mit):

| Kapitel | Code | Buchstabe an Position |
|---|---|---|
| 2 | KKCH-LIGD | 1 (K) |
| 3 | XOVC-EI9Q | 2 (O) |
| 4 | 7DC1-X5SA | 3 (C) |
| 5 | 9B8H-40WZ | 4 (H) |
| 6 | 12H9-A1BR | 5 (A) |
| 7 | GPJZ-UM11 | 6 (M) |
| 8 | BY02-8ACS | 7 (C) |
| 9 | 5RZ8-XA6I | 8 (I) |
| 10 | E71E-OLY2 | 1 (E, Position wieder von vorne) |

Codes im HTML direkt anpassen falls gewuenscht und den Mitgliedern der Familie separat mitteilen (z.B. per Nachricht). Gross-/Kleinschreibung und der Bindestrich sind beim Eingeben egal (Vergleich normalisiert und ist case-insensitive). Die Codes sind rein clientseitig und dienen nur als spielerische Sperre, kein echter Schutz.

## Lokal ansehen

`index.html` direkt im Browser oeffnen, oder lokalen Server starten:

```
python3 -m http.server 8000
```

und `http://localhost:8000` oeffnen.
