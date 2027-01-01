# Please Hold for the Moon

**[Play in your browser](https://baby-grand-amusements.github.io/please-hold-for-the-moon/)** · [Download for offline play](https://github.com/dills122/please-hold-for-the-moon/releases/latest/download/please-hold-for-the-moon.html) · [Deployment status](https://github.com/dills122/please-hold-for-the-moon/actions/workflows/pages.yml)

Nine callers. Four endings. One old telephone exchange that would rather you stayed.

[![A whale floats over the city while fish swim between the sockets of the night switchboard](docs/the-lodger.png)](https://baby-grand-amusements.github.io/please-hold-for-the-moon/)

You’re the night operator for a city of sleeping people. Your first caller is a whale in a suit. He wants to hear the sea. Later in the shift you’ll have to find a number for Yesterday.

This is a short, eerie puzzle game. There’s no time limit or jump scares. All clues work with the sound off.

## Take the night shift

1. Choose **Begin shift** and answer the intake question.
2. Read the request and tap the sockets in the order the caller needs them. You can also drag a cable from the bottom-left plug.
3. Press **Ring**. If you get a wrong number, you can try again. Keep an eye on the clock.

Use **Flip** when the unlisted lines open. Your plugs stay connected across both sides. Check the **Call log** for earlier routes or tap **Hint** if you get stuck. The window changes after each connection. Tap the plus sign for a closer look.

Choose **Redial** after an ending to try another connection. A fresh shift starts at the title screen.

## Controls

| Key | Action |
| --- | --- |
| 1–5 | Select a socket from left to right |
| F | Flip the switchboard |
| Backspace | Undo the last plug |
| Enter | Ring the line or activate the focused button |
| H / L | Open a hint or the call log |
| Escape | Open the menu or close a dialog |

On a phone, turn the screen sideways. The menu has separate music and effects controls. The game respects the browser’s reduced motion setting. When local storage is available, the game remembers your opening choice, shift count, volume settings and endings in that browser.

## Play offline

Download [please-hold-for-the-moon.html](https://github.com/dills122/please-hold-for-the-moon/releases/latest/download/please-hold-for-the-moon.html) and open it directly in a modern browser. The single file includes all nine calls, four endings, artwork, music and license notices. An offline copy may have its own saved progress.

## Build from source

Use Node.js 22. The project includes all the artwork, music and scripts. No server, API keys or package downloads are required.

```sh
npm run check
```

Open **dist/index.html** in a browser. You can copy that single file anywhere to play offline. Run `npm run build` to rebuild after edits.

## Project guide

- `src/index.html` and `src/style.css` define the desk, menus and switchboard.
- `src/play.js` handles the calls, controls, sound and endings.
- `src/haunt.js` and `src/haunt.css` handle the window scenes, interactive effects and passenger puzzle.
- `build.cjs` embeds the source and media in a single HTML file. `check.cjs` checks the assembled script, assets and license notices.

[GitHub Actions](.github/workflows/pages.yml) checks pull requests to `main`. Pushes to `main` and manual runs from that branch also deploy `dist/` to GitHub Pages.

## License and credits

The [MIT license](LICENSE) covers the original game code and build scripts. **Artwork, character designs, screenshots, music, story and dialogue are excluded.** See [NOTICE.md](NOTICE.md) for details and credits.
