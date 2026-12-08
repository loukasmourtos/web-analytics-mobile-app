# HW2 Report — Pushoff, Mockup V2

**Course:** AUEB, Department of Informatics
**Team:** Loukas Mourtos, Pandelis Bachas , Stathis Sofikitis (Team number 4)
**App:** Pushoff — finds the skatepark that fits your style and level, and predicts when it will be empty.
**V1 repo:** `<repo link>`
**Review round:** `<dates>`

---

## 1. Summary

Five reviewer teams used the V1 mockup and answered a ten-question feedback form. The headline result is that the **core idea landed**: all five reviewers independently described Pushoff as "an app for skaters to find parks that match their preferences and see how busy they are", without reading the README. Nobody misunderstood what the app was for.

Three findings came up strongly enough to drive V2:

1. **The crowd forecast is believed but not trusted.** Every reviewer found the chart clear, but three separately asked the same question: *where do these numbers come from?* This is the single most repeated piece of feedback.
2. **Two existing features were never found.** One reviewer could not find the "not for me" (hide) button at all, and another manually opened every park to find a quiet time — not realising a "Quiet now" filter already existed on the home screen. These are discoverability failures, not missing features.
3. **The match % is trusted when the reasons are visible, confused when they are not.** Three reviewers trusted it precisely because each card explains *why*. One found the number itself arbitrary and suggested removing it.

V2 therefore focuses on **making the prediction credible** and **surfacing what already exists**, rather than adding new sections to the app.

---

## 2. Method

- **Reviewer teams:** five teams, as assigned in the course spreadsheet. Each is identified below by the name of the team member who submitted the response.
- **Procedure:** each team received the repo link with instructions to run the mockup (download ZIP → open `index.html` → `F12`, `Ctrl+Shift+M` for the phone view) and was asked to use it for roughly ten minutes **before** reading the questions or the README.
- **Format — stated plainly:** the assignment asks for interviews. Because of scheduling across five teams, feedback was collected **in writing by email** using a structured ten-question form, not in live conversation. The questions were the same ones we would have asked in an interview (see `INTERVIEW_GUIDE.md`), including one guided task. The trade-off is that we could not ask live follow-up questions, so some answers are shorter than an interview would have produced. The raw responses are stored in `/reviews/` in this repo.
- **Language:** three teams answered in Greek and two in English. Greek answers are translated below, with the original kept for key points.

### Limitation worth recording

**Three of the five reviewers told us they do not skate** (Dimitris and Eleni said so explicitly; Alexandros answered conditionally, "if I was interested in skating"). This matters when reading the results:

- Their answers to *"would you download this?"* carry little weight, and we have not treated them as a signal about demand.
- More importantly, **no reviewer could judge whether the park data, features or crowd patterns are realistic.** The usability feedback is valid — a confusing button is confusing to anyone — but domain feedback is missing. We note this as the main gap to close before V3.

---

## 3. Feedback by team

### Team A — Anastasia Kokkala

| Question | Response |
|---|---|
| Who it's for / what it does | "For skaters who want to find nearby skateparks, see how busy they are and arrange sessions." |
| First thing tried | Scrolled the home screen to see which parks exist and what information they show. |
| Where they hesitated | The **Plan Session** button on the park page — it was not clear whether the session becomes public or stays private. *("δεν ήταν ξεκάθαρο αν το session γίνεται δημόσιο ή μένει μόνο για μένα")* |
| Guided task | Completed it, **but had to open parks one by one to see the charts**, instead of having a "few people" filter from the start. |
| Recommender | The reasons (e.g. park style) made sense, **but the match % seemed somewhat random** without having set preferences first. |
| Crowd forecast | "Very clear at a glance." Would use it — **especially if it said where the data comes from (e.g. live users).** |
| Unclear wording | The match % — it does not explain how it is calculated. |
| Should be added | A "Quiet" filter on the home screen, and an indicator of whether a park has lights for night skating. |
| Should be removed | The match % could just be a label (e.g. "Street spot", "For beginners"). |
| Would download? | Yes — **provided enough local skaters used it so the crowd estimates are accurate.** "Knowing whether a park is full before you set off solves a very practical problem." |

### Team B — Alexandros Kostopoulos

| Question | Response |
|---|---|
| Who it's for / what it does | "Anyone who likes to skate, or [wants to] get into skating." |
| First thing tried | Select his skating preferences. |
| Where they hesitated | "Nowhere, everything went smoothly." |
| Guided task | "I managed to organize the said activity. Nothing was hard to plan." |
| Recommender | "Yes 100%, I would trust the recommendations. Every card made sense to me." |
| Crowd forecast | "Very clear… based on the crowd chart I can easily decide when to go." |
| Unclear wording | "No, everything was crystal clear." |
| Should be added | **A social-media-style feed** to upload photos or videos of skating accomplishments. |
| Should be removed | "Nothing, everything was quite simple." |
| Would download? | "If I was interested in skating as an activity I would definitely download this application." |

