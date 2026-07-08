# Task 2 Report: build-analytics.mjs (TDD)

## Summary
Task 2 completed successfully. Both test cases pass. Implementation exports `convert` and `extractTickers` functions, correctly handles CSV parsing, filters retweets, sets kind based on quote presence, and joins tickers with `|`.

---

## Execution Steps

### Step 1: Write Failing Test
**Command:**
```bash
# Created .claude/skills/follow-aleabito/scripts/build-analytics.test.mjs
```

**File:** `D:\投资分析\.claude\skills\follow-aleabito\scripts\build-analytics.test.mjs`

Test fixture includes:
- Row 1 (id=1): Regular post with `$axti`, `$AXTI`, `$SIVE` (duplicates & case)
- Row 2 (id=2): Retweet marked `isRetweet=true` (should be dropped)
- Row 3 (id=3): Post with `quoted_id=999` (should be `kind=quote`) and `$NBIS`

Two test cases:
1. `extractTickers` — deduplication, uppercasing, validation, sorting
2. `convert` — length=2 (retweet filtered), tickers joined, kind/referenced_tweet_id set

---

### Step 2: Confirm Failure
**Command:**
```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test build-analytics.test.mjs 2>&1 | tail -15
```

**Output:**
```
✖ build-analytics.test.mjs (33.5061ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
✖ failing tests:
test at build-analytics.test.mjs:1:1
✖ build-analytics.test.mjs (33.5061ms)
  'test failed'
```

**Result:** FAIL — module `./build-analytics.mjs` not found (expected).

---

### Step 3: Write Implementation
**File:** `D:\投资分析\.claude\skills\follow-aleabito\scripts\build-analytics.mjs`

**Key components:**
- **`EVENT_HEADERS`** (exported): `["tweet_id","created_at","kind","text","tickers","source_url","conversation_id","referenced_tweet_id"]` — exact order per spec
- **`extractTickers(text)`** (exported):
  - Regex: `/(^|[^A-Za-z0-9_])\$([A-Za-z][A-Za-z0-9.\-]{0,11})(?![A-Za-z0-9_])/g`
  - Validation: `^[A-Z][A-Z0-9.\-]{0,11}$`
  - Returns sorted, deduplicated, uppercased array
- **`convert(masterCsvText)`** (exported):
  - CSV parser handles quoted fields
  - Checks for required columns: `id`, `createdAtISO`, `text`, `url`
  - Filters `isRetweet==true` rows (dropped)
  - Sets `kind="quote"` if `quoted_id` present, else `kind="post"`
  - Sets `referenced_tweet_id=quoted_id` (empty string if absent)
  - Joins tickers with `|`
- **CLI**: `node build-analytics.mjs --master <in.csv> --out <events.csv>`

---

### Step 4: Confirm Pass
**Command:**
```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test build-analytics.test.mjs 2>&1 | tail -8
```

**Output:**
```
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 44.2741
```

**Result:** PASS — **# pass 2  # fail 0** ✓

---

### Step 5: Commit
**Command:**
```bash
cd "/d/投资分析" && git add .claude/skills/follow-aleabito/scripts/build-analytics.mjs .claude/skills/follow-aleabito/scripts/build-analytics.test.mjs && git -c user.name="serenity-build" -c user.email="build@local" commit -m "feat(data): build-analytics converts mirror CSV to events CSV

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"
```

**Output:**
```
[master a062e05] feat(data): build-analytics converts mirror CSV to events CSV
 2 files changed, 89 insertions(+)
 create mode 100644 .claude/skills/follow-aleabito/scripts/build-analytics.mjs
 create mode 100644 .claude/skills/follow-aleabito/scripts/build-analytics.test.mjs
```

**Commit Hash:** `a062e05`

---

## Fidelity Verification

