const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 360, height: 800 } }),
      base = "http://127.0.0.1:" + (process.env.PORT || 3210);
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const price = async () =>
      p
        .locator(".costNumbers")
        .first()
        .evaluate((el) =>
          [...el.children].map((c) => Number(c.textContent.replace(/\D/g, ""))),
        );
    const overflow = async () =>
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
        p.url(),
      );
    await p.goto(base + "/resep");
    await p.locator("article").first().waitFor();
    const urls = await p
      .locator("article>a")
      .evaluateAll((els) => els.map((a) => a.href));
    assert.equal(urls.length, 10);
    for (const url of urls) {
      await p.goto(url);
      await p.locator(".estimateHead").first().click();
      await p.locator(".costLine").first().waitFor();
      const [total, each] = await price();
      assert(total > 0 && each > 0);
      assert.equal(
        await p.locator(".costLine").count(),
        await p.locator(".foodRow").count(),
      );
      assert.equal(await p.getByText(/Belum dihitung/).count(), 0);
      for (const n of [2, 3, 1]) {
        await p.getByRole("button", { name: n + "×" }).click();
        const [scaled, per] = await price();
        assert(Math.abs(scaled - total * n) <= 2);
        assert.equal(per, each);
        await overflow();
      }
      console.log(url.split("/").pop(), total, each);
    }
    const url = base + "/resep/telur-dadar-sayur";
    await p.goto(url);
    await p.locator(".estimateHead").first().click();
    const expected =
      ((3 * 60) / 950) * 28200 +
      (3 / 6) * 1100 +
      (1.15 / 4) * 1082 +
      (3 / 250) * 3900 +
      (75 / 1000) * 35500 +
      (30 / 1000) * 65000 +
      (100 / 250) * 4000;
    assert.equal((await price())[0], Math.round(expected));
    await p.locator(".costChoice select").selectOption("taoge");
    assert.equal(
      (await price())[0],
      Math.round(expected - 1600 + (100 / 250) * 3753),
    );
    await p.getByLabel("Ubah harga Telur", { exact: true }).click();
    await p.locator("input[name=pack]").fill("0");
    assert(
      !(await p.locator(".costLine form").evaluate((f) => f.checkValidity())),
    );
    await p.locator("input[name=pack]").fill("1000");
    await p.locator("input[name=price]").fill("30000");
    await overflow();
    await p.getByText("Simpan harga").click();
    const edited = await price();
    assert.equal(
      edited[0],
      Math.round(
        expected - 1600 + (100 / 250) * 3753 - (180 / 950) * 28200 + 5400,
      ),
    );
    await p.goto(url + "/masak", { waitUntil: "networkidle" });
    assert.deepEqual(await price(), edited);
    await p.locator(".estimateHead").click();
    await p.locator(".estimate").screenshot({ path: "output/cost.png" });
    await p.locator(".estimateHead").click();
    for (let i = 0; i < 4; i++)
      await p.getByText("Berikutnya", { exact: true }).click();
    await p.getByText("Selesai", { exact: true }).click();
    await p.locator(".finish").waitFor();
    assert.deepEqual(await price(), edited);
    await overflow();
    await p.locator(".estimateHead").click();
    await p.getByLabel("Ubah harga Telur", { exact: true }).click();
    await p.getByText(/Pakai acuan/).click();
    await p.locator(".costChoice select").selectOption("kangkung");
    assert.equal((await price())[0], Math.round(expected));
    assert.deepEqual(errors, []);
    console.log("PASS");
  } finally {
    await b.close();
  }
})();
