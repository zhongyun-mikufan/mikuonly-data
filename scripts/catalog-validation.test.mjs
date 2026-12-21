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
