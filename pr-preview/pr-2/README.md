# MBTA Hurry

A one-page phone web app for the walk to the station: it shows when the next subway or light-rail train leaves from the closest stop, and how fast you need to move to catch it.

**Open it: [hurry.zz.gripe](https://hurry.zz.gripe)** and allow location access. To make it feel like an app, add it to your home screen.

| Inbound | Outbound, one tap later | Settings |
|---|---|---|
| <img src="screenshots/inbound.png" width="250" alt="Harvard, inbound, with the next trains listed"> | <img src="screenshots/outbound.png" width="250" alt="Harvard, outbound, with the next trains listed"> | <img src="screenshots/settings.png" width="250" alt="Settings: walking speeds, platform time and saved home"> |

## Using it

- **Answer first.** The page checks as soon as it opens and gives one of four verdicts: *Just walk*, *Hurry!*, *Run!* or *Won't make it*, with the minutes to the train and the walking distance. *Just walk* adds the minutes you have to spare, *Hurry!* and *Run!* add the speed and pace you need, and *Won't make it* adds only the speed it would take. The following trains are listed underneath.
- **Inbound / Outbound.** One tap on the ⇄ button flips the direction. It starts on inbound, meaning toward downtown from that stop.
- **Line.** It picks the line with the closest stop. Use the menu to choose another.
- **HURRY?** Tap to refresh now. While the page is open it also refreshes by itself about every 15 seconds.
- **Settings.** Set your walking, speed-walking and running speeds and the time from the entrance to the platform. You can also save a home spot to use when there is no other location.

## Where the numbers come from

- Train times come from the [MBTA V3 API](https://www.mbta.com/developers/v3-api) (keyless, called directly from the browser).
- Walking distance comes from the [FOSSGIS OSRM foot router](https://routing.openstreetmap.de/) on OpenStreetMap data, measured to the nearest station entrance. If it doesn't answer, the page uses the straight-line distance × 1.3 and says the pace is an estimate.

## Privacy

There is no server behind the page and it stores nothing outside your browser. To get a walking route, your browser sends your coordinates to the FOSSGIS router.

## Running it locally

Static files only: `index.html`, `manifest.json` and the icons, with no build step.

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. If the browser has no location to give, pass one in the URL, for example Harvard Square: `http://localhost:8000/?lat=42.3734&lon=-71.1189`.

## Publishing and previews

GitHub Pages serves the `gh-pages` branch, which `.github/workflows/pages.yml` fills in. Don't edit that branch by hand.

- A push to `main` updates [hurry.zz.gripe](https://hurry.zz.gripe).
- A pull request gets its own copy at `hurry.zz.gripe/pr-preview/pr-N/`, linked in a comment, updated on every push and removed when the PR closes.
- A pull request that changes the page also gets phone-sized screenshots, attached to its Screenshots workflow run.
