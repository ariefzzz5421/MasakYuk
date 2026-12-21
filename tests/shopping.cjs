const assert = require("node:assert/strict");
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const root = "http://127.0.0.1:" + (process.env.PORT || 3210);
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(5000);
    const go = (path) => p.goto(root + path, { waitUntil: "networkidle" });
    const amounts = async () =>
      p
        .locator(".cartFigures strong")
        .evaluateAll((nodes) =>
          nodes.map((n) => Number(n.textContent.replace(/\D/g, ""))),
        );
    const fit = async () =>
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        0,
      );
    const egg = "/resep/telur-dadar-sayur";
    await go(egg);
    await p.locator(".estimateHead").first().click();
    await p
      .locator(".estimate")
      .first()
      .screenshot({ path: "output/estimate-new.png" });
    await p.getByText(/Tambah ke daftar belanja/).click();
    await go("/resep/mie-goreng-rumahan");
    await p.getByText(/Tambah ke daftar belanja/).click();
    await go("/belanja");
    const total =
      28200 +
      1100 +
      1082 +
      3900 +
      35500 +
      65000 +
      4000 +
      5930 +
      9500 +
      59000 +
      12500;
    assert.deepEqual(await amounts(), [total, total]);
    assert.equal(await p.locator(".cartItem").count(), 11);
    await p.getByText("4 butir Telur", { exact: true }).waitFor();
    await p.getByText("6 sdm Minyak goreng", { exact: true }).waitFor();
    await p.locator(".cartItem input").first().check();
    await p.reload({ waitUntil: "networkidle" });
    assert.deepEqual(await amounts(), [total, total - 28200]);
    const msg = new URL(
      await p.locator('a[href*="wa.me"]').getAttribute("href"),
    ).searchParams.get("text");
    assert(
      msg.includes("[x] 4 butir Telur") &&
        msg.includes(
          "Sisa belanja Rp" + (total - 28200).toLocaleString("id-ID"),
        ),
    );
    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      await fit();
      if (width === 390 || width === 1280)
        await p.screenshot({ path: "output/shopping-" + width + ".png" });
    }
    await p.getByLabel("Hapus Mie Goreng Rumahan").click();
    await p.getByText("3 butir Telur", { exact: true }).waitFor();
    assert.deepEqual(await amounts(), [138782, 110582]);
    await go(egg);
    await p.locator(".estimateHead").first().click();
    await p.locator(".costChoice select").first().selectOption("taoge");
    await p.getByLabel("Ubah harga Telur", { exact: true }).first().click();
    await p.locator("input[name=price]").fill("6000");
    await p.locator("input[name=pack]").fill("100");
    await p.getByText("Simpan harga").click();
    await go("/belanja");
    await p.getByText("100 gram Taoge").waitFor();
    assert.deepEqual(await amounts(), [
      138782 - 28200 + 12000 - 4000 + 3753,
      110582 - 4000 + 3753,
    ]);
    await go("/resep/perkedel-kentang");
    await p.getByText(/Tambah ke daftar belanja/).click();
    await go("/belanja");
    await p.getByText("325 ml Minyak goreng").waitFor();
    const eggs = p.locator(".cartItem").first();
    assert((await eggs.innerText()).includes("3 kemasan"));
    await p.getByLabel("Hapus Telur Dadar Sayur").click();
    await p.getByLabel("Hapus Perkedel Kentang").click();
    await p.getByText(/Daftarmu masih kosong/).waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "PASS shared packs, mixed units, custom prices, checklist, shares and removal",
    );
  } finally {
    await b.close();
  }
})();
