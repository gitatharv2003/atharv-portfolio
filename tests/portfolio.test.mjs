import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { startPreview } from "../scripts/preview-server.mjs";

let server;
let browser;
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
before(
  async () => {
    server = await startPreview();
    browser = await chromium.launch();
  },
  { timeout: 30000 },
);
after(async () => {
  try {
    await browser?.close();
  } finally {
    await server?.stop();
  }
});

async function withPage(options, run, selectedBrowser = browser) {
  const context = await selectedBrowser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    acceptDownloads: true,
    ...options,
  });
  try {
    const page = await context.newPage();
    await page.goto(server.origin, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await run(page, context);
  } finally {
    await context.close();
  }
}

test("mobile touch navigation scrolls, closes, and respects the sticky header", async () => {
  await withPage(
    {
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: "no-preference",
    },
    async (page) => {
      const toggle = page.getByRole("button", { name: "Toggle navigation" });
      assert.equal(
        await toggle.getAttribute("aria-controls"),
        "mobile-navigation",
      );
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      for (const id of ["projects", "skills", "about", "builds", "contact"]) {
        await toggle.tap();
        assert.equal(await toggle.getAttribute("aria-expanded"), "true");
        await page.locator(`#mobile-navigation a[href="#${id}"]`).tap();
        await page.waitForFunction((id) => {
          const heading = document.querySelector(`#${id} h2`);
          const top = heading.getBoundingClientRect().top;
          return (
            location.hash === `#${id}` &&
            scrollY > 0 &&
            top >=
              document.querySelector("header").getBoundingClientRect().bottom -
                2 &&
            top < innerHeight
          );
        }, id);
        assert.equal(await toggle.getAttribute("aria-expanded"), "false");
        assert.equal(
          await page
            .locator(`#${id}`)
            .evaluate((el) => document.activeElement === el),
          true,
        );
      }
      await toggle.tap();
      await page.locator("#mobile-navigation a").first().focus();
      await page.keyboard.press("Escape");
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      assert.equal(
        await toggle.evaluate((el) => document.activeElement === el),
        true,
      );
    },
  );
});

test("mobile glass slides to the tapped row before the menu disappears", async () => {
  await withPage(
    {
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: "no-preference",
    },
    async (page) => {
      await page.getByRole("button", { name: "Toggle navigation" }).tap();
      const panel = page.locator("#mobile-navigation");
      const result = await panel.evaluate(async (el) => {
        await Promise.all(el.getAnimations().map((a) => a.finished));
        const glass = el.querySelector(".nav-highlight");
        const home = el.querySelector('[href="#top"]');
        const apps = el.querySelector('[href="#builds"]');
        const center = (node) => {
          const rect = node.getBoundingClientRect();
          return rect.top + rect.height / 2;
        };
        const aligned =
          Math.abs(center(glass) - center(home)) < 1 &&
          Math.abs(glass.offsetHeight - home.offsetHeight) < 1;
        apps.click();
        let sliding = false;
        let landed = false;
        const deadline = performance.now() + 1200;
        while (performance.now() < deadline && el.clientHeight > 0) {
          await new Promise(requestAnimationFrame);
          if (Number(getComputedStyle(el).opacity) < 0.5) break;
          const y = center(glass);
          sliding ||= y > center(home) + 2 && y < center(apps) - 2;
          landed ||= Math.abs(y - center(apps)) < 2;
        }
        return { aligned, sliding, landed, inert: el.inert };
      });
      assert.deepEqual(result, {
        aligned: true,
        sliding: true,
        landed: true,
        inert: true,
      });
    },
  );
});

test("case studies support native keyboard disclosure", async () => {
  await withPage({}, async (page) => {
    const summaries = page.locator("#projects details > summary");
    assert.equal(await summaries.count(), 4);
    for (const summary of await summaries.all()) {
      await summary.scrollIntoViewIfNeeded();
      await summary.focus();
      assert.equal(
        await summary.evaluate((el) => el.parentElement.open),
        false,
      );
      await summary.press("Space");
      assert.equal(await summary.evaluate((el) => el.parentElement.open), true);
      await summary.press("Enter");
      assert.equal(
        await summary.evaluate((el) => el.parentElement.open),
        false,
      );
    }
  });
});

