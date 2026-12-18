# Chrome Web Store images

Captured from a production build of `main` on 2026-12-18. It includes the recently opened categories added after version 1.0.1, so ship the next release before or together with these store images, using sample favorites and recent categories in a clean browser profile. No account information, browser tabs, bookmarks or personal settings exports are included.

In the Chrome Web Store Developer Dashboard, open your extension and select **Store listing**. Upload these PNG files individually:

| File | Size | Upload field |
| --- | --- | --- |
| `icon-128.png` | 128 x 128 | Store icon, if requested (also bundled in the extension ZIP) |
| `01-browse.png` | 1280 x 800 | Screenshots, first image: category list with recently opened pinned on top, dark theme |
| `02-last-opened.png` | 1280 x 800 | Screenshots, second image: list reopened at the last opened category, dark theme |
| `03-search.png` | 1280 x 800 | Screenshots, third image: search by name or code, light theme |
| `04-favorites.png` | 1280 x 800 | Screenshots, fourth image: favorites, dark theme |
| `05-options.png` | 1280 x 800 | Screenshots, fifth image: appearance, backup and data controls, light theme |
| `promo-440x280.png` | 440 x 280 | Small promotional tile |

The optional marquee image is not included; leave that field blank. Do not upload `frame.html`, `promo.html`, `captures/` or this README.

## How the screenshots are made

1. `captures/` holds the raw UI captures at device pixel ratio 2: the popup at its real 440 x 620 size, and the Options page full height at 500 px wide. Nothing in them is edited or invented.
2. `frame.html` places one capture next to a short headline. Open it as `frame.html?shot=browse` (or `last-opened`, `search`, `favorites`, `options`) from this folder in Chrome at 1280 x 800, device pixel ratio 1, and capture the viewport. The headlines and captions are in the `SHOTS` table at the bottom of the file.
3. `promo.html` is the source of the promotional tile, captured at 440 x 280, device pixel ratio 1.

Use these images instead of the historical images in `docs/screenshots/`, which include disabled features and different dimensions. Listing images are separate from the extension package, so these assets do not require a ZIP rebuild.
