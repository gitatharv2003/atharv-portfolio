import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";
import { startPreview } from "./preview-server.mjs";

const assets = new URL("../dist/assets/", import.meta.url);
const files = (await readdir(assets)).filter((name) => name.endsWith(".js"));
let javascript = 0;
for (const file of files)
  javascript += gzipSync(await readFile(new URL(file, assets))).length;
assert.ok(
  javascript < 200000,
  `JavaScript gzip budget exceeded: ${javascript} bytes`,
);
const server = await startPreview(4175);
let browser;
try {
  browser = await chromium.launch();
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(server.origin, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const resources = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .map(({ name, transferSize }) => ({ name, transferSize })),
    );
    const navigation = await page.evaluate(
      () => performance.getEntriesByType("navigation")[0].transferSize,
    );
    const total =
      navigation +
      resources
        .filter(({ name }) => !name.endsWith("resume.pdf"))
        .reduce((bytes, { transferSize }) => bytes + transferSize, 0);
    assert.ok(
      total < 750000,
      `Initial transfer budget exceeded at ${width}px: ${total} bytes`,
    );
    assert.ok(
      resources.every(({ name }) => new URL(name).origin === server.origin),
      "Unexpected external runtime dependency",
    );
    console.log(
      `${width}px: ${(total / 1000).toFixed(1)} KB initial transfer; ${(javascript / 1000).toFixed(1)} KB JavaScript gzip.`,
    );
    await context.close();
  }
} finally {
  await browser?.close();
  await server.stop();
}
