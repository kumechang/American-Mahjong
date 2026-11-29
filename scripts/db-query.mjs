#!/usr/bin/env node
// Prints the rows of one SQL query against the local D1 as a plain table (the review helper that used to live in /tmp).
//   node scripts/db-query.mjs "select slug, published from City where state = 'OH' limit 5"
// A work machine reset removes node_modules: run `npm ci` and `npx wrangler d1 migrations apply DB --local` first.
import { q } from "./lib/crawl-lib.mjs";

const sql = process.argv.slice(2).filter((a) => !a.startsWith("--")).join(" ");
if (!sql) { console.error('usage: node scripts/db-query.mjs "<SQL>"'); process.exit(2); }
const rows = q(sql);
for (const r of rows) console.log(Object.values(r).map((v) => (v === null ? "-" : String(v))).join(" | "));
console.error(`${rows.length} row(s)`);
process.exit(0);