test("section anchors and keyboard skip navigation work", async () => {
  await withPage({}, async (page) => {
    await page.keyboard.press("Tab");
    assert.equal(
      await page
        .getByRole("link", { name: "Skip to content" })
        .evaluate((el) => document.activeElement === el),
      true,
    );
    await page.keyboard.press("Enter");
    assert.equal(
      await page
        .locator("main")
        .evaluate((el) => document.activeElement === el),
      true,
    );
    for (const id of [
      "projects",
      "skills",
      "about",
      "builds",
      "contact",
      "top",
    ]) {
      assert.equal(await page.locator(`[id="${id}"]`).count(), 1);
      await page.locator(`.desktop-navigation a[href="#${id}"]`).click();
      assert.equal(new URL(page.url()).hash, `#${id}`);
      assert.ok(await page.locator(`#${id} :is(h1, h2)`).first().isVisible());
      await page
        .locator(
          `.desktop-navigation a[href="#${id}"][aria-current="location"]`,
        )
        .waitFor({ timeout: 3000 });
    }
    assert.equal(await page.locator("#education").count(), 1);
  });
});

test("Work scrolls smoothly, the highlight slides, and new input takes over", async () => {
  await withPage({ reducedMotion: "no-preference" }, async (page) => {
    const nav = page.locator(".desktop-navigation");
    const samples = await nav.evaluate(async (el) => {
      const work = el.querySelector('a[href="#projects"]');
      const marker = el.querySelector(".nav-highlight");
      const left = () => marker.getBoundingClientRect().left;
      const start = left();
      const end = work.getBoundingClientRect().left;
      const offset = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      const target =
        document.querySelector("#projects").getBoundingClientRect().top -
        offset;
      const positions = [];
      let sliding = false;
      work.click();
      const deadline = performance.now() + 2500;
      while (performance.now() < deadline && scrollY < target - 1) {
        await new Promise(requestAnimationFrame);
        sliding ||= left() > start + 1 && left() < end - 1;
        positions.push(scrollY);
      }
      return {
        sliding,
        positions,
        target,
        aligned: Math.abs(left() - end) < 1,
      };
    });
    assert.ok(samples.sliding && samples.aligned);
    assert.ok(new Set(samples.positions).size > 5);
    assert.ok(Math.abs(samples.positions.at(-1) - samples.target) < 2);
    assert.ok(samples.positions.every((y, i, a) => !i || y >= a[i - 1]));

    await nav.getByText("Contact").click();
    await page.waitForFunction((y) => scrollY > y + 50, samples.target);
    assert.equal(await nav.locator("[aria-current]").innerText(), "Contact");
    await nav.getByText("Home").click();
    await page.waitForFunction(() => scrollY === 0);
    await nav.getByText("Work").click();
    await page.waitForFunction(() => scrollY > 50);
    await page.mouse.wheel(0, -30);
    await frames(page, 6);
    const stopped = await page.evaluate(() => scrollY);
    await frames(page, 8);
    assert.equal(await page.evaluate(() => scrollY), stopped);
    assert.ok(stopped < samples.target - 5);
  });
});

test("the hero portrait leads to About and a full-size portrait", async () => {
  await withPage({}, async (page) => {
    await page.locator("#top .hero-identity").click();
    assert.equal(new URL(page.url()).hash, "#about");
    const link = page.getByRole("link", { name: /View full portrait/ });
    const full = await link.locator("img").evaluate(async (image) => {
      await image.decode();
      return image.currentSrc;
    });
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      link.click(),
    ]);
    await popup.waitForLoadState("load");
    assert.equal(popup.url(), full);
    await popup.close();
  });
});

test("resume response and downloaded file match the published PDF", async () => {
  await withPage({}, async (page, context) => {
    const link = page
      .getByRole("link", { name: "Download resume", exact: true })
      .first();
    const href = await link.getAttribute("href");
    const response = await context.request.get(
      new URL(href, server.origin).href,
    );
    assert.equal(response.status(), 200);
    assert.match(response.headers()["content-type"], /^application\/pdf/);
    const expected = hash(
      await readFile(new URL("../public/resume.pdf", import.meta.url)),
    );
    assert.equal(hash(await response.body()), expected);
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      link.click(),
    ]);
    assert.equal(await download.failure(), null);
    assert.equal(hash(await readFile(await download.path())), expected);
  });
});

for (const width of [320, 390, 768, 1440]) {
  test(`no horizontal overflow at ${width}px, including expanded case studies`, async () => {
    await withPage(
      {
        viewport: { width, height: 900 },
        isMobile: width < 768,
        hasTouch: width < 768,
      },
      async (page) => {
        for (const summary of await page
          .locator("#projects details > summary")
          .all())
          await summary.click();
        const bounds = await page.evaluate(() => ({
          viewport: innerWidth,
          content: Math.max(
            document.documentElement.scrollWidth,
            document.body.scrollWidth,
          ),
        }));
        assert.ok(
          bounds.content <= bounds.viewport + 1,
          JSON.stringify(bounds),
        );
      },
    );
  });
}

