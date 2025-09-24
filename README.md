# Red Border (In-page Toggle) — Chrome MV3 Extension

Minimal MV3 extension that adds a floating in-page button to toggle red outlines on all elements.

## Install (Developer Mode)

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode** (top-right).
3. Click **Load unpacked** and select this folder.
4. Open any site. A button appears bottom-right.
5. Click to turn borders **on/off**.

## Files

- `manifest.json` — MV3 config.
- `content.js` — Injects styles and the floating toggle.

## Why this structure

- No permissions. No background.
- Reproducible effect to confirm your extension runs.

## Next steps

- Persist state with `chrome.storage` so pages remember on/off.
- Add a keyboard shortcut with `commands`.
- Convert to a toolbar toggle using `action` + `service_worker`.

## License

MIT
