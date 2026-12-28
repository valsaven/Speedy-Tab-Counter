# Speedy Tab Counter

An ultra-fast, lightweight tab counter. Built for zero lag and seamless performance even with 500+ tabs.

Shows the number of tabs in each window right on the extension icon.

## Requirements

- [Node.js](https://nodejs.org) 20+
- [pnpm](https://pnpm.io) (`npm install -g pnpm`)

## Install dependencies

```sh
pnpm install
```

## Development (with auto-reload)

```sh
pnpm dev          # Chrome
pnpm dev:firefox  # Firefox
```

WXT builds the extension into `.output/` and launches a browser with it already loaded.

## Build

```sh
pnpm build          # Chrome (MV3) → .output/chrome-mv3
pnpm build:firefox  # Firefox (MV2) → .output/firefox-mv2
pnpm zip            # archive for Chrome Web Store → .output/*.zip
```

Also available:

```sh
pnpm compile        # type-check (tsc --noEmit)
```

## Install in Chrome manually

1. Run `pnpm build`.
2. Open `chrome://extensions`.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the `.output/chrome-mv3` folder.

Done — the extension icon appears in the toolbar and shows the number of tabs in the current window.

## Install in Firefox manually

1. Run `pnpm build:firefox`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on...** and select the `.output/firefox-mv2/manifest.json` file.

Note: a temporary add-on is removed when Firefox restarts. For a permanent install, build an archive (`pnpm zip:firefox`) and upload it to [addons.mozilla.org](https://addons.mozilla.org), or sign it with [web-ext sign](https://github.com/mozilla/web-ext).

## Project structure

```
entrypoints/background.ts  # all logic: tab counting and badges
wxt.config.ts              # WXT config and manifest
public/icon/               # PNG icons 16–128 px
```