test("reduced motion leaves no running animations or smooth scrolling", async () => {
  await withPage({}, async (page) => {
    await page.locator("#projects").scrollIntoViewIfNeeded();
    const state = await page.evaluate(() => ({
      reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
      scroll: getComputedStyle(document.documentElement).scrollBehavior,
      moving: document
        .getAnimations()
        .filter(
          (a) =>
            a.playState === "running" &&
            Number(a.effect?.getComputedTiming().duration ?? 0) > 1,
        ).length,
    }));
    assert.equal(state.reduced, true);
    assert.equal(state.scroll, "auto");
    assert.equal(state.moving, 0);
  });
});

test("the portfolio works without WebGL", async () => {
  const disabled = await chromium.launch({
    args: ["--disable-webgl", "--disable-webgl2", "--disable-3d-apis"],
  });
  try {
    await withPage(
      {},
      async (page) => {
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.reload({ waitUntil: "networkidle" });
        assert.equal(
          await page.evaluate(
            () => document.createElement("canvas").getContext("webgl") === null,
          ),
          true,
        );
        assert.equal(await page.locator("canvas").count(), 0);
        assert.equal(await page.locator("h1").count(), 1);
        assert.deepEqual(errors, []);
      },
      disabled,
    );
  } finally {
    await disabled.close();
  }
});

test("analytics projects have their verified repositories and report/query links", async () => {
  await withPage({}, async (page) => {
    const expected = [
      {
        id: "sales-analysis",
        repository: "Executive-Sales-Dashboard-Power-BI",
        artifact: "Executive_Level_Dashboard.pbix",
      },
      {
        id: "hr-analytics",
        repository: "HR-Analytics-Power-BI",
        artifact: "HR_Analytics_Project.pbix",
      },
      {
        id: "sql-bookstore",
        repository: "Online-Bookstore-SQL-Analysis",
        artifact: "03_sales_analysis.sql",
      },
    ];
    assert.deepEqual(
      await page
        .locator("#projects .project-card")
        .evaluateAll((cards) => cards.map((card) => card.id)),
      expected.map(({ id }) => id),
    );
    for (const { id, repository, artifact } of expected) {
      const card = page.locator(`#${id}`);
      const source = `https://github.com/gitatharv2003/${repository}`;
      assert.equal(
        await card.locator(".project-source").getAttribute("href"),
        source,
      );
      assert.equal(
        await card.locator(".project-artifact").getAttribute("href"),
        `${source}/blob/main/${artifact}`,
      );
      for (const link of await card.locator(".project-links a").all()) {
        assert.equal(await link.getAttribute("target"), "_blank");
        assert.equal(await link.getAttribute("rel"), "noopener noreferrer");
      }
    }
    assert.equal(await page.locator('#projects a[href="#"]').count(), 0);
    assert.equal(
      await page
        .locator("#projects")
        .getByRole("link", { name: /live demo/i })
        .count(),
      0,
    );
    assert.equal(
      await page.locator("#hr-analytics .schema-diagram").count(),
      0,
    );
    assert.equal(
      await page.locator("#sql-bookstore .schema-diagram").count(),
      1,
    );
  });
});

test("CineFlow and Prism link to their demos, source, and full screenshots", async () => {
  await withPage({}, async (page) => {
    for (const [title, domain, repo] of [
      ["CineFlow", "cineflow-green-psi", "cineflow"],
      ["Prism", "gallery-app-kohl-delta", "Gallery-app"],
    ]) {
      const card = page.locator(`#builds #${title.toLowerCase()}`);
      assert.equal(await card.locator("h3").innerText(), title);
      assert.deepEqual(
        await card
          .locator(".build-links a")
          .evaluateAll((links) => links.map((link) => link.href)),
        [
          `https://${domain}.vercel.app/`,
          `https://github.com/gitatharv2003/${repo}`,
        ],
      );
      for (const link of await card.locator("a").all()) {
        assert.equal(await link.getAttribute("target"), "_blank");
        assert.equal(await link.getAttribute("rel"), "noopener noreferrer");
      }
      for (const device of ["desktop", "mobile"]) {
        const preview = card.getByRole("link", {
          name: `View full ${title} ${device} screenshot`,
        });
        const image = preview.locator("img");
        await image.scrollIntoViewIfNeeded();
        const src = await image.evaluate(async (img) => {
          await img.decode();
          return img.currentSrc;
        });
        const [popup] = await Promise.all([
          page.waitForEvent("popup"),
          preview.click(),
        ]);
        await popup.waitForLoadState("load");
        assert.equal(popup.url(), src);
        const file =
          title.toLowerCase() + (device === "mobile" ? "-mobile" : "");
        const asset = new URL(`../src/assets/${file}.webp`, import.meta.url);
        const response = await page.request.get(src);
        assert.equal(hash(await response.body()), hash(await readFile(asset)));
        await popup.close();
      }
    }
  });
});