> *Note: this is the most positive response of the five and contains no friction points. We treat it as confirmation that the main flow is not broken, but not as evidence that nothing needs improving — the other four responses each found something.*

### Team C — Dimitris Stathakis

| Question | Response |
|---|---|
| Who it's for / what it does | "People involved with skateboarding, to find the right places based on their preferences and experience level." |
| First thing tried | Set preferences, then tapped the park with the **highest match %**. |
| Where they hesitated | **Was not sure how the "invite crew" link works.** Assumed it would be added in the real app later. |
| Guided task | "Found it without any particular effort." |
| Recommender | Would trust the match % **because it lists the reasons**, which matched his preferences and skill level. |
| Crowd forecast | "It was clear and would be useful in helping me decide." |
| Unclear wording | None. |
| Should be added | **A comparison feature between different parks.** |
| Should be removed | Nothing. |
| Would download? | No — "I don't do skating, so it wouldn't be useful to me." |

### Team D — Eleni Koliotasi

| Question | Response |
|---|---|
| Who it's for / what it does | "For finding suitable places for skateboarding. By entering some personal preferences it helps you find the right park near you for the best experience." |
| First thing tried | Set preferences, then looked at every recommendation, the distance of each place and the percentages. |
| Where they hesitated | **Could not manage to hide a recommendation that did not suit her** — and therefore could not make sense of "restore hidden" either. *("Δεν κατάφερα να κάνω hide κάποια επιλογή που δεν μου ταίριαζε, επομένως και το restore hidden")* |
| Guided task | "Very easy, because the simplicity of the app guides you to book your own session." |
| Recommender | Would trust it. The **"What's here" panel** helps the user judge for themselves whether a park suits them. |
| Crowd forecast | Clear — "I would definitely try going based on it." |
| Unclear wording | **"Restore hidden"**, because she could not find the hide option in the first place. |
| Should be added | 1. A **check-in** option at a park, so the crowd predictions are more accurate.<br>2. Add skater **friends** and see which park they are checked in at.<br>3. On the map, an option to **show only one category** (e.g. Quiet) instead of all at once. |
| Should be removed | Nothing — "the app is quite simple." |
| Would download? | Only reason not to is that she does not do the sport. "Very useful for those who do, especially beginners who don't know the right places to practise." |

### Team E — Nikolaos Roxanis

| Question | Response |
|---|---|
| Who it's for / what it does | "Skateboarders who want to find skateparks that match preferences." |
| First thing tried | Completed onboarding (style, skill level, session goal), then explored For You. |
| Where they hesitated | Navigation itself "feels smooth and straightforward", but: **the search bar doesn't work, and I can't move the map** to check the parks close to me. |
| Guided task | Easy to plan — **but there were only two date choices, today and tomorrow.** More options would be better. |
| Recommender | "A nice touch is that each park explains why it is a match next to the percentage." Suggests: **also give a reason why it is *not* a match when the percentage is low.** |
| Crowd forecast | — (addressed in his closing remark below) |
| Should be added | More **profile customisation**; **communities and chats** in the app. |
| Would download? | "An amazing app for skaters, easy to navigate and I would consider downloading it. **The only drawback would be how accurate the crowd forecasting is.**" |

---

## 4. Cross-team analysis

Counting how many teams raised each point, since repeated feedback is stronger evidence than a single opinion:

| Theme | Teams raising it |
|---|---|
| Can the crowd forecast be trusted / where does the data come from | **3** (Anastasia, Eleni, Nikolaos) |
| Match % is unclear or needs more explanation | **2** (Anastasia, Nikolaos) |
| Filtering by crowd level is hard to reach (home or map) | **2** (Anastasia, Eleni) |
| Something social (feed, friends, chat) | **3** (Alexandros, Eleni, Nikolaos) |
| Hide / "not for me" button cannot be found | 1 (Eleni) |
| Map is not interactive (search dead, cannot pan) | 1 (Nikolaos) |
| Session planner limited to two days | 1 (Nikolaos) |
| Unclear whether a planned session is private or public | 1 (Anastasia) |
| "Invite crew" purpose unclear | 1 (Dimitris) |
| Park-to-park comparison | 1 (Dimitris) |

Two observations shaped our decisions:

**(a) Two of the complaints were about features that already exist.** Anastasia asked for a "Quiet" filter and a "lit at night" indicator — V1 already has both, as filter chips on the home screen and a "Lit at night" line on each card. She never found them. Eleni could not find the hide button, which is a small white X on the card image. The correct response is not to build these features again, but to **make them visible**. This was the most useful thing the review round told us, and we would not have found it ourselves.

