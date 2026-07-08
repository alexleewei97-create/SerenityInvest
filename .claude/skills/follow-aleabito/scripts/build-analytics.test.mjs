import { test } from "node:test";
import assert from "node:assert/strict";
import { convert, extractTickers } from "./build-analytics.mjs";

const FIXTURE = `id,url,createdAtISO,createdAtLocal,lang,isRetweet,retweetedBy,likes,retweets,replies,quotes,views,bookmarks,media_count,media_urls,link_urls,quoted_id,quoted_author,quoted_text,text
1,https://x.com/aleabitoreddit/status/1,2026-07-07T10:00:00+00:00,,en,false,,10,1,0,0,100,0,0,,,,,,I like $axti and $AXTI and $SIVE
2,https://x.com/aleabitoreddit/status/2,2026-07-06T10:00:00+00:00,,en,true,acct,0,0,0,0,0,0,0,,,,,,RT should be dropped
3,https://x.com/aleabitoreddit/status/3,2026-07-05T10:00:00+00:00,,en,false,,5,0,0,0,50,0,0,,,999,bob,orig,"quoting $NBIS, still cheap"
`;

test("extractTickers dedups/uppercases/validates/sorts", () => {
  assert.deepEqual(extractTickers("buy $sive and $AXTI, skip $toolongticker123456 and plain USD"), ["AXTI", "SIVE"]);
});

test("convert drops retweets, sets kind + referenced id, joins tickers", () => {
  const ev = convert(FIXTURE);
  assert.equal(ev.length, 2);
  assert.equal(ev[0].tweet_id, "1");
  assert.equal(ev[0].tickers, "AXTI|SIVE");
  assert.equal(ev[0].kind, "post");
  assert.equal(ev[0].referenced_tweet_id, "");
  assert.equal(ev[1].kind, "quote");
  assert.equal(ev[1].referenced_tweet_id, "999");
  assert.equal(ev[1].tickers, "NBIS");
  assert.equal(ev[1].text, "quoting $NBIS, still cheap");
});

test("convert skips malformed rows (column-count mismatch)", () => {
  const bad = `id,url,createdAtISO,text
1,u,2026-07-07T00:00:00+00:00,"ok $AXTI"
2,u,2026-07-06T00:00:00+00:00,extra,column,here
`;
  const ev = convert(bad);
  assert.equal(ev.length, 1);
  assert.equal(ev[0].tickers, "AXTI");
});
