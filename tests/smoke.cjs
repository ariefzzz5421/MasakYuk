const { chromium } = require("playwright"),
  assert = require("assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const errors = [];
    for (const width of [390, 1280, 360, 430, 768, 1024, 1440]) {
      const p = await b.newPage({ viewport: { width, height: 844 } });
      p.setDefaultTimeout(5000);
      p.on("pageerror", (e) => errors.push(e.message));
      const go = async (path) => {
        let res = await p.goto(
          "http://127.0.0.1:" + (process.env.PORT || 3210) + path,
        );
        assert(res.ok());
        await p.waitForTimeout(240);
        await overflow();
      };
      const overflow = async () => {
        const diff = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        assert.equal(diff, 0, p.url() + " " + width);
      };
      let btn = (name) => p.getByRole("button", { name, exact: true }),
        click = (name) => btn(name).click(),
        find = (s) => p.getByText(s, { exact: true }).first().waitFor();
      const r = "/resep/telur-dadar-sayur";
      await go("/");
      await p.keyboard.press("Tab");
      assert(
        await p.evaluate(() =>
          document.activeElement.matches(":focus-visible"),
        ),
      );
      await go("/resep");
      await find("Telur Dadar Sayur");
      if ([390, 1280].includes(width)) {
        await click("Simpan Telur Dadar Sayur");
        await go("/resep?simpan=1");
        await find("Telur Dadar Sayur");
        await go("/resep?cepat=2");
        await find("Telur Dadar Sayur");
        assert.equal(await p.locator("article").count(), 1);
        await go(r);
        assert.equal(
          await p.locator('a[href*="instagram"]').getAttribute("href"),
          "https://www.instagram.com/reel/DgjKXzCCWOf/",
        );
        await find("½ sdt");
        await click("2×");
        await find("6 butir");
        await click("3×");
        await find("1 ½ sdt");
        await p.locator("input").first().check();
        await p.reload();
        await find("9 butir");
        assert(await p.locator("input").first().isChecked());
        await p.getByText(/Tambah ke daftar/).click();
        await go("/belanja");
        await find("9 butir Telur");
        await p.locator("input").first().check();
        await p.reload();
        await find("9 butir Telur");
        assert(await p.locator("input").first().isChecked());
        await go(r + "/masak");
        await p.keyboard.press("ArrowRight");
        await find("Tumis sayuran");
        await click("Mulai");
        await p.waitForTimeout(1350);
        await click("Jeda");
        assert.match(
          await p.locator(".timer strong").innerText(),
          /^01:5[78-9]$/,
        );
        await click("Reset timer");
        await find("02:00");
        await overflow();
        assert(
          await p
            .locator("footer")
            .evaluate(
              (el) => el.getBoundingClientRect().bottom <= innerHeight + 1,
            ),
        );
        await p.keyboard.press("Escape");
        await p.waitForURL("**" + r);
        await go(r + "/masak");
        await find("Tumis sayuran");
        await p.keyboard.press("ArrowLeft");
        await find("Kocok telur");
        for (let j = 0; j < 4; j++) await click("Berikutnya");
        await click("Selesai");
        await find("Selesai!");
        await go("/bandingkan");
        for (let i = 0; i < 3; i++) {
          await p.locator(".filters button").nth(i).click();
          if (i > 0) {
            await p.locator("table").waitFor();
            assert.equal(await p.locator("thead th").count(), i + 2);
            await overflow();
          }
        }
      } else {
        for (let path of [
          r,
          r + "/masak",
          "/belanja",
          "/bandingkan",
          "/pan/teflon",
        ])
          await go(path);
      }
      await go("/pan");
      if (width === 390 || width === 1280) {
        let links = await p
          .locator("article>a")
          .evaluateAll((a) => a.map((e) => e.pathname));
        assert.equal(links.length, 10);
        let count = 0;
        for (let path of links) {
          await go(path);
          await p.locator(".pan img").evaluate((im) => im.decode());
          let n = await p.locator(".products a").count();
          assert(n);
          assert.equal(
            await p.getByText("Harga dicek 21 Des 2026, bisa berubah").count(),
            n,
          );
          count += n;
        }
        console.log("products", count);
      }
      console.log("PASS", width);
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
