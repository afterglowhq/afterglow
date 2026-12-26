// node --test retired/worker.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./worker.js";

const get = async (path) => {
  const r = await worker.fetch(new Request(`https://afterglow.watch${path}`));
  return { status: r.status, type: r.headers.get("content-type"), body: await r.text() };
};

test("every embed shape still in the wild gets a whole image", async () => {
  const pills = ["/badge/trycompai/crm", "/badge/o/r.svg", "/badge/o/r?style=flat-square", "/badge/o/r?metric=peak"];
  const cards = ["/svg?repos=taigrr/spank&type=date&legend=top-left", "/badge/o/r?style=card", "/badge/o/r?style=history&theme=dark"];
  for (const [paths, width] of [[pills, 'width="123.3"'], [cards, 'width="420"']]) {
    for (const path of paths) {
      const r = await get(path);
      assert.equal(r.status, 200, path);
      assert.equal(r.type, "image/svg+xml; charset=utf-8", path);
      assert.ok(r.body.includes(width) && r.body.endsWith("</svg>"), path);
    }
  }
  assert.ok((await get("/svg?repos=o/r&theme=dark")).body.includes("#0d1117"));
});

test("shields gets its schema, pages get the notice", async () => {
  const s = await get("/shields/o/r");
  assert.equal(JSON.parse(s.body).schemaVersion, 1);
  assert.equal(JSON.parse(s.body).message, "retired");
  assert.equal((await get("/")).status, 200);
  assert.equal((await get("/rankings")).status, 410);
});

test("nothing from the URL is echoed", async () => {
  for (const path of ["/badge/<script>x/y", "/svg?repos=<script>x", "/<script>x"])
    assert.ok(!(await get(path)).body.includes("<script"), path);
});
