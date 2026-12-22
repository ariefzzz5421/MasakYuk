const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage(),
      root = "http://127.0.0.1:" + (process.env.PORT || 3210);
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    async function check() {
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
      );
      assert(
        await p.locator(".market img").evaluateAll(async (imgs) => {
          await Promise.all(imgs.map((i) => i.decode()));
          return imgs.every((i) => i.naturalWidth);
        }),
      );
    }
    await p.goto(root + "/bahan");
    await p.locator(".grocery").first().waitFor();
    assert.equal(await p.locator(".grocery").count(), 51);
    for (const width of [360, 390, 768, 900, 1024, 1280, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      await check();
      if (width === 390 || width === 1280)
        await p.screenshot({ path: "output/harga" + width + ".png" });
    }
    await p.getByLabel("Cari bahan atau merek").fill("ladaku");
    assert.equal(await p.locator(".grocery").count(), 1);
    await p.getByLabel("Cari bahan atau merek").fill("");
    await p.getByLabel("Filter resep").selectOption("telur-dadar-sayur");
    assert.equal(await p.locator(".grocery").count(), 10);
    await p.getByRole("button", { name: "Bumbu", exact: true }).click();
    assert.equal(await p.locator(".grocery").count(), 3);
    await p.setViewportSize({ width: 674, height: 844 });
    await p.goto(root + "/pan/keramik");
    await check();
    await p.locator(".products").screenshot({ path: "output/shops.png" });
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto(root + "/resep/telur-dadar-sayur/masak", {
      waitUntil: "networkidle",
    });
    for (let j = 0; j < 4; j++)
      await p.getByRole("button", { name: "Berikutnya" }).click();
    await p.getByRole("button", { name: "Selesai" }).click();
    await p.locator(".medal").waitFor();
    await p.waitForTimeout(930);
    await p.screenshot({ path: "output/selesai.png" });
    await check();
    await p.getByRole("button", { name: "Masak lagi" }).click();
    await p.getByText("Langkah 1 dari 5").waitFor();
    assert.deepEqual(errors, []);
    console.log("PASS prices, filters, products, finish and restart");
  } finally {
    await b.close();
  }
})();
