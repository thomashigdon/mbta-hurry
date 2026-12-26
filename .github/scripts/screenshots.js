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
  await page.tap("#dir");
  await settled();
  await page.screenshot({ path: "shots/outbound.png" });
  await page.tap("#gear");
  await page.locator("#settings").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "shots/settings.png" });

  // Worst case for the direction button: every Green Line branch, on a narrow phone.
  await context.setGeolocation({ latitude: 42.35639, longitude: -71.0624 });
  const narrow = await context.newPage();
  await narrow.setViewportSize({ width: 360, height: 740 });
  await narrow.goto("http://localhost:8000/?green");
  const ready = () => narrow.waitForFunction(() =>
    document.getElementById("goSub").textContent === "Tap again to refresh" && !document.querySelector("main.switching"), null, { timeout: 30000 });
  await ready();
  await narrow.selectOption("#route", "Green");
  await ready();
  for (const name of ["green-1", "green-2"]) {
    const m = await narrow.evaluate(() => { const d = document.getElementById("dirDest");
      return { text: d.textContent, cut: d.scrollWidth > d.clientWidth, line: document.getElementById("route").offsetHeight, dir: document.getElementById("dir").offsetHeight }; });
    console.log(JSON.stringify(m));
    if (m.cut) { console.error("Direction text is cut off"); process.exitCode = 1; }
    await narrow.screenshot({ path: `shots/${name}.png` });
    await narrow.tap("#dir");
    await ready();
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
