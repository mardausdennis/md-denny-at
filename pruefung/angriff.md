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