✓ **events CSV header EXACTLY:** `tweet_id,created_at,kind,text,tickers,source_url,conversation_id,referenced_tweet_id`  
✓ **`convert` and `extractTickers` exported** correctly  
✓ **Retweets (`isRetweet==true`) dropped** in convert()  
✓ **`quoted_id` logic:** present → `kind="quote"` + `referenced_tweet_id=quoted_id`; absent → `kind="post"` + `referenced_tweet_id=""`  
✓ **Tickers:** `|`-joined, sorted, deduplicated, uppercased, validated per regex  
✓ **Both tests PASS:** `# pass 2  # fail 0` ✓  

---

## Files Created

1. `.claude/skills/follow-aleabito/scripts/build-analytics.mjs` — implementation
2. `.claude/skills/follow-aleabito/scripts/build-analytics.test.mjs` — test suite

## Commit Info

- **Hash:** `a062e05`
- **Message:** `feat(data): build-analytics converts mirror CSV to events CSV`
- **Co-Author Trailer:** `Claude Opus 4.8 (1M context) <noreply@anthropic.com>` ✓

---

## Follow-up Fix (post-review): column-shift guard + quoted-comma test

A task reviewer found an Important issue: `convert()` had no defense against
column-shift corruption (a row with a different field count than the header
silently mis-maps values into the wrong keys), and the existing test fixture's
"quoted comma" row wasn't actually quoted, so it accidentally exercised the
*same* bug (unbalanced field count) rather than proving quoted-comma parsing.

### FIX 1 — length guard in `convert()`

**File:** `D:\投资分析\.claude\skills\follow-aleabito\scripts\build-analytics.mjs`

Added immediately after the existing empty-row skip, before any column read:

```diff
   for(const r of rows.slice(1)){
     if(!r.length || r.every(c=>c==="")) continue;
+    if (r.length !== h.length) continue; // skip malformed/misaligned rows rather than silently corrupting columns
     if(String(r[idx.isRetweet]??"").toLowerCase()==="true") continue;
```

### FIX 2 — test fixes

**File:** `D:\投资分析\.claude\skills\follow-aleabito\scripts\build-analytics.test.mjs`

(a) Fixture row 3's text field is now properly double-quoted with an embedded comma:

```diff
-3,https://x.com/aleabitoreddit/status/3,2026-07-05T10:00:00+00:00,,en,false,,5,0,0,0,50,0,0,,,999,bob,orig,quoting $NBIS, nice
+3,https://x.com/aleabitoreddit/status/3,2026-07-05T10:00:00+00:00,,en,false,,5,0,0,0,50,0,0,,,999,bob,orig,"quoting $NBIS, still cheap"
```

(b) Added a text-preservation assertion to the existing "convert drops retweets..." test:

```diff
   assert.equal(ev[1].tickers, "NBIS");
+  assert.equal(ev[1].text, "quoting $NBIS, still cheap");
 });
```

(c) Added a new test for the malformed-row guard:

```js
test("convert skips malformed rows (column-count mismatch)", () => {
  const bad = `id,url,createdAtISO,text
1,u,2026-07-07T00:00:00+00:00,"ok $AXTI"
2,u,2026-07-06T00:00:00+00:00,extra,column,here
`;
  const ev = convert(bad);
  assert.equal(ev.length, 1);
  assert.equal(ev[0].tickers, "AXTI");
});
```

### Test run (post-fix)

```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test build-analytics.test.mjs 2>&1 | tail -8
```

```
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 46.5717
```

**Result:** PASS — **# pass 3  # fail 0** ✓

### Commit

```bash
cd "/d/投资分析" && git add .claude/skills/follow-aleabito/scripts/build-analytics.mjs .claude/skills/follow-aleabito/scripts/build-analytics.test.mjs && git -c user.name="serenity-build" -c user.email="build@local" commit -F - <<'MSG'
fix(build-analytics): guard column-shift rows + test quoted-comma field

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>
MSG
```

**Commit Hash:** `82480cf`
**Files changed:** 2 files changed, 13 insertions(+), 1 deletion(-)
