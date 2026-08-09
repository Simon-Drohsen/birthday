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
| 2 | KK9W-6NGS |
| 3 | OBF2-OKK8 |
| 4 | CPXE-MRHL |
| 5 | HZW8-5004 |
| 6 | AS1K-WTA3 |
| 7 | MLBE-238Y |
| 8 | CRE0-FRYU |
| 9 | IS4M-2PYB |
| 10 | EI65-NMJY |

Format `XXXX-XXXX`. Codes im HTML direkt anpassen falls gewuenscht und den Mitgliedern der Familie separat mitteilen (z.B. per Nachricht). Gross-/Kleinschreibung und der Bindestrich sind beim Eingeben egal (Vergleich normalisiert und ist case-insensitive). Die Codes sind rein clientseitig und dienen nur als spielerische Sperre, kein echter Schutz.

## Lokal ansehen

`index.html` direkt im Browser oeffnen, oder lokalen Server starten:

```
python3 -m http.server 8000
```

und `http://localhost:8000` oeffnen.
