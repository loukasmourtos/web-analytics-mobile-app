# Pushoff — interactive mockup (V2)

Pushoff helps skaters find the skatepark that fits **their** style and level, and tells them **when it will be empty**.

This is a clickable mockup: it looks and behaves like the real app, but all data is hard-coded sample data (fictional parks) and nothing is saved between refreshes.

**V2** is the second version, built from the feedback of five reviewer teams. The full write-up of what each team said and what we changed is in **[REPORT.md](REPORT.md)**; the raw responses are in [`reviews/`](reviews/).

## Run it

No build step, no dependencies. Either open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

On a desktop it shows inside a phone frame. For the phone view press `F12`, then `Ctrl+Shift+M` (`Cmd+Shift+M` on Mac) and pick a phone size.

## The two required features

**Recommender system (For You tab).** Each park gets a match score from your styles, level, session goal, distance and the feedback you give. Every card says why it was recommended — and, when the score is low, why it is *not* a match. Tap **"How is this calculated?"** on any park page to see the factors and their weights. Change your level or goal on the Profile tab and the ranking moves.

**Predictive model (crowd forecast).** Every park has an hourly forecast of how busy it will be, for the next seven days. It drives the "Best time to roll" card, the map pins, the best-window highlight and the session planner. You can **check in** at a park, and your report changes the forecast for that hour immediately.

## What changed in V2

| Area | Change | Driven by |
|---|---|---|
| Forecast | **Check-in** button (Quiet / Moderate / Busy) that visibly updates the hour's prediction | 3 teams asked how accurate the forecast is |
| Forecast | **Live count** of skaters at each park, derived from the forecast | Eleni, Nikolaos |
| Forecast | **"How this forecast is made"** panel listing the model's inputs | Anastasia, Nikolaos |
| Forecast | Planner and chart extended from **2 days to 7** | Nikolaos |
| Recommender | **"How is this calculated?"** breakdown of the match score | Anastasia, Nikolaos |
| Recommender | **Negative reasons** shown when a park scores low | Nikolaos |
| Discoverability | Bare ✕ replaced with a labelled **"Not for me"** button | Eleni could not find it at all |
| Discoverability | Filter row moved under the heading, **labelled and showing a result count** | Anastasia never found the existing filters |
| Map | **Category filter** (All / Quiet / Moderate / Busy) | Eleni |
| Map | **Working search** over park names and areas | Nikolaos (the V1 search bar did nothing) |
| Planner | Line stating a session is **private unless you invite people** | Anastasia hesitated here |
| Planner | "Invite crew" **labelled as not built yet** instead of firing a fake toast | Dimitris |

Suggestions we decided *not* to follow — a social feed, in-app chat, replacing the match % with a label, a park comparison screen — are listed with reasons in [REPORT.md](REPORT.md#7-suggestions-we-are-not-following-and-why).

## Screens to click through

1. **Onboarding** — styles, level, goal, then a "building your feed" screen
2. **For You** — labelled filter row with a live count, ranked parks with match %, reasons, cautions, and "Not for me"
3. **Map** — working search, category filter, pins showing the predicted crowd, live count on the selected park
4. **Park page** — match breakdown, check-in, 7-day crowd forecast, "how this forecast is made", features, local tip
5. **Plan a session** — pick any of seven days, with the forecast shown per hour and a privacy note
6. **Sessions** — planned sessions with a forecast re-check tip, plus saved parks
7. **Profile** — edit your taste profile, see your check-in count, and watch the feed re-rank

## Files

| File | What it is |
|---|---|
| `index.html` | page shell |
| `styles.css` | all styling (the V2 additions are in a marked section at the end) |
| `data.js` | fictional parks and the stand-in crowd model |
| `app.js` | screens, navigation, recommender and forecast stand-ins |
| `smoke_test.js` | clicks through every screen and action and checks the output |
| `REPORT.md` | HW2 report: feedback from each team, decisions and justifications |
| `reviews/` | the five raw reviewer responses |

## Tests

```bash
node smoke_test.js
```

It drives every action against a stub DOM — onboarding, filters, search, check-ins, all seven forecast days, the planner, dismiss/undo — and fails if any screen renders `undefined`, `NaN` or `null`, or if a check-in does not move the forecast in the right direction.

## Honest limits of this mockup

- All parks and crowd numbers are **invented sample data**. No live users are involved.
- The recommender and the forecast are **simple stand-ins**, not trained models. They are deterministic functions of the sample data, written so the app behaves the way the real thing would.
- The map is a **drawn illustration**, so it does not pan or zoom. Replacing it with a real map (Leaflet + OpenStreetMap) is the top item for V3.
- Nothing persists — a refresh resets the app to its starting state.
