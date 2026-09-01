import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const source = "https://ahmed-sylla-devops.ahmadseka8940.chatgpt.site";
const destination = new URL("https://ahmad7-git.github.io");

const pages = {
  "/": "index.html",
  "/projets/boutique-react": "projets/boutique-react/index.html",
  "/projets/eggscape": "projets/eggscape/index.html",
  "/projets/anova": "projets/anova/index.html",
};

const assets = [
  "/assets/index-xAt0hfNr.css",
  "/ahmed-sylla.jpg",
  "/Ahmed-Sylla-CV.pdf",
  "/og.png",
  "/favicon.svg",
  "/logos/supinfo.png",
  "/logos/universite-lille.png",
  "/logos/polytech-lille.png",
  "/logos/la-voix-du-nord.png",
];

async function download(pathname, output) {
  const response = await fetch(`${source}${pathname}`);
  if (!response.ok) throw new Error(`${pathname}: HTTP ${response.status}`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, Buffer.from(await response.arrayBuffer()));
}

for (const [route, output] of Object.entries(pages)) {
  const response = await fetch(`${source}${route}`);
  if (!response.ok) throw new Error(`${route}: HTTP ${response.status}`);
  let html = await response.text();
  html = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "")
    .replace(/<style data-vinext-fonts>[\s\S]*?<\/style>/gi, "")
    .replaceAll(source, destination.origin)
    .replaceAll("http://localhost:8080", `${destination.origin}/demos/boutique-react/`)
    .replaceAll("http://localhost:9000", `${destination.origin}/demos/eggscape/`);
  await mkdir(dirname(join(process.cwd(), output)), { recursive: true });
  await writeFile(join(process.cwd(), output), html, "utf8");
}

for (const asset of assets) {
  await download(asset, join(process.cwd(), asset.slice(1)));
}

await writeFile(join(process.cwd(), ".nojekyll"), "", "utf8");
console.log("Copie statique du portfolio terminée.");
