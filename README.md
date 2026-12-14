# Markdown Live Preview

Paste Markdown into the left pane or open a local UTF-8 file. The preview runs in the browser. Below 900 px the editor sits above the preview. Use **Kopieren** to copy the Markdown, not the rendered text.

**Dein Text bleibt nach dem Neuladen in diesem Browser, bis du auf „Leeren“ klickst.** The app stores the latest text under `md-denny-at:text` in localStorage. Clear it before leaving a shared device. Clearing the editor does not clear the system clipboard or change the file you opened.

Raw HTML and images appear as text. Opening an HTTP, HTTPS or email link is a separate action that sends its destination to your browser or mail app. Diagrams can use local colors and line styles. Links, media or embedded configuration leave the source visible with a note below it. Scripts, syntax grammars and workers ship with the site.

## Setup

```
$ npm ci
```

## Build

```
$ npm run build
$ npm run preview
```

## Local Development

```
$ npm run dev
```

## License
Fork of [Markdown Live Preview](https://github.com/tanabe/markdown-live-preview). Copyright (c) 2020 Hideaki Tanabe, [MIT](LICENSE). Open the site name or the mobile info button for [LICENSE.txt](public/LICENSE.txt) and the generated `THIRD-PARTY-NOTICES.txt`.
