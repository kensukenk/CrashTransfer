# CrashTransfer

Standalone GitHub Pages project website with all 39 supplied example videos.

Intended website: https://kensukenk.github.io/CrashTransfer/

## Contents

- 30 qualitative examples across six scenario categories, with category filters.
- Three reference-conditioning comparisons for scene TC084.
- Six simulation clips, including a three-policy comparison.
- Preview thumbnails and native, click-to-play video controls. Other clips pause when a new clip plays.

Project title, authors, affiliations, overview, and citation are populated from the supplied manuscript. `CrashTransfer.pdf` contains that manuscript.

The main gallery uses one full-width comparison player, six scenario categories, and five thumbnails per category, with previous/next navigation and playback-speed controls. Reference conditioning and simulation videos appear below. Typography uses Palatino Linotype when installed, followed by Palatino and serif fallbacks.

`videos.json` records the original supplemental paths. Source notes on best-of-N selection and simulation log replay are displayed beside the galleries. MP4s are copied without modification.

## Preview

Open `index.html` in a browser, or serve this folder with `python3 -m http.server 8000`.

## Publish

This directory is the root of the standalone `kensukenk/CrashTransfer` repository. Enable GitHub Pages with **Deploy from a branch**, branch **main**, folder **/ (root)**. `.nojekyll` keeps this dependency-free website static. Relative asset links work at `/CrashTransfer/`.

No build tools or external fonts are required.
