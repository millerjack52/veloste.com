import {readdir, readFile, writeFile} from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const headers = config.headers.find(rule => rule.source === "/(.*)").headers;
const policy = headers.find(header => header.key === "Content-Security-Policy").value;
// GitHub Pages serves static files. frame-ancestors is valid only in an HTTP header.
const metaPolicy = policy.split("; ").filter(rule => !rule.startsWith("frame-ancestors ")).join("; ");
async function protect(directory) {
  for (const file of await readdir(directory, {withFileTypes: true})) {
    const url = new URL(file.name + (file.isDirectory() ? "/" : ""), directory);
    if (file.isDirectory()) await protect(url);
    else if (file.name.endsWith(".html")) {
      const html = await readFile(url, "utf8");
      const meta = `<meta http-equiv="Content-Security-Policy" content="${metaPolicy}" />`;
      await writeFile(url, html.replace(/<head>/i, `<head>\n    ${meta}`));
    }
  }
}
await protect(dist);
