const { chromium } = require('playwright');

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto('http://localhost:5179/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#performance-numbers', { timeout: 15000 });
  const section = page.locator('#performance-numbers');
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  const beforeText = await section.innerText();
  await page.waitForTimeout(3200); // Wait for at least one live tick
  const afterText = await section.innerText();
  console.log('Live counters changed after 3.2s:', beforeText !== afterText);

  const outPath = 'C:/Users/iGen Systems/.gemini/antigravity/brain/24257650-6bb9-47cd-afe7-aec6be5496d1/performance_live_telemetry_cards.png';
  await section.screenshot({ path: outPath });
  console.log('Saved live telemetry screenshot to:', outPath);

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
