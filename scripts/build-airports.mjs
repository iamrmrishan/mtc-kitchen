// Builds public/airports-iata.json from assets/airports.json.
// The source file is ~9 MB (every ICAO airfield); the quote form only needs
// airports with an IATA code, and only code, name, city and country.
// Run: npm run airports
import { readFileSync, writeFileSync } from "node:fs";

const source = JSON.parse(readFileSync("assets/airports.json", "utf8"));
const byCode = new Map();

for (const a of Object.values(source)) {
  if (!a.iata || a.iata.length !== 3 || byCode.has(a.iata)) continue;
  // Compact rows: [code, name, city, country]
  byCode.set(a.iata, [a.iata, a.name, a.city || a.name, a.country]);
}

const rows = [...byCode.values()].sort((x, y) => x[2].localeCompare(y[2]));
writeFileSync("public/airports-iata.json", JSON.stringify(rows));
console.log(`wrote ${rows.length} airports`);
