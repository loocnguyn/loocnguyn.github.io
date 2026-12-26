// Writes the projects, tools and releases pages from projects.json. Run: node build.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const projects = JSON.parse(readFileSync("projects.json", "utf8"));
const pages = {
  projects: { title: "Things I make", description: "Apps, tools and games by loocnguyn.", list: projects },
  tools: { title: "Tools", description: "Free tools by loocnguyn.", list: projects },
  releases: { title: "Recent releases", description: "Apps by loocnguyn to use together with other people.", list: projects.toSorted((a, b) => (b.date ?? "").localeCompare(a.date ?? "")) },
};
const escape = (text) => text.replaceAll(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const day = (date) => new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

for (const p of projects) {
  if (p.art) {
    if (!existsSync(`art/${p.art}.webp`)) throw new Error(`${p.name}: art/${p.art}.webp is missing`);
    continue;
  }
  if (!existsSync(`shots/${p.shot}.webp`)) throw new Error(`${p.name}: shots/${p.shot}.webp is missing`);
  if (!/^#[0-9a-f]{6}$/.test(p.color)) throw new Error(`${p.name}: "color" must look like #b4c4a2`);
  if (p.page === "releases" && !/^\d{4}-\d\d-\d\d$/.test(p.date)) throw new Error(`${p.name}: a release needs a date`);
}

// under the three big cards: games to play in the browser, pictures in games/
const games = ["Dungeon Golf", "Walkies", "Rug Runner", "Hungry Vine", "Trip Hazard", "Let Go", "Bad Umbrella", "Timber Kick"].map((name) => {
  const slug = name.toLowerCase().replaceAll(" ", "-");
  return `<li><a href="https://loocnguyn.itch.io/${slug}">
<img src="../games/${slug}.webp" width="420" height="333" alt="" loading="lazy">
<b>${name}</b></a></li>`;
});

for (const [slug, { title, description, list }] of Object.entries(pages)) {
  const items = list.filter((p) => p.page === slug).map((p, i) => `<li><a href="${escape(p.url)}">
${p.art ? `<img class="art" src="../art/${p.art}.webp" width="640" height="440" alt="">` : `<span class="cover" style="background:${escape(p.color)}"><img src="../shots/${p.shot}.webp" width="640" height="400" alt=""${i > 3 ? ' loading="lazy"' : ""}></span>`}
<span><b>${escape(p.name)}</b><span class="text">${escape(p.text)}</span>${slug === "releases" ? `<time datetime="${p.date}">${day(p.date)}</time>` : ""}</span></a></li>`);
  const nav = Object.entries(pages).filter(([s]) => s !== "projects").map(([s, p]) => `<a href="../${s}/"${s === slug ? ' aria-current="page"' : ""}>${p.title}</a>`).join("\n");
  mkdirSync(slug, { recursive: true });
  writeFileSync(`${slug}/index.html`, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} by loocnguyn</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#191919">
<meta property="og:title" content="${title} by loocnguyn">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://loocnguyn.github.io/${slug}/">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23000'/%3E%3Ctext x='16' y='24' text-anchor='middle' font-family='system-ui,sans-serif' font-size='22' font-weight='700' fill='%23fff'%3El%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="../projects.css">
</head>
<body>
<header>
<a class="back" href="${slug === "projects" ? "../" : "../projects/"}">Back</a>
<a class="me" href="../"><img src="../avatar.jpg" width="36" height="36" alt="">loocnguyn</a>
${slug === "projects" ? "" : `<nav>\n${nav}\n<a href="https://loocnguyn.itch.io">Games</a>\n</nav>\n`}</header>
<main>
<h1>${title}</h1>
<ul>
${items.join("\n")}
</ul>
${slug === "projects" ? `<h2>Play one now</h2>\n<ul class="games">\n${games.join("\n")}\n</ul>\n` : ""}</main>
</body>
</html>
`);
  console.log(`${slug}: ${items.length}`);
}
