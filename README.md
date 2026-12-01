# On the Way

A scrolling map companion to *On the Way: Waiting, Interaction and Uncertainty on New York City's Access-A-Ride*, a final project for Ethnographic Field Methods (GSOC 5006), The New School, with Professor Terry Williams.

The page moves through a semester of fieldwork on New York City's paratransit service: three go-along rides with two riders, interviews with a social worker and two disability rights organizations, a Disabled in Action meeting, and the Disability Pride Parade. The map on the left moves as the text on the right goes by.

**Live:** https://kangy066.github.io/ontheway/

Yeon-Joo Kang, PhD student, Public and Urban Policy, The New School.

## Running it

Any static server works, because the browser loads `config.js` and the assets as separate files:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## How it is put together

| File | What it holds |
|---|---|
| `index.html` | the shell |
| `config.js` | all of the content: chapters, text, photos, routes, camera positions |
| `script.js` | draws the map and the cards, and handles the scroll |
| `style.css` | type and colour |
| `assets/` | photographs, three short silent clips, and the monthly pickup data |

To change the writing or the map, edit `config.js`. Each chapter is an object with its text, its camera position (`location` or `bounds`), and optional photos, lists, routes and video. Sections and their running order are set in `sections` near the top of the file.

Built with [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/). The token in `config.js` is a Mapbox **public** token (`pk.`), which is designed to be visible in client-side code and is restricted by URL in the Mapbox account.

## Privacy

Pickup and drop-off points are shown at neighbourhood level, never as addresses. Riders are identified by initial only. No faces appear in the photographs, and licence plates and screens are blurred. Routes between stops are approximate.

## Data

`assets/monthly_pickup_shares.csv` holds monthly Access-A-Ride pickup shares within 15, 20 and 30 minutes of the promised time, October 2016 to September 2026, from the MTA's published performance reporting.
