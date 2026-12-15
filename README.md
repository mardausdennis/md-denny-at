# Markdown Live Preview

[md.denny.at](https://md.denny.at/) previews Markdown as you type. The browser keeps your last text across reloads, so start with a sample on a shared computer

Try `# Shopping list`. You should see a heading without the `#`. Hit **Kopieren** and paste it back into a text editor. The `#` is still there

## On a shared computer

Click **Leeren** before you leave. That clears the editor, not the clipboard or the file you opened

Images and raw HTML show up as text. Opening a link takes you outside the preview

## Working on this fork

From the repo root with Node.js 24 and npm, run:

```sh
npm ci
npm run build
npm run dev
```

The build goes into `dist/`. Open the local address Vite prints to try your edits

For changes to copying or clearing, start in [editor.js](src/editor.js). Send fixes for this site to this fork

Based on [Markdown Live Preview](https://github.com/tanabe/markdown-live-preview) by Hideaki Tanabe, copyright 2020. [MIT license](LICENSE)