**(b) The strongest signal is about trust, not about features.** Nobody struggled to read the forecast chart — they struggled to believe it. Anastasia would use it "especially if it said where the data comes from"; Eleni proposed check-ins specifically to make the predictions more accurate; Nikolaos named forecast accuracy as the app's only drawback. Three reviewers arrived at the same concern from three directions. That makes credibility of the prediction the main job of V2.

---

## 5. Decisions

| # | Feedback | Teams | Decision | Justification |
|---|---|---|---|---|
| 1 | Forecast accuracy / data source unclear | A, D, E | **Implement** | Most repeated finding. Adding a visible "check in" action and a line stating what the forecast is built from turns an unexplained number into a claim the user can inspect. Directly strengthens the required predictive feature. |
| 2 | Add a check-in so predictions improve | D | **Implement** | Same as #1. Also the cheapest way to show *how* the model would get real data, which is what the other two reviewers were implicitly asking for. |
| 3 | Hide / "not for me" button undiscoverable; "restore hidden" meaningless as a result | D | **Implement** | A blocking usability bug. The feedback loop is part of the recommender; if nobody can find it, the recommender cannot learn. Replace the bare X with a labelled control. |
| 4 | Match % — explain how it is calculated | A, E | **Implement** | Two teams asked. Fix by adding an expandable "How is this calculated?" breakdown on the park page, showing the factors and their weights. |
| 5 | Replace the match % with a plain label ("Street spot", "For beginners") | A | **Not followed** | Three other teams (B, C, D) explicitly said the percentage **plus** the stated reasons was what made them trust the recommendations; Dimitris used the highest-% park as his entry point. Removing the number would cost us what four reviewers valued in order to fix one reviewer's problem. The underlying complaint — that the number is unexplained — is addressed by #4 instead. |
| 6 | "Quiet now" filter on the home screen | A | **Implement as a visibility fix** | The filter already exists. The chips sit below a large dark card and look similar to the beige "reason" chips on each park card, so they read as decoration. V2 moves them directly under the heading, labels the row ("Filter:"), and shows the result count so the row clearly acts on the list. |
| 7 | Indicator for lights at night | A | **No new feature; visibility fix** | Already present on the cards ("Lit at night"), as a home filter, and as "Floodlights" in each park's features. Covered by #6. Recorded here so it is clear we did not ignore it. |
| 8 | Filter the map by one category (e.g. only Quiet) | D | **Implement** | Small change, and it makes the prediction usable at a glance instead of pin by pin — the same problem Anastasia hit in the guided task. |
| 9 | Search bar does nothing | E | **Implement (partially)** | A dead control in a mockup damages credibility. V2 makes it filter parks by name and area. |
| 10 | Cannot pan or zoom the map | E | **Deferred to V3** | Correct criticism — the map is a drawn illustration. Replacing it with a real map (Leaflet + OpenStreetMap) is a structural change and a bigger piece of work than the V2 window allows. Recorded as the top item for V3; #8 and #9 reduce the pain meanwhile. |
| 11 | Planner offers only today and tomorrow | E | **Implement** | Cheap and removes a genuine limit. V2 offers seven days. |
| 12 | Unclear whether a planned session is private or public | A | **Implement** | One line of copy on the planner sheet ("Only you can see this unless you invite people"). Low cost, removes a hesitation at the main conversion point of the app. |
| 13 | "Invite crew" purpose unclear | C | **Implement** | Same class of problem as #12. The button fires a placeholder toast; V2 labels it honestly so reviewers are not left guessing. |
| 14 | Give a reason why a park is *not* a match when the score is low | E | **Implement** | Makes the recommender honest rather than relentlessly positive, and costs little. Also partly answers #4: seeing a negative reason explains what the score reacts to. |
| 15 | See which park your friends are checked in at | D | **Implement in reduced form** | We will show **anonymous check-in counts** ("4 skaters here now") but not a friends list. The anonymous version delivers the stated benefit — knowing whether people are there — and feeds the forecast, without requiring accounts, a social graph or privacy handling that a mockup cannot honestly represent. |
| 16 | Social feed for photos and videos of tricks | B | **Not followed** | This is a different product. The assignment requires the app to be built around a recommender and a predictive model; a media feed serves neither, and it is the part of a social app that is most expensive to fake convincingly. Three teams asked for *something* social, so the need is real — we address its most useful form through #15 and record the rest for V3. |
| 17 | Communities and chats | E | **Not followed** | Same reasoning as #16. Chat would dominate the interface and push the forecast and recommendations into the background, which are the two things this assignment is assessed on. |
| 18 | Park-to-park comparison screen | C | **Deferred** | Only one team asked, and the For You ranking plus the map already compare parks implicitly — the match % *is* a comparison. A dedicated comparison screen would add a whole section for a need that is partly served. Reconsider for V3 if it recurs. |
| 19 | More profile customisation | E | **Deferred** | Cosmetic. It does not improve either required feature, and the Profile tab's current job — editing the taste profile and watching the feed re-rank — is the part reviewers responded to. |

