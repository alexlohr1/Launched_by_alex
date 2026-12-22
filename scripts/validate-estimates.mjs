import assert from "node:assert/strict";
import { quote, quoteText } from "../src/estimate.js";
import { getService, plans, websites } from "../src/serviceCatalog.js";

// Validate the published combinations, their contact links and the five-business-day ceiling.
let checked = 0;
for (const website of websites) {
  for (const pages of ["1", "5", "6", "10", "11"]) {
    for (const plan of ["", ...plans.map((p) => p.id)]) {
      for (const brand of ["", "logo", "brand"]) {
        for (let mask = 0; mask < 16; mask++) {
          const params = new URLSearchParams({ service: website.id, pages, plan, brand });
          ["store", "booking", "bilingual", "seo"].forEach((name, bit) => {
            if (mask & (1 << bit)) params.set(name, "1");
          });
          const q = quote(params);
          const copied = quote(new URLSearchParams(q.query));
          assert.deepEqual(copied, q);
          assert.ok(q.initial >= 1 && q.initial <= 5);
          assert.equal(q.monthly, plan ? getService(plan).price : 0);
          assert.equal(
            q.lines.some((l) => l.id === "spanish"),
            q.bilingual && q.base.id !== "premium",
          );
          assert.equal(q.lines.filter((l) => l.group === "web").length, 1);
          assert.equal(q.lines.filter((l) => l.kind === "monthly").length, 0);
          assert.equal(q.base.id === "shop", q.store);
          if (!q.store && (q.booking || q.pages > 5))
            assert.ok(["premium", "advanced"].includes(q.base.id));
          if (!q.store && q.pages > 10) assert.equal(q.base.id, "premium");
          for (const lang of ["en", "es"]) assert.ok(quoteText(q, lang).includes(q.base[lang].title));
          checked++;
        }
      }
    }
  }
}
for (const item of websites) {
  const q = quote(new URLSearchParams({ service: item.id, price: "1", plan: "fake", brand: "fake" }));
  assert.equal(q.once, item.price);
  assert.equal(q.monthly, 0);
}
console.log("Estimate checks passed for " + checked + " combinations.");
