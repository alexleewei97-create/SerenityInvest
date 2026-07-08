import { test } from "node:test";
import assert from "node:assert/strict";
import { summarize, SOURCES } from "./pull-mirror.mjs";

test("SOURCES has yan-labs + bryan", () => {
  assert.ok(SOURCES["yan-labs"].url.includes("yan-labs/serenity-aleabitoreddit"));
  assert.ok(SOURCES["bryan"].url.includes("BryanChanPokJyu"));
});

test("summarize reads createdAtISO min/max/rows", () => {
  const csv = `id,url,createdAtISO,x,text
1,u,2026-07-07T10:00:00+00:00,a,hi
2,u,2025-07-02T00:00:00+00:00,a,yo
`;
  const s = summarize(csv);
  assert.equal(s.rows, 2);
  assert.equal(s.min, "2025-07-02T00:00:00+00:00");
  assert.equal(s.max, "2026-07-07T10:00:00+00:00");
});

test("summarize handles quoted embedded newlines (multi-line tweet = 1 row)", () => {
  const csv = `id,url,createdAtISO,text
1,u,2026-07-07T10:00:00+00:00,"line one
line two"
2,u,2025-07-02T00:00:00+00:00,ok
`;
  const s = summarize(csv);
  assert.equal(s.rows, 2);
  assert.equal(s.min, "2025-07-02T00:00:00+00:00");
  assert.equal(s.max, "2026-07-07T10:00:00+00:00");
});
