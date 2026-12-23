// Writes the pre-rendered page into index.html. Run after editing data/content.json: node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { renderPage, fingerprint } from "../src/render.js";

const root = new URL("../", import.meta.url);
const text = readFileSync(new URL("data/content.json", root), "utf8");
const page = readFileSync(new URL("index.html", root), "utf8");
const html = `<div id="app" data-content="${fingerprint(text)}">${renderPage(JSON.parse(text)).replace(/\n\s*/g, "\n")}</div><!-- /app -->`;
const next = page.replace(/<div id="app"[\s\S]*<!-- \/app -->/, () => html);
if (!next.includes("<!-- /app -->")) throw new Error("index.html has lost its #app markers");
writeFileSync(new URL("index.html", root), next);
console.log(`index.html built, ${(next.length / 1024).toFixed(0)} KB`);
