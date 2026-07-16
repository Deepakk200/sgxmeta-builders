// Screenshot the local site at the three viewports every layout change must be verified against.
// Usage: pnpm screenshot [url]   (default http://localhost:3000)
// 1114×932 @2x is the primary target — a real high-DPI laptop viewport. A fix is only "done"
// when hero-1114.png looks correct; 1440/1920 are secondary.
import { chromium } from 'playwright-core';

const url = process.argv[2] ?? 'http://localhost:3000';

const VIEWPORTS = [
  { width: 1114, height: 932, deviceScaleFactor: 2 }, // real laptop screen — highest priority
  { width: 1440, height: 900, deviceScaleFactor: 1 },
  { width: 1920, height: 1080, deviceScaleFactor: 1 },
];

let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' }); // system Chrome — no bundled browser needed
} catch {
  browser = await chromium.launch(); // fall back to a ms-playwright chromium if present
}

for (const { width, height, deviceScaleFactor } of VIEWPORTS) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000); // let the hero entrance animation settle
  const { overflow, docHeight } = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    docHeight: document.documentElement.scrollHeight,
  }));
  // Full-page capture WITHOUT fullPage:true — Chromium's captureBeyondViewport mis-composites
  // the hero's blurred/blended background layers at deviceScaleFactor 1 (red wash over the
  // composition). Growing the viewport to the document height and taking a plain viewport
  // shot renders exactly what a real browser shows.
  await page.setViewportSize({ width, height: docHeight });
  await page.waitForTimeout(300);
  const file = `hero-${width}.png`;
  await page.screenshot({ path: file });
  console.log(`${file}${overflow > 0 ? `  ⚠ HORIZONTAL OVERFLOW: ${overflow}px` : '  ✓ no horizontal scroll'}`);
  await page.close();
}

await browser.close();
