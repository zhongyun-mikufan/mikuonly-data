import test from "node:test";
import assert from "node:assert/strict";
import { loadSourceCatalog, validateCatalog } from "./catalog-lib.mjs";

test("startTime accepts local 24-hour HH:MM and unknown values", async () => {
  const { catalog, sourceFiles } = await loadSourceCatalog();
  const event = catalog.events[0];
  for (const valid of ["00:00", "13:00", "23:59", null, undefined]) {
    event.startTime = valid;
    assert.equal(validateCatalog(catalog, sourceFiles).length, 0);
  }
});
test("startTime rejects spreadsheet fractions, out-of-range hours or minutes, and nonstrings", async () => {
  const { catalog, sourceFiles } = await loadSourceCatalog();
  const event = catalog.events[0];
  for (const invalid of ["0.75", "0.791666667", "24:00", "19:60", "9:00", "", 0.75]) {
    event.startTime = invalid;
    assert.ok(validateCatalog(catalog, sourceFiles).some(error => error.includes("invalid startTime")), String(invalid));
  }
});

test("related performances retain setlists without live appearances", async () => {
  const { catalog } = await loadSourceCatalog();
  const piano = catalog.eventSongs.find(row => row.id === "EVT-0236-0504-94206");
  assert.equal(piano.performanceType, "instrumental");
  assert.deepEqual(piano.performerIds, []);
  assert.equal(catalog.events.find(event => event.id === piano.eventId).instrumentalTrackCount, 1);
  assert.ok(!catalog.songs.find(song => song.id === piano.songId).eventIds.includes(piano.eventId));
});

test("subseries reference a top-level series and use a supported group", async () => {
  const { catalog, sourceFiles } = await loadSourceCatalog();
  const symphony = catalog.series.find(item => item.id === "SER-014");
  const circles = catalog.series.find(item => item.id === "SER-015");
  for (const item of [symphony, circles]) {
    assert.equal(item.parentId, "SER-004");
    assert.equal(item.group, "related");
  }
  for (const badParent of ["missing", symphony.id, circles.id]) {
    symphony.parentId = badParent;
    assert.ok(validateCatalog(catalog, sourceFiles).some(error => error.includes("invalid series parent")));
  }
  symphony.parentId = "SER-004";
  symphony.group = "typo";
  assert.ok(validateCatalog(catalog, sourceFiles).some(error => error.includes("invalid series group")));
});

test("instrumental tracks cannot credit the original vocalist", async () => {
  const { catalog, sourceFiles } = await loadSourceCatalog();
  const piano = catalog.eventSongs.find(row => row.id === "EVT-0236-0504-94206");
  piano.vocalsText = "鏡音リン";
  assert.ok(validateCatalog(catalog, sourceFiles).some(error => error.includes("instrumental track cannot have vocalsText")));
});

test("related vocals are excluded from both appearance indexes", async () => {
  const { catalog } = await loadSourceCatalog();
  const related = new Set(catalog.events.filter(event => event.seriesId === "SER-015").map(event => event.id));
  assert.equal(related.size, 4);
  assert.ok(catalog.eventSongs.some(row => related.has(row.eventId) && row.performanceType === "miku_solo"));
  for (const song of catalog.songs) {
    assert.ok(![...song.eventIds, ...song.soloEventIds].some(id => related.has(id)));
    assert.ok(![...song.seriesIds, ...song.soloSeriesIds].includes("SER-015"));
  }
});
