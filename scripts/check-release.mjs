import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";

const origin = process.argv.find((arg, i) => i > 1 && !arg.startsWith("--")) || "https://www.veloste.com";
async function read(path) {
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200, path);
  return response.text();
}
async function check() {
  const home = await read("/");
  assert.match(home, /href="\/web-developer-brisbane\/#work"/);
  assert.match(home, /href="\/web-developer-brisbane\/#contact"/);
  assert.match(home, /http-equiv="Content-Security-Policy"/i);
  const services = await read("/web-developer-brisbane/");
  assert.match(services, /<form[^>]+method="post"/);
  assert.match(services, /<button[^>]*type="submit"[^>]*disabled/);
  for (const path of ["/terms/", "/accessibility/", "/resources/website-brief-brisbane/"]) {
    const html = await read(path);
    assert.ok(html.includes(`rel="canonical" href="https://www.veloste.com${path}"`), path);
  }
  for (const path of ["/goldenelectric-preview/", "/uptown-workroom/", "/banff-preview/", "/banff-preview-v3/", "/banff-culture-collection/"]) {
    const response = await fetch(new URL(path, origin), {method: "HEAD", signal: AbortSignal.timeout(10000)});
    assert.ok([404, 410].includes(response.status), `${path} returned ${response.status}`);
  }
}
const attempts = process.argv.includes("--wait") ? 20 : 1;
for (let attempt = 1; ; attempt++) {
  try { await check(); break; }
  catch (error) {
    if (attempt >= attempts) throw error;
    await setTimeout(15000);
  }
}
console.log(`Release checks passed for ${origin}.`);
