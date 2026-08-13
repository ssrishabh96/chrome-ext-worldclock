# WorldClock — Multi-Timezone Dashboard

A sleek Chrome extension that displays multiple world clocks in a beautiful dark-themed popup. Track time across cities, compare timezone offsets, and see day/night indicators at a glance.

## Features

- **Live Ticking Clocks** — All clocks update every second with hours, minutes, and seconds
- **65+ Cities** — Comprehensive database covering all major world cities and timezones
- **Day/Night Indicators** — ☀️/🌙 icons show whether it's day or night in each city
- **UTC Offset Display** — See how each timezone compares to your local time
- **Add/Remove Cities** — Searchable city picker with instant filtering
- **Persistent Storage** — Your selected cities are saved and restored across sessions
- **Dark Theme** — Beautiful dark UI that's easy on the eyes
- **Zero Dependencies** — No external APIs, no tracking, works completely offline

## Installation

1. Download or clone this extension
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (top right toggle)
4. Click "Load unpacked" and select this extension's folder
5. Click the WorldClock icon in your toolbar

## Default Clocks

The extension starts with four clocks:
- **Local Time** (auto-detected from your system)
- **New York** (Eastern Time)
- **London** (GMT/BST)
- **Tokyo** (JST)

## How to Use

- **Add a city**: Click the ＋ button, search for a city or timezone, and click to add
- **Remove a city**: Hover over a clock card and click the ✕ button
- **View offset**: Each card shows the UTC offset relative to your local timezone

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: `storage` only (for saving your city selections)
- **APIs Used**: `Intl.DateTimeFormat` for accurate timezone conversions
- **No external network requests** — everything runs locally

## Privacy

WorldClock makes zero network requests. All timezone calculations use the browser's built-in `Intl` API. Your city selections are stored locally via `chrome.storage.local`.

## License

MIT
