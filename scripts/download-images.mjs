// Copies every Squarespace-hosted image used in content/ into public/images/
// and rewrites the links, so the site keeps working after Squarespace is cancelled.
//
//   npm run images
//
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentDir = path.join(root, "content");
const outDir = path.join(root, "public", "images");
const pattern = /https:\/\/images\.squarespace-cdn\.com\/[^\s)"']+/g;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
  );
}

fs.mkdirSync(outDir, { recursive: true });
const files = walk(contentDir).filter((f) => /\.(md|json)$/.test(f));
const done = new Map();

for (const file of files) {
  let text = fs.readFileSync(file, "utf8");
  const urls = [...new Set(text.match(pattern) ?? [])];
  for (const url of urls) {
    if (!done.has(url)) {
      const clean = url.split("?")[0];
      const name = decodeURIComponent(path.basename(clean)).replace(/[^\w.-]+/g, "-").toLowerCase();
      const res = await fetch(url);
      if (!res.ok) {
        console.warn(`Skipped ${url} (${res.status})`);
        continue;
      }
      fs.writeFileSync(path.join(outDir, name), Buffer.from(await res.arrayBuffer()));
      done.set(url, `/images/${name}`);
      console.log(`Saved ${name}`);
    }
    text = text.split(url).join(done.get(url));
  }
  fs.writeFileSync(file, text);
}

console.log(`Done: ${done.size} image(s) in public/images.`);
