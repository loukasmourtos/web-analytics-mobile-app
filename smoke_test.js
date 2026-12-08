// Drives every action in app.js against a stub DOM and checks the rendered HTML.
// Run with:  node smoke_test.js
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const dir = __dirname;
const listeners = {};
const appEl = {
  dataset: {},
  _html: '',
  addEventListener: (type, fn) => { listeners[type] = fn; },
  set innerHTML(v) { this._html = v; },
  get innerHTML() { return this._html; }
};
global.document = {
  getElementById: () => appEl,
  querySelector: () => null,
  activeElement: null
};

// Queue timers instead of running them, so toasts stay visible; flush() runs them.
let timers = [];
global.setTimeout = (f) => { timers.push(f); return timers.length; };
global.clearTimeout = (id) => { if (id) timers[id - 1] = null; };
const flush = () => { const t = timers; timers = []; t.forEach(f => f && f()); };

vm.runInThisContext(
  fs.readFileSync(path.join(dir, 'data.js'), 'utf8') + '\n' +
  fs.readFileSync(path.join(dir, 'app.js'), 'utf8')
);

let failures = 0;
function fail(msg) { console.log('FAIL: ' + msg); failures++; }

function click(action, id, val) {
  listeners.click({ target: { closest: () => ({ dataset: { action, id, val } }) } });
  const html = appEl.innerHTML;
  for (const bad of ['undefined', 'NaN', 'null', '[object']) {
    if (html.includes(bad)) fail(`after ${action}(${id},${val}): found "${bad}"`);
  }
  return html;
}
function type(text) {
  listeners.input({ target: { closest: () => ({ dataset: { input: 'search' }, value: text }) } });
  return appEl.innerHTML;
}
function expect(html, text, label) {
  if (!html.includes(text)) fail(`${label} (missing "${text}")`);
}
function reject(html, text, label) {
  if (html.includes(text)) fail(`${label} (unexpectedly found "${text}")`);
}

/* ---------- onboarding ---------- */
let h = appEl.innerHTML;
expect(h, 'Get started', 'welcome screen');
h = click('start'); expect(h, 'What do you skate?', 'onboarding step 1');
h = click('pickStyle', undefined, 'street'); expect(h, 'disabled', 'Continue disabled with no styles');
h = click('pickStyle', undefined, 'bowl');
h = click('obNext'); expect(h, "What's your level?", 'onboarding step 2');
h = click('setLevel', undefined, 'intermediate');
h = click('obNext'); expect(h, 'What do you want', 'onboarding step 3');
h = click('setGoal', undefined, 'quiet');
h = click('obNext'); expect(h, 'Tuning your feed', 'loading screen');
flush(); h = appEl.innerHTML;

/* ---------- home: V2 filter bar ---------- */
expect(h, 'For you', 'home after loading');
expect(h, 'Filter parks', 'V2: filter row is labelled');
expect(h, ' of 6', 'V2: filter row shows a result count');
expect(h, 'Not for me', 'V2: dismiss control is labelled');
expect(h, 'Best time to roll', 'now card');
expect(h, '% match', 'match badge');

for (const f of ['quiet', 'lit', 'near']) {
  h = click('filter', undefined, f);
  if (!/\d of 6/.test(h)) fail(`filter ${f}: count missing`);
}
h = click('filter', undefined, 'all');

/* ---------- map: V2 search + category filter ---------- */
h = click('tab', undefined, 'map'); expect(h, 'map-bg', 'map screen');
expect(h, 'searchinput', 'V2: real search input');
expect(h, 'of 6 parks shown', 'V2: map result count');
expect(h, 'here now', 'V2: live check-in count on map card');

h = type('olive'); expect(h, 'Olive Yard Plaza', 'search finds a park by name');
reject(h, 'Cinder Pit', 'search excludes non-matching parks');
expect(h, '1 of 6 parks shown', 'search updates the count');
h = type('seafront'); expect(h, 'Harbor Bowl', 'search matches on area too');
h = type('zzzz'); expect(h, 'No parks match', 'empty search state');
h = click('clearMap'); expect(h, '6 of 6 parks shown', 'clear search and filter');
h = type('olive'); h = click('clearSearch'); expect(h, '6 of 6 parks shown', 'clear search button');

for (const c of ['quiet', 'mod', 'busy', 'all']) h = click('mapFilter', undefined, c);
for (const p of PARKS) h = click('mapSel', p.id);

/* ---------- park detail: V2 explanations + check-in ---------- */
h = click('open', 'harbor'); expect(h, 'Crowd forecast', 'park detail');
expect(h, 'How is this calculated?', 'V2: score explanation toggle');
expect(h, 'How this forecast is made', 'V2: forecast explanation toggle');
expect(h, 'Are you at Harbor Bowl?', 'V2: check-in panel');

