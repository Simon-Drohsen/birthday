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

Jedes gesperrte Kapitel (`div.accordion-item.locked`) hat ein `data-code="..."` Attribut in `index.html`. Die ersten Buchstaben der 9 Codes (Kapitel 2-10) ergeben zusammen "KOCHAMCIE" (Kapitel 2=K, 3=O, 4=C, 5=H, 6=A, 7=M, 8=C, 9=I, 10=E):

| Kapitel | Code |
|---|---|
| 2 | K111 |
| 3 | O287 |
| 4 | C475 |
| 5 | H912 |
| 6 | A031 |
| 7 | M904 |
| 8 | C039 |
| 9 | I026 |
| 10 | E414 |

Codes im HTML direkt anpassen falls gewuenscht (Gross-/Kleinschreibung egal, Vergleich ist case-insensitive) und den Mitgliedern der Familie separat mitteilen (z.B. per Nachricht). Die Codes sind rein clientseitig und dienen nur als spielerische Sperre, kein echter Schutz.

## Lokal ansehen

`index.html` direkt im Browser oeffnen, oder lokalen Server starten:

```
python3 -m http.server 8000
```

und `http://localhost:8000` oeffnen.
