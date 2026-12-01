# MBTA Hurry

A one-page phone web app: tap **HURRY?** on the way to the station and it tells you when the next subway or light-rail train leaves from the closest stop, and how fast you need to walk to catch it.

- Train times come from the [MBTA V3 API](https://www.mbta.com/developers/v3-api) (keyless, called directly from the browser).
- Walking distance comes from the [FOSSGIS OSRM foot router](https://routing.openstreetmap.de/) on OpenStreetMap data, with a straight-line fallback.
- Your location stays in your browser; nothing is stored on a server.

Static files only: `index.html`, `manifest.json` and the icons.
