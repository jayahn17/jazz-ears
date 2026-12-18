# Jazz Ears

A history of jazz you can play. Jazz Ears is a small static web app for learning jazz by ear:
eras, people, places, instruments and how they changed.

- **Learn** — a lesson path with hearts, XP and streaks, covering eras, cities, influence and vocabulary.
- **Collection** — musician cards you earn by passing each musician's challenge.
- **3D Stage** — every instrument on a stage you can orbit: see which instruments join and leave in
  each era, follow a recording with timed cues, or play "build the band".
- **Map** — where jazz lived, era by era, with migration arcs.
- **Playlists** — one playlist per country, grouped into regional clusters, each track matched to a
  YouTube video.
- **Search, ear trainer, vocabulary cards.**

## Run it

```bash
python3 serve.py 8118
```

Then open http://localhost:8118. Any static file server works; `serve.py` adds HTTP Range support,
which the local audio player needs for seeking. There is no build step and no dependencies to install.
The map data, fonts, three.js and musician portraits load from public CDNs and Wikipedia at runtime.

## What is not in this repository

**No audio.** The app was built around the recordings of a college History of Jazz course. Those are
copyrighted and are not included. Without them:

- Playlists, the map, the collection, lessons, the instrument stage and vocabulary all work.
- The ear trainer, the per-track players and timed-guide playback are silent.

To use those, put your own copies in `audio/<folder>/<file>.mp3` using the folder and file names
listed in `data.js`.

## Data and its limits

- `data.js` — eras, tracks, people, places, influence links. Written for this app from general
  jazz-history knowledge. Treat it as a study aid, not a reference; corrections are welcome.
- `guides.js` — timed listening cues for 25 recordings. The timings follow the listening guides in
  Mark Gridley's *Jazz Styles*; the wording is condensed and the guides are partial.
- `world.js` — the country playlists outside the United States. These are this app's own picks.
- `youtube.js` — the YouTube video matched to each track by `build_youtube.py`. Each entry has a
  `match` grade: `exact` (same running time as the course recording), `close` (within 12 seconds) or
  `unverified` (matched by title and artist only, so it may be a different version). Videos can be
  removed or blocked by their owners at any time; rerun the script to refresh.
- Column heights on the map count musicians in this app's collection. They are not a census.

## Scripts

- `build_youtube.py` — rebuilds `youtube.js`. Needs `node` and, to compare running times, `ffprobe`
  and local audio.
- `build_guides.py`, `build_search.py` — rebuild local indexes from OCR text of lecture material, if
  you have any. Their outputs are not in the repository.

## Licence

The code and the original text in this repository are released under the MIT licence (see `LICENSE`).
Recordings, videos, photographs and textbooks referred to or linked from the app belong to their
respective owners and are not covered by that licence.