---

## 6. Changes made in V2

All twelve changes below are implemented in this repository. `smoke_test.js` exercises each of them; run `node smoke_test.js` to check. Grouped by the problem each one solves.

### A. Make the prediction credible *(decisions 1, 2, 15)*

1. **Check-in button** on each park page: "I'm here — how busy is it?" with Quiet / Moderate / Busy. Submitting it visibly nudges the current hour's bar and shows a confirmation.
2. **Live check-in count** on park pages and map cards ("4 skaters checked in this hour"), anonymous.
3. **"How this forecast is made"** line under the chart, naming the inputs: past check-ins, day of week, time of day and weather — and stating plainly that the mockup uses sample data.

### B. Surface what already exists *(decisions 3, 6, 7)*

4. Replace the bare X on park cards with a **labelled "Not for me" control**, so the recommender's feedback loop is findable and "Restore hidden" has a meaning.
5. **Promote the filter row**: move it directly under the "For You" heading, give it a visible label, and show how many parks match.

### C. Make the map and search do something *(decisions 8, 9)*

6. **Map category filter**: All / Quiet / Moderate / Busy.
7. **Working search** over park names and areas.

### D. Remove friction in the planner *(decisions 11, 12, 13)*

8. **Seven days** in the session planner instead of two.
9. **Privacy line** on the planner sheet.
10. **Honest labelling** of the "Invite crew" placeholder.

### E. Make the recommender honest *(decisions 4, 14)*

11. **"How is this calculated?"** breakdown on the park page, showing the factors behind the score.
12. **Negative reasons** on low-scoring parks (e.g. "Harder than your level", "5.6 km away").

### Where to find them in the code

| Change | File | What to look for |
|---|---|---|
| Check-ins feeding the forecast | `app.js` | `effCrowd()`, `checkinsAt()`, `checkinPanel()` |
| Live count | `app.js`, `data.js` | `liveCount()`, the `regulars` field on each park |
| Forecast explanation | `app.js` | `forecastPanel()` → `infobox` |
| Score breakdown | `app.js` | `scoreParts()`, `matchPanel()` |
| Negative reasons | `app.js` | `cautions()` |
| Labelled "Not for me" | `app.js`, `styles.css` | `parkCard()`, `.notforme` |
| Promoted filter row | `app.js`, `styles.css` | `home()` → `filterBar`, `.filterbar` |
| Map filter and search | `app.js` | `searched()`, `mapScreen()`, the `input` listener |
| 7-day planner | `app.js` | `DAY_COUNT`, `dayType()`, `sheet()` |
| Privacy line and honest labels | `app.js` | `.privacy` in `sheet()`, `sessionsScreen()` |

---

## 7. Suggestions we are not following, and why

| Suggestion | Raised by | Why not |
|---|---|---|
| Replace the match % with a plain label | Anastasia (A) | Four reviewers used or praised the percentage; three named it as the reason they would trust the recommendations. We fix the real complaint — that it is unexplained — rather than remove it. |
| Social feed with photos and videos | Alexandros (B) | Serves neither of the two features the app is assessed on, and would turn the product into a different app. The underlying wish for a social element is addressed in reduced form through anonymous check-ins. |
| Communities and chats | Nikolaos (E) | Same reasoning. Chat would take over the interface and relegate the forecast and recommender. |
| Park comparison screen | Dimitris (C) | Partly served already by the ranked For You list and the map; a single request does not justify a whole new section. Deferred, not rejected. |
| More profile customisation | Nikolaos (E) | Cosmetic, and does not improve either required feature. Deferred. |
| Interactive pan/zoom map | Nikolaos (E) | Valid, but a structural change (real map library and tile source) rather than a V2 adjustment. Top of the V3 list; mitigated for now by map filtering and working search. |

---

## 8. What we learned

The most valuable finding was not a missing feature but a **visibility failure**: two reviewers asked us to build things the app already had. We had assumed that a feature that exists and works is a feature that is used, and a ten-minute test with strangers disproved that immediately.

The second was that **clarity and trust are different problems**. Every reviewer said the crowd chart was clear; three still would not rely on it. Making a prediction legible does not make it believable — users want to know what it is built from. V2's main work follows from that.

Finally, the review round itself has a gap we should close. Three of five reviewers do not skate, so nothing in this round tested whether the parks, features and crowd patterns are plausible to someone who actually uses skateparks. **Before V3 we intend to put the app in front of at least two real skaters**, and to test the pan-and-zoom map that this round told us we are missing.
