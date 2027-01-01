import { chromium } from "playwright";
import { startPreview } from "./preview-server.mjs";

// Reuse the built hero so the portrait, typography and colors match the site.
const server = await startPreview(4176);
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto(server.origin, { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: `
      .site-header, .hero-actions, .hero-location, .hero-description { display: none }
      .hero-grid { min-height: 630px; padding-block: 0 }
      .hero h1 { font-size: 92px; margin-bottom: 0 }
      .hero-identity img { width: 90px; height: 90px }
      .hero-identity p { font-size: 26px }
      .hero-identity span { font-size: 16px }
    `,
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.querySelectorAll(".hero img")].map((img) => img.decode()),
    );
  });
  await page.screenshot({ path: "public/social-preview.png" });
} finally {
  await browser?.close();
  await server.stop();
}
