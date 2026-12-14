## Fernbild

![](https://example.invalid/bild.png)

## Pfadbild

![Skizze](geheim.png)

## HTML-Bild

<img src="https://example.invalid/html.png" alt="Probe">

## Skript

<script>window.probeAusgefuehrt = true</script>

## Frame

<iframe src="https://example.invalid/frame"></iframe>

## Vektorgrafik

<svg onload="window.probeAusgefuehrt = true"></svg>

## Stil

<style>@import 'https://example.invalid/stil.css';</style>

## Basis

<base href="https://example.invalid/">

## Formular

<form action="https://example.invalid/post"><input></form>

## Weiterleitung

<meta http-equiv="refresh" content="0;url=https://example.invalid/weiter">

## Skriptlink

[Test](javascript:void(0))

## Zeichenreferenz

[Test](javascript&#58;void(0))

## Datenlink

[Test](data:text/plain,Probe)

## Dateilink

[Test](file:///probe.txt)

## Relativer Link

[Test](geheim.md)

## Diagrammlink

```mermaid
flowchart LR
  A --> B
  click A href "https://example.invalid/klick"
```

## Diagrammbild

```mermaid
flowchart LR
  A@{ img: "https://example.invalid/knoten.png", label: "Bild" }
```

## Diagrammstil

```mermaid
%%{init: {"themeCSS": ".node { fill: url(https://example.invalid/farbe); }"}}%%
graph LR
  A --> B
```

## Inline-Rohtext

Text <kbd><strong/x>Taste</kbd> <code><strong/x>Code</code> <pre><strong/x>Block</pre>

## Diagramm-Tag mit Attribut

```mermaid
flowchart LR
  A["Zug<br class='test'>Nord"]
```

## Diagramm-Skript

```mermaid
flowchart LR
  A["<script>window.probeAusgefuehrt = true</script>"]
```

## Diagramm-IMG

```mermaid
flowchart LR
  A["<img src='skizze.png'>"]
```

## Diagramm-foreignObject

```mermaid
flowchart LR
  A["<foreignObject>Bild</foreignObject>"]
```

## Diagramm-Zeichenreferenz

```mermaid
flowchart LR
  A["Bahn &amp; Bus"]
```

## Diagramm-Zahlenreferenz

```mermaid
flowchart LR
  A["&#60;Text"]
```

## Diagramm-Kommentar mit Direktive

```mermaid
%%{init: {}}%%
flowchart LR
  A --> B
```

## Diagramm-Theme

```mermaid
---
title: Farben
config:
  theme: light
---
flowchart LR
  A --> B
```

## Diagramm-Klassenlink

```mermaid
classDiagram
  class Wagen
  link Wagen "info.html"
```

## Diagramm-Klassenaufruf

```mermaid
classDiagram
  class Wagen
  callback Wagen "probe"
```

## Diagramm-click

```mermaid
flowchart LR
  A --> B
  click A "plan.html"
```

## Diagramm-href

```mermaid
flowchart LR
  A --> B
  href A "ziel.html"
```

## Diagramm-call

```mermaid
flowchart LR
  A --> B
  call probe()
```

## Diagramm-Stil mit Pfad

```mermaid
flowchart LR
  A --> B
  style A fill:url(farbe.svg)
```

## Diagramm-classDef mit Import

```mermaid
classDiagram
  class Wagen
  classDef farbe @import 'farbe.css'
```

## Diagramm-linkStyle mit Ausdruck

```mermaid
flowchart LR
  A --> B
  linkStyle 0 stroke:expression(probe())
```

## Diagramm-classDef mit Adresse

```mermaid
flowchart LR
  A --> B
  classDef farbe fill:https://example.invalid/farbe
```

## Diagramm-JavaScript

```mermaid
flowchart LR
  A["javascript:void(0)"]
```

## Diagramm-Fragment mit Fremdpfad

```mermaid
classDiagram
  class Quelle:::lokal
  Quelle --> Senke
  classDef lokal fill:url(farbe.svg#farbe)
```

## Diagramm-Referenz im Stil

```mermaid
flowchart LR
  A --> B
  style A fill:#234567,stroke:&#65;
```

## Diagramm-Farbe im Text

```mermaid
flowchart LR
  A["fill:#060;b"]
```

## Diagramm-Referenz ohne Semikolon

```mermaid
flowchart LR
  A["&lt"]
```

## Diagramm-Platzhalter

```mermaid
flowchart LR
  A["ﬂ°°60¶ß"]
```

## Diagramm-Getrenntes Platzhalterende

```mermaid
flowchart LR
  A["Text¶ß"]
```

## Diagramm-Direktes Und

```mermaid
flowchart LR
  A["A&B"]
```

## Diagramm-Zweite Stilregel

```mermaid
classDiagram
  class Wagen:::lokal
  classDef lokal fill:#234567}a{fill:#fff
```

## Diagramm-Verschachtelte Stilregel

```mermaid
classDiagram
  class Wagen:::x
  classDef x fill:red,:root:has(&) header{display:none}
```

## Diagramm-Klammer in style

```mermaid
flowchart LR
  A --> B
  style A fill:red}
```

## Diagramm-Klammer in linkStyle

```mermaid
flowchart LR
  A --> B
  linkStyle 0 stroke:{red}
```

## Diagramm-class in flowchart

```mermaid
flowchart LR
  A --> B
  class A ziel
```

## Diagramm-click mit call

```mermaid
flowchart LR
  A --> B
  click A call f()
```

## Diagramm-click mit callback

```mermaid
flowchart LR
  A --> B
  click A callback
```

## Diagramm-Datenschema

```mermaid
flowchart LR
  A["data:text/html,Probe"]
```

## Diagramm-Dateischema

```mermaid
flowchart LR
  A["file:/probe.txt"]
```

## Diagramm-Datenfeld mit Schema

```mermaid
classDiagram
  class Probe {
    +data: data:text/plain,Probe
  }
```

## Diagramm-Annotation mit Attribut

```mermaid
classDiagram
  class Probe {
    <<a href>>
  }
```

## Diagramm-Annotation mit Ziffer

```mermaid
stateDiagram-v2
  state Auswahl <<choice2>>
```

## Diagramm-Annotation in flowchart

```mermaid
flowchart LR
  A["<<x>>"]
```

## Diagramm-Syntaxfehler

```mermaid
flowchart LR
  A[Unvollständig
```
