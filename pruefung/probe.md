# Über den See

„Grüße aus Österreich“, schrieb Mira am Ufer.
Der nächste Zug hält in zwölf Minuten. [Fahrplan](https://example.invalid/plan)

```ts
const ziel: string = "Wien";
// Zurück über Linz
const gleis = 4;
```

| Ort | Abfahrt | Gleis |
| :--- | :---: | ---: |
| Zürich | 09:15 | 4 |
| München | 12:40 | 8 |

## Gepäck

- Rucksack
  - Schlüssel
  - Regenjacke
- [x] Fahrkarte
- [ ] Getränk

> Prüfe vor der Abfahrt das Gleis.

### Notizen

Unter C:\Proben\_reise\plan.md steht `a < b && b > c`.

1. Einsteigen
2. Platz suchen

---

#### Strecke

```mermaid
graph LR
  A[Zürich] --> B[München]
  B --> C[Wien]
```

##### Daten

```python
if 3 < 5:
    print("Äpfel & Öl")
```

```powershell
Get-Date -Format 'HH:mm'
```

```json
{"ort": "München", "größe": 2}
```

###### Änderung

```diff
- Sommer
+ Herbst
```

**Beschriftungen und Kommentar**

```mermaid
flowchart LR
  %% Umstieg in Linz
  A["Zug<br>Nord"] --> B["Bus<br/>Süd"]
  B --> C["Bahn & Bus"]
```

**Farbe und Linien**

```mermaid
flowchart LR
  A[Start] --> B[Ziel]:::ziel
  style A fill:#234567,stroke:#abc;
  classDef ziel fill:#335544,color:#eeeeee
  linkStyle 0 stroke:#bbccdd,stroke-width:3px
```

**Lokaler Verweis**

```mermaid
classDiagram
  class Quelle:::lokal
  Quelle --> Senke
  classDef lokal fill:url(#farbe)
```

**Verbindung**

```mermaid
sequenceDiagram
  Gast->>Schalter: Fahrkarte
  Schalter-->>Gast: Buchung
  Gast->>Schalter: API call
  Schalter-->>Gast: callback erhalten
```

**Wagenklasse**

```mermaid
classDiagram
  class Wagen:::markiert {
    +int plaetze
    +data: Map
    +file: String
  }
  class Zug {
    <<interface>>
    +int nummer
  }
  Zug --> Wagen
  classDef markiert fill:#224466,color:#eeeeee
```

**Reisezeiten**

```mermaid
gantt
  title Reiseplan
  dateFormat YYYY-MM-DD
  section Strecke
  Hinfahrt :hin, 2026-03-01, 1d
  Heimfahrt :nach, after hin, 2d
```

**Feldnamen**

```mermaid
flowchart LR
  A["metadata: Datum"] --> B["profile: Gast"]
```

**Umsteigen**

```mermaid
stateDiagram-v2
  state Entscheidung <<choice>>
  Ankunft --> Entscheidung
  Entscheidung --> Weiterfahrt: Anschluss
  Entscheidung --> Warten: Verspätung
```