h = click('toggleMath'); expect(h, 'Matches your styles', 'V2: score breakdown opens');
expect(h, 'Match score', 'V2: breakdown shows the total');
h = click('toggleMath'); reject(h, 'Matches your styles', 'score breakdown closes');

h = click('toggleForecastInfo'); expect(h, 'Check-ins from skaters', 'V2: forecast inputs listed');
expect(h, 'no live users are involved', 'V2: mockup disclaimer');
h = click('toggleForecastInfo');

// a check-in must move the forecast for the current hour
const before = crowdAt(getPark('harbor'), 0, NOW);
h = click('checkin', 'harbor', 'busy');
const after = crowdAt(getPark('harbor'), 0, NOW);
if (!(after > before)) fail(`V2: "busy" check-in did not raise the forecast (${before} -> ${after})`);
expect(h, 'You reported', 'V2: check-in confirmation replaces the buttons');
expect(h, 'livedot', 'V2: checked-in hour is marked on the chart');
const q = getPark('westgate');                      // busy at 5 PM, so "quiet" must pull it down
const qBefore = crowdAt(q, 0, NOW);
h = click('checkin', 'westgate', 'quiet');
const qAfter = crowdAt(q, 0, NOW);
if (!(qAfter < qBefore)) fail(`V2: "quiet" check-in did not lower the forecast (${qBefore} -> ${qAfter})`);

/* ---------- 7-day forecast ---------- */
for (let d = 0; d < 7; d++) {
  h = click('forecastDay', undefined, String(d));
  if (!h.includes('Best window')) fail(`forecast day ${d}: no best window`);
}
h = click('forecastDay', undefined, '0');
h = click('selHour', undefined, '19');
h = click('save', 'harbor');

/* ---------- planner: 7 days + privacy line ---------- */
h = click('plan', 'harbor'); expect(h, 'Plan a session', 'plan sheet');
expect(h, 'Only you can see this', 'V2: privacy line on the planner');
for (let d = 0; d < 7; d++) {
  h = click('planDay', undefined, String(d));
  if (!/% busy/.test(h)) fail(`planner day ${d}: no slots`);
}
h = click('planDay', undefined, '2');
h = click('planHour', undefined, '10');
h = click('planConfirm');
expect(h, 'Your sessions', 'sessions tab after confirming');
expect(h, 'Session added', 'confirmation toast');
expect(h, 'Private — only you can see this', 'V2: session is labelled private');
expect(h, 'Soon', 'V2: Invite crew is labelled as not built');
h = click('removeSession', '1');

/* ---------- negative reasons ---------- */
h = click('tab', undefined, 'profile');
h = click('setLevel', undefined, 'beginner');
h = click('pickStyle', undefined, 'street');   // leave only bowl -> street parks mismatch
h = click('tab', undefined, 'home');
expect(h, 'chip warn', 'V2: low-scoring parks show a caution chip');
h = click('open', 'westgate'); expect(h, 'why bad', 'V2: park page lists why it is not a match');
h = click('closeDetail');

/* ---------- dismiss / undo / restore ---------- */
h = click('tab', undefined, 'profile');
h = click('setLevel', undefined, 'intermediate');
h = click('pickStyle', undefined, 'street');
h = click('tab', undefined, 'home');
h = click('dismiss', 'westgate'); expect(h, "Why isn't", 'dismiss sheet');
h = click('closeSheet');
h = click('dismiss', 'westgate');
h = click('dismissReason', undefined, 'style'); expect(h, 'Undo', 'undo toast');
h = click('undo');
h = click('dismiss', 'olive');
h = click('dismissReason', undefined, 'crowd');
h = click('tab', undefined, 'profile');
expect(h, 'check-in', 'V2: profile shows check-in contribution');
h = click('restoreHidden');
h = click('reset'); expect(h, 'Get started', 'reset returns to welcome');

/* ---------- every park renders on every day ---------- */
click('start'); click('obNext'); click('obNext'); click('obNext'); flush();
for (const p of PARKS) {
  click('open', p.id);
  for (let d = 0; d < 7; d++) click('forecastDay', undefined, String(d));
  click('forecastDay', undefined, '0');
  click('toggleMath'); click('toggleForecastInfo');
  click('plan', p.id); click('closeSheet');
  click('closeDetail');
}

console.log(failures ? `${failures} failure(s)` : 'ALL SMOKE TESTS PASSED');
process.exit(failures ? 1 : 0);