test("real dashboard previews load, open at full size, and preserve case-study interaction", async () => {
  await withPage({}, async (page, context) => {
    for (const [id, file] of [
      ["sales-analysis", "sales-dashboard.png"],
      ["hr-analytics", "hr-dashboard.png"],
    ]) {
      const card = page.locator(`#${id}`);
      const image = card.locator(".dashboard-preview img");
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img) =>
        img.complete && img.naturalWidth > 0
          ? Promise.resolve()
          : new Promise((resolve, reject) => {
              img.onload = resolve;
              img.onerror = () =>
                reject(new Error("Dashboard preview failed to load"));
            }),
      );
      const preview = card.locator(".dashboard-preview");
      const href = new URL(await preview.getAttribute("href"), server.origin)
        .href;
      assert.equal(await image.evaluate((img) => img.currentSrc), href);
      const response = await context.request.get(href);
      assert.equal(response.status(), 200);
      assert.match(response.headers()["content-type"], /^image\/png/);
      assert.equal(
        hash(await response.body()),
        hash(
          await readFile(
            new URL(`../src/assets/analytics/${file}`, import.meta.url),
          ),
        ),
      );
      const [popup] = await Promise.all([
        page.waitForEvent("popup"),
        preview.click(),
      ]);
      await popup.waitForLoadState("load");
      assert.equal(popup.url(), href);
      await popup.close();
      await card.locator("summary").click();
      assert.equal(
        await card.locator("details").evaluate((el) => el.open),
        true,
      );
    }
  });
});

test("desktop and mobile have no automated WCAG A/AA violations", async () => {
  for (const width of [390, 1440])
    await withPage({ viewport: { width, height: 900 } }, async (page) => {
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        result.violations.map(({ id, nodes }) => ({
          id,
          elements: nodes.map((node) => node.target),
        })),
        [],
      );
    });
});

