import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const commit = process.argv[2];
if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error("Expected full commit SHA");
const bytes = await readFile("dist/catalog.json");
const { meta, events, eventSongs, songs, venues, series } = JSON.parse(bytes);
const sha256 = createHash("sha256").update(bytes).digest("hex");
if (meta.lyricsSha256) {
  const lyrics = await readFile("dist/lyrics.json");
  if (createHash("sha256").update(lyrics).digest("hex") !== meta.lyricsSha256)
    throw new Error("Lyrics checksum mismatch");
}
const manifest = {
  commit, sha256, schemaVersion: meta.schemaVersion, builtAt: new Date().toISOString(),
  counts: { events: events.length, tracks: eventSongs.length, songs: songs.length,
    venues: venues.length, series: series.length },
};
await writeFile("dist/catalog.json.sha256", sha256 + "  catalog.json\n");
await writeFile("dist/manifest.json", JSON.stringify(manifest, null, 2) + "\n");
