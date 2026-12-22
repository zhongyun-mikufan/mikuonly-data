import { execFileSync } from "node:child_process";

const base = process.argv[2];
if (!/^[a-f0-9]{40}$/.test(base)) throw new Error("Expected base commit SHA");
const diff = execFileSync("git", ["diff", "--name-status", "--no-renames", "-z", base, "HEAD", "--", "data/"], { encoding: "utf8" });
const fields = diff.split("\0");
const groups = ["events", "setlists", "songs", "series", "venues", "other"];
const rows = new Map(groups.map(key => [key, { A: 0, M: 0, D: 0 }]));
for (let i = 0; i + 1 < fields.length; i += 2) {
  const group = fields[i + 1].split("/")[1];
  const row = rows.get(group) ?? rows.get("other");
  const status = fields[i];
  row[status === "A" || status === "D" ? status : "M"]++;
}
console.log("## Catalog source changes (files)\n");
console.log("| data/ | Added | Modified | Deleted |\n|---|---:|---:|---:|");
for (const [name, row] of rows) console.log(`| ${name} | ${row.A} | ${row.M} | ${row.D} |`);
if ([...rows.values()].some(row => row.D)) console.log("\nReview deleted files and stable IDs before merging.");