const frames = (page, count = 2) =>
  page.evaluate(
    (count) =>
      new Promise((resolve) => {
        function tick() {
          if (--count <= 0) resolve();
          else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }),
    count,
  );

test("animated mobile navigation stays inert when closing and survives rapid reversal", async () => {
  await withPage(
    {
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: "no-preference",
    },
    async (page) => {
      const toggle = page.getByRole("button", { name: "Toggle navigation" });
      const panel = page.locator("#mobile-navigation");
      const firstLink = panel.locator("a").first();
      async function assertInert() {
        assert.equal(await panel.getAttribute("aria-hidden"), "true");
        assert.equal(await panel.evaluate((el) => el.inert), true);
        await firstLink.focus();
        assert.equal(
          await panel.evaluate((el) => el.contains(document.activeElement)),
          false,
        );
      }
      await assertInert();
      await toggle.tap();
      await page.waitForFunction(() => {
        const panel = document.querySelector("#mobile-navigation");
        return !panel.inert && panel.clientHeight >= panel.scrollHeight - 1;
      });
      await toggle.tap();
      await assertInert();
      for (const expanded of ["true", "false", "true"]) {
        await toggle.press("Enter");
        assert.equal(await toggle.getAttribute("aria-expanded"), expanded);
        await frames(page, 1);
      }
      await page.waitForFunction(() => {
        const panel = document.querySelector("#mobile-navigation");
        return !panel.inert && panel.clientHeight >= panel.scrollHeight - 1;
      });
      await firstLink.focus();
      await page.keyboard.press("Escape");
      assert.equal(
        await toggle.evaluate((el) => document.activeElement === el),
        true,
      );
      await assertInert();
      await page.waitForFunction(
        () =>
          document.querySelector("#mobile-navigation").getBoundingClientRect()
            .height <= 1,
      );
      await toggle.tap();
      await firstLink.focus();
      await page.setViewportSize({ width: 1100, height: 900 });
      await page.waitForFunction(
        () =>
          document
            .querySelector('[aria-controls="mobile-navigation"]')
            .getAttribute("aria-expanded") === "false",
      );
      assert.equal(
        await panel.evaluate(
          (el) => el.inert && !el.contains(document.activeElement),
        ),
        true,
      );
    },
  );
});

test("native disclosures reverse transitions and resize without clipping their content", async () => {
  await withPage({ reducedMotion: "no-preference" }, async (page) => {
    const details = page.locator("#projects details").first();
    const summary = details.locator("summary");
    await summary.scrollIntoViewIfNeeded();
    await summary.focus();
    const closedHeight = await details.evaluate(
      (el) => el.getBoundingClientRect().height,
    );
    for (const key of ["Space", "Enter", "Space", "Enter", "Space"]) {
      await summary.press(key);
      await frames(page, 1);
    }
    async function waitUntilOpenAndSettled() {
      await page.waitForFunction(() => {
        const details = document.querySelector("#projects details");
        const content = details.querySelector(".case-study-content");
        return (
          details.open &&
          !details
            .getAnimations({ subtree: true })
            .some((a) => a.pending || a.playState === "running") &&
          content.getBoundingClientRect().height > 0 &&
          content.getBoundingClientRect().bottom <=
            details.getBoundingClientRect().bottom + 1
        );
      });
    }
    await waitUntilOpenAndSettled();
    await page.setViewportSize({ width: 390, height: 844 });
    await waitUntilOpenAndSettled();
    await summary.press("Enter");
    await page.waitForFunction(() => {
      const details = document.querySelector("#projects details");
      return (
        !details.open &&
        !details
          .getAnimations({ subtree: true })
          .some((a) => a.pending || a.playState === "running")
      );
    });
    assert.ok(
      (await details.evaluate((el) => el.getBoundingClientRect().height)) <=
        closedHeight + 1,
    );
    await summary.press("Space");
    await waitUntilOpenAndSettled();
  });
});

test("reduced-motion menu and disclosure changes finish without transitions", async () => {
  await withPage(
    { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    async (page) => {
      const toggle = page.getByRole("button", { name: "Toggle navigation" });
      const panel = page.locator("#mobile-navigation");
      await toggle.tap();
      await frames(page);
      assert.equal(
        await panel.evaluate(
          (el) => !el.inert && el.clientHeight >= el.scrollHeight - 1,
        ),
        true,
      );
      await panel.getByRole("link", { name: "Work" }).tap();
      await frames(page);
      assert.equal(
        await panel.evaluate(
          (el) => el.inert && el.getBoundingClientRect().height <= 1,
        ),
        true,
      );
      const summary = page.locator("#projects details summary").first();
      await summary.scrollIntoViewIfNeeded();
      await summary.press("Space");
      await frames(page);
      assert.equal(
        await summary.evaluate((el) => {
          const details = el.parentElement;
          const content = details.querySelector(".case-study-content");
          return (
            details.open &&
            content.getBoundingClientRect().bottom <=
              details.getBoundingClientRect().bottom + 1
          );
        }),
        true,
      );
      assert.equal(
        await page.evaluate(
          () =>
            document
              .getAnimations()
              .filter(
                (a) =>
                  (a.pending || a.playState === "running") &&
                  Number(a.effect?.getComputedTiming().duration ?? 0) > 1,
              ).length,
        ),
        0,
      );
    },
  );
});

test("hero entrance settles once without continuous animation", async () => {
  await withPage({ reducedMotion: "no-preference" }, async (page) => {
    await page.waitForFunction(
      () =>
        [".hero-copy", ".toolkit-strip"].every((selector) => {
          const style = getComputedStyle(document.querySelector(selector));
          const transform =
            style.transform === "none"
              ? new DOMMatrixReadOnly()
              : new DOMMatrixReadOnly(style.transform);
          return (
            Number(style.opacity) === 1 && Math.abs(transform.m42) < 0.000001
          );
        }),
      null,
      { timeout: 1500 },
    );
    const before = await page.locator(".toolkit-strip").boundingBox();
    await frames(page, 8);
    const after = await page.locator(".toolkit-strip").boundingBox();
    // Compositor matrices may round the same subpixel geometry differently.
    for (const dimension of ["x", "y", "width", "height"]) {
      assert.ok(Math.abs(after[dimension] - before[dimension]) < 0.05);
    }
    assert.equal(
      await page
        .locator("#top")
        .evaluate((el) =>
          el
            .getAnimations({ subtree: true })
            .some((a) => a.playState === "running"),
        ),
      false,
    );
  });
});
