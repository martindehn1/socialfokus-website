# Projektstatus

## Dönermap Hamburg (`/doenermap`)

- Karte (MapLibre + CARTO Voyager), PLZ-/Stadtteil-Suche und Ladenliste stehen.
- Ladendaten liegen in `doenermap/assets/js/doenermap.js` (`DOENER_SHOPS`).
- Die meisten Einträge sind noch Platzhalter-Beispieldaten.

### Echte Bewertungen

| Laden | Stadtteil | Martin | Video |
|---|---|---|---|
| Döner Queen | Harburg, Harburger Ring 24, 21073 | 8.5/10 | TikTok verlinkt |

### Datenfelder

- `address` ist optional. Ist sie gesetzt, ersetzt sie „Stadtteil · PLZ" in Karte und Liste
  und wird für den Google-Maps-Link genutzt.
- `googleRating`/`googleCount` dürfen `null` sein — dann steht „noch nicht erfasst".

### Offen

- Google-Bewertung für Döner Queen nachtragen.
- Platzhalter-Läden nach und nach durch echte Tests ersetzen und den Beispieldaten-Hinweis
  in `doenermap/index.html` (Zeilen 69, 84, 92) entfernen, sobald alles echt ist.
