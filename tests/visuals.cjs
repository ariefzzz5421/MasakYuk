const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 360, height: 800 } }),
      errors = [];
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => errors.push(e.message));
    const root = "http://127.0.0.1:" + (process.env.PORT || 3210);
    await p.goto(root + "/resep");
    await p.locator("article").first().waitFor();
    const links = await p
      .locator("article>a")
      .evaluateAll((a) => a.map((x) => x.href));
    assert.equal(links.length, 10);
    let total = 0,
      lines = 0;
    for (const url of links) {
      await p.goto(url + "/masak");
      await p.locator("details summary").click();
      const n = await p.locator(".foodRow").count();
      lines += n;
      assert.equal(await p.locator(".foodRow .food").count(), n);
      await p
        .locator(".foodRow .food")
        .evaluateAll((a) => Promise.all(a.map((x) => x.decode())));
      await p.locator("details summary").click();
      let count = await p.locator(".segments>div").count();
      for (let k = 0; k < count; k++) {
        await p
          .getByText("Langkah " + (k + 1) + " dari " + count, { exact: true })
          .waitFor();
        assert.equal(await p.locator(".demo").count(), 1, url);
        assert(
          await p
            .locator(".demo")
            .evaluate((x) =>
              x
                .getAnimations({ subtree: true })
                .some((a) => a.playState === "running"),
            ),
          url + " " + k,
        );
        assert.equal(
          await p.locator(".stepItem").count(),
          await p.locator(".stepItem .food").count(),
        );
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth === innerWidth,
          ),
        );
        if (!total) {
          for (let name of ["Desaku", "Ladaku"]) {
            await p
              .locator('.stepItem .pack[aria-label*="' + name + '"]')
              .click();
            await p.locator("dialog[open] img").evaluate((im) => im.decode());
            await p.keyboard.press("Escape");
            assert.equal(p.url(), url + "/masak");
          }
          await p.locator(".pauseDemo").click();
          assert(
            await p
              .locator(".demo")
              .evaluate((x) =>
                x
                  .getAnimations({ subtree: true })
                  .every((a) => a.playState === "paused"),
              ),
          );
        }
        total++;
        if (k < count - 1) await p.keyboard.press("ArrowRight");
      }
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.goto(links[0] + "/masak");
    await p.getByLabel("Putar animasi").waitFor();
    assert(
      await p
        .locator(".demo")
        .evaluate((x) =>
          x
            .getAnimations({ subtree: true })
            .every((a) => a.playState === "paused"),
        ),
    );
    await p.locator(".pauseDemo").click();
    assert(
      await p
        .locator(".demo")
        .evaluate((x) =>
          x
            .getAnimations({ subtree: true })
            .some((a) => a.playState === "running"),
        ),
    );
    assert.deepEqual(errors, []);
    console.log({ recipes: links.length, steps: total, ingredients: lines });
  } finally {
    await b.close();
  }
})();
