// Live MBTA data, with the location set to Harvard Square.
const { chromium, devices } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    ...devices["Pixel 7"], timezoneId: "America/New_York",
    geolocation: { latitude: 42.3745, longitude: -71.1165 }, permissions: ["geolocation"],
  });
  const page = await context.newPage();
  page.on("pageerror", e => { console.error(e); process.exitCode = 1; });
  const settled = () => page.waitForFunction(() =>
    document.getElementById("goSub").textContent === "Tap again to refresh" && !document.querySelector("main.switching"), null, { timeout: 30000 });
  await page.goto("http://localhost:8000/");
  await settled();
  await page.screenshot({ path: "shots/inbound.png" });
  await page.tap("#dirOut");
  await settled();
  await page.screenshot({ path: "shots/outbound.png" });
  await page.tap("#gear");
  await page.locator("#settings").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "shots/settings.png" });
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
