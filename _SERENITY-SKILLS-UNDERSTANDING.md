# Serenity / @aleabitoreddit Skill Suite — Unified Synthesis

A single X/Twitter investing persona — **"Serenity" (@aleabitoreddit)**, an AI/semiconductor supply-chain analyst — has been distilled by **4 different authors** into **6 overlapping Claude Code skills**. This report reconciles them into one coherent picture.

---

## 1. The Big Picture: Serenity's Investing Philosophy

Serenity hunts **supply-chain chokepoints (卡点/bottlenecks)**: the small, obscure, hard-to-replace upstream link — a substrate, a laser, a chemical — that a booming AI-capex TAM must flow through, and that a hyperscaler will pay any price to keep flowing (`serenity-aleabitoreddit`, `serenity-method`, `serenity-reply`, `serenity-skill`). The edge comes from **asymmetric information**: names "too small for institutions to own, too technical for retail to parse," often European small-caps (`serenity-reply`), bought *before* index inclusion, Nasdaq listing, or institutional entry (`serenity-skill`). She prices these on **bottleneck game theory** — "what happens to the industry if they cut supply" and on **forward signed-contract ARR** — not trailing P/E or revenue multiples (`serenity-reply`, `serenity-aleabitoreddit`). She reasons from **first principles** (durability of demand, supply scarcity, pricing power, capital intensity, geopolitics) and reads **NVIDIA's investments as a 6-18-month leading signal** of the next bottleneck (`serenity-method`, `serenity-reply`). The result is a high-conviction, high-volatility, thematic small/micro-cap style (AI photonics/CPO, InP materials, memory/HBM, neoclouds, power/grid) that is explicitly **decision-support, never a buy signal**, with self-reported and unverified returns.

---

## 2. Comparison Table of the 6 Skills

| Skill | Author | Layer / Role | What ONLY it gives you | Key inputs | How to invoke |
|---|---|---|---|---|---|
| **follow-aleabito** | (data-pipeline author) | **DATA** | Only skill that hits the X API; owns raw fetch, ticker-mention CSVs, Chinese iMessage digest, Xiaohongshu brief, research map | `X_BEARER_TOKEN`, `~/.follow-aleabito/config.json`, `FOLLOW_ALEABITO_REPORTS_DIR`, macOS for iMessage/Chrome | "follow aleabitoreddit / Serenity", "daily Chinese updates", "60-day mention analytics", "写小红书 aleabito", "研究地图" |
| **serenity-aleabitoreddit** | (thesis-library author) | **PERSONA / LENS** (rich) | Per-ticker thesis library w/ conviction tiers + dated evolution + reversal flags; 14-point checklist; dated calibrated track record; 4 X-Articles routing | Live tweet archive `data/aleabitoreddit_tweets.json/.csv`, `xreach`, `check_repo.py`, external prices | Evaluating a buy/sell/size on his universe; "what would Serenity think"; **must run `skills update serenity-aleabitoreddit -y` first (stale in ~30 min)** |
| **serenity-method** | (method author) | **METHOD** | Only skill encoding her *procedure*: 5-step pipeline, 4-condition chokepoint test, 5 first-principles levers, Buffett gate defaulting "unverified", narrative quarantine | A ticker/theme/thesis; optionally follow-aleabito output; cited financials to escalate; optional local `$buffett` skill | "analyze like Serenity / 用 aleabito 的方法分析 / critical chokepoint 分析 / 第一性原理 + Buffett" |
| **serenity-radar** | (radar author) | **RADAR** | Only skill computing attention *momentum* (velocity = recent − prior) over the mention archive + next-move candidate generator | `aleabito-mentions-events.csv` (from follow-aleabito), `FOLLOW_ALEABITO_REPORTS_DIR`, Node, serenity-method gate | `node skills/serenity-radar/scripts/radar.js --window 14 --top 20`; "what is Serenity ramping on", "her next pick", "aleabito radar" |
| **serenity-reply** | (persona author) | **PERSONA / LENS** (roleplay) | Only skill with first-person roleplay vs advisor auto-switch; 4-tier evidence labeling; ethics_tier + high-risk exit; expression DNA | `SKILL.md`, `references/market-pulse.md` (as-of dated), web search tools | "用 Serenity 的视角", "aleabitoreddit 会怎么看", "Serenity 模式", "切换到 Serenity" |
| **serenity-skill** | @0xAgata | **STATIC snapshot** | Only skill with a self-refreshing scrape→LLM-distill→publish pipeline + companion website; portable SKILL.md for Claude Projects / Custom GPT | `SKILL.md` (static); for refresh: `twscrape` + X creds, `anthropic` SDK, `data/latest_tweets.csv` | Paste SKILL.md into a Project/Custom GPT; "what would Serenity think about $TICKER", "$AXTI analog for X", "chokepoint or just market share" |

---

## 3. The Shared Analytical Core

All six encode substantially the same framework; the differences are mostly framing/vocabulary.

**Bottleneck / chokepoint (the core lens).** Universal. `serenity-method` states it most rigorously as a **4-condition test** — customers must have it, supply can't scale fast, the company is certified/designed-in, and it's cheap vs the opportunity. `serenity-reply` names it "Supply Chain Chokepoint Theory" and adds independent 3rd-party corroboration (Point72, Craig-Hallum). `serenity-skill` frames it "Chokepoint > Market Share" (removing them delays the whole industry by years). `serenity-aleabitoreddit` sharpens it to **quantity vs monopoly PRICE power** ("don't need 3000% more material, just raise prices") and multi-hop BOM mapping.

**Small-cap-first, institutions-follow.** Universal. `serenity-skill`: buy before MSCI/Nasdaq/Blackrock entry, cap <$2B with TAM→$10B+. `serenity-reply`: "asymmetric information" at the "too small for institutions + too technical for retail" intersection, favoring EU small-caps. `serenity-aleabitoreddit`: retail can find chokepoints **4-6 weeks before institutions**; later 13F/analyst coverage is lagging *validation*. `serenity-radar` operationalizes it as the "move SMALLER (sub-$3B)" lever.

**TAM-expansion as asymmetric signal.** Strongest in `serenity-skill` (CPO ~$164M→$91B, "55,000%+"; ask ceiling at 10% capture; find the ~$500M-cap enabler). `serenity-radar` folds it into "move EARLIER in the cycle."

**Prior-supercycle analog.** Explicit in `serenity-skill` ("$SOI = SiPh substrate = $AXTI"; "$SIVE = CPO = $LITE"). Echoed in `serenity-aleabitoreddit` ("SIVE is what LITE looked like at the start").

**Vertical-integration premium.** Named in `serenity-skill` (materials-to-assembly control deserves a multiple premium: $COHR, $AAOI). Consistent with `serenity-aleabitoreddit`'s US fab-to-assembly notes on $AAOI.

**Decision heuristics — entry / sizing / exit / FOMO.**
- **Entry:** pre-volume-ramp on design wins/foundry qualification, not TTM revenue (`serenity-aleabitoreddit`, `serenity-method`); add on ~-30% drawdown if thesis intact (`serenity-skill`); buy tariff/macro risk-off flushes when demand is multi-year contracted (`serenity-aleabitoreddit`).
- **Sizing:** S/A/B/C/D/F conviction tiers, calls-over-shares for binary/China risk, "diversify by driver not ticker count" (`serenity-aleabitoreddit`); position-size language as a conviction tell (`serenity-radar`: UPWK $150k, ALAB $175k→$500k, SIVE "won't sell a share").
- **Exit:** exit only if the thesis breaks; contract loss / big active ATM / dilution as disqualifiers (`serenity-skill`, `serenity-aleabitoreddit`).
- **FOMO / dilution filter:** big active ATM + SBC = ceiling ($IREN $6B ATM = "AMC of datacenters") (`serenity-aleabitoreddit`, `serenity-method`, `serenity-radar` anti-patterns).
- **Options stance is CONTRADICTORY across skills** — see §6.

**Reconciliation note:** `serenity-method` deliberately adds a discipline the persona herself lacks — a **Buffett quality gate defaulting to "unverified,"** narrative quarantine, and "research map (研究地图) not investable conclusion (可投资结论)." This is the "framework purer than the person" finding also flagged in `serenity-reply` (H1 hold-out test: pure chokepoint framework judges module makers like $AAOI as replaceable and is *more conservative* than the real, momentum-chasing Serenity).

---

## 4. How They Compose Into One Pipeline

```
                          ┌─────────────────────────────┐
        X API / feed  ───► │  follow-aleabito (DATA)      │  ← the only live data owner
                          │  fetch-updates.js            │
                          │  analyze-mentions.js → CSVs  │
                          └───────┬─────────────┬────────┘
                                  │ events CSV   │ raw posts + briefs
                                  ▼              ▼
                    ┌────────────────────┐   ┌──────────────────────────┐
                    │ serenity-radar     │   │ serenity-method (METHOD) │
                    │ (RADAR)            │   │  5-step gate, Buffett     │
                    │ velocity, next-move│──►│  every radar candidate    │
                    └────────────────────┘   │  MUST pass this gate      │
                                             └───────────┬──────────────┘
                                                         │ applies to any ticker
                    ┌──────────────────────────────────┐│
   PERSONA/LENS ───►│ serenity-aleabitoreddit (rich lens)│  ← thesis library + track record
                    │ serenity-reply (roleplay + safety) │
                    └────────────────────────────────────┘
   STATIC snapshot ─►  serenity-skill (@0xAgata) — self-contained, own scrape/distill
```

**Roles:**
- **DATA (feeds others):** `follow-aleabito` — the sole live X-API pipeline; produces the `aleabito-mentions-events.csv` that `serenity-radar` consumes and the raw posts `serenity-method`/`serenity-aleabitoreddit` reason over.
- **METHOD:** `serenity-method` — how to reason; standalone but designed to consume follow-aleabito output; the mandatory gate for `serenity-radar` candidates.
- **RADAR:** `serenity-radar` — what's next; depends on both follow-aleabito (input) and serenity-method (gate).
- **PERSONA / LENS:** `serenity-aleabitoreddit` (thesis-library + checklist + track record) and `serenity-reply` (first-person roleplay + evidence discipline + safety scaffolding).
- **STATIC snapshot:** `serenity-skill` — a fan-made portable persona with its own scrape/distill pipeline (`twscrape` + `claude-opus-4-5`); self-contained, no dependency on the others.

**Redundancy — the near-duplicates:** `serenity-aleabitoreddit`, `serenity-reply`, and `serenity-skill` are all **persona/lens skills** covering the same worldview.
- **Prefer `serenity-aleabitoreddit`** when you want the *deepest, freshest* per-ticker read (dated thesis evolution, conviction tiers, reversal flags, calibrated track record) — but it goes stale in ~30 min and must be refreshed.
- **Prefer `serenity-reply`** when you want *safe interactive roleplay/advisory* with evidence-tier labeling and high-risk exits.
- **Prefer `serenity-skill`** only for a *portable, offline snapshot* (Claude Project / Custom GPT paste) — it is fan-made, static through May 2026, and the crudest (bear/bull hardcoded to only IREN/HOOD as bear).

---

## 5. Recommended Workflow (user in `D:\投资分析`)

> Note: `follow-aleabito` iMessage/Chrome fallbacks are **macOS-only** and will silently no-op on this Windows machine — the API path and CSV/brief generation still work with a valid `X_BEARER_TOKEN`. Use the Bash tool for the Node scripts. Set `FOLLOW_ALEABITO_REPORTS_DIR` to a path under `D:\投资分析`.

**Step 0 — One-time setup (DATA).**
`node scripts/setup-config.js --recipient <phone-or-apple-id>`, then create `~/.follow-aleabito/.env` and set `X_BEARER_TOKEN`; `export FOLLOW_ALEABITO_REPORTS_DIR="/d/投资分析/reports"`. Seed the archive once: `node scripts/analyze-mentions.js --backfill-days 60 --include-replies --resume`. *(follow-aleabito)*

**Step 1 — Keep the archive current (DATA).**
`node scripts/analyze-mentions.js --incremental --include-replies --resume` — recommended daily (~8:00 AM local). This refreshes the events/cumulative/daily CSVs everything downstream reads. *(follow-aleabito)*

**Step 2 — See where her attention is moving (RADAR).**
`FOLLOW_ALEABITO_REPORTS_DIR="/d/投资分析/reports" node skills/serenity-radar/scripts/radar.js --window 14 --top 20` → read the 🔥 Heating / 🆕 New entrants / 🎯 Conviction watch / 🔄 Theme rotation blocks. A **New entrant that is also Heating** is the strongest emerging-focus signal. *(serenity-radar)*

**Step 3 — Get her actual view on a specific ticker (LENS).**
First refresh: `skills update serenity-aleabitoreddit -y`. Then ask "what is Serenity's stance on $X" to pull stance / tier / dated evolution / reversal flags from the thesis library; check `articles.md` for long-form backing. If she never covered it, run the **14-point checklist**. *(serenity-aleabitoreddit)*

**Step 4 — Pressure-test it as a disciplined analysis (METHOD).**
Trigger "用 Serenity 的方法分析 $X / critical chokepoint 分析." Run the 5-step pipeline: 4-condition chokepoint test → 5 first-principles levers → Buffett gate (every field starts **unverified**, escalate only with cited financials) → narrative quarantine → classify **研究地图 (default) vs 可投资结论**. Output the 5-block beginner-friendly analysis. *(serenity-method)*

**Step 5 — Explore/roleplay & sanity-check tone (LENS).**
"用 Serenity 的视角看 $X" for a first-person read, or "should I buy $X" to auto-route to advisor mode with the 4-tier evidence labels and DYOR watermark; all-in/leverage questions trigger a plain risk warning. *(serenity-reply)*

**Step 6 — Deliver / track (DATA).**
For the daily Chinese digest: `fetch-updates.js --include-replies --lookback-hours 36 --max-tweets 50` → `build-digest-brief.js` → write the Chinese digest → (`send-imessage.js` only on macOS) → `mark-seen.js`. For a Xiaohongshu post: `build-xhs-brief.js --variants both`. For a durable map: `update-research-map.js`. Every Chinese deliverable ends with **仅作信息跟踪，不构成投资建议。** *(follow-aleabito, serenity-method)*

---

## 6. Overlaps & Conflicts

**Near-duplicate skills:** three persona/lens skills — `serenity-aleabitoreddit`, `serenity-reply`, `serenity-skill` — encode the same worldview and the same mental-model set (chokepoint, small-cap-first, NVIDIA-signal, vertical integration). Prefer per §4.

**Conflicting corpus/tweet counts** (all self-consistent within their own skill; differ because captured at different dates / different scrapers):
- ~**1,700** analyzed of 6,700+ (`serenity-reply`)
- ~**4,740** tweets, snapshot through May 2026, CSV ~24,083 rows superset (`serenity-skill`)
- ~**6,033** tweets 2025-07→2026-07 (`serenity-aleabitoreddit`)
- ~**6,120** posts / 750 tickers, 2025-07-02→2026-05-30 (`serenity-radar`)
- ~60 days of posts / daily digests around 2026-05-28..30 (`serenity-method`)

**Conflicting self-reported track-record %** (all flagged unverified):
- YTD **237% / 477% / 4502.45%** (`serenity-aleabitoreddit`)
- **3,840% / 3840.39%** YTD (`serenity-reply`, `serenity-skill`)
- **630.44%** pre-X 1yr, +564.36% Jan-Mar (`serenity-reply`)

**Flagship-call figures differ** for $AXTI: "$700M MC entry → +1,057% by Apr 2026" (`serenity-aleabitoreddit`) vs "$12→$104+, $500M→$2.6B MC, 1766% claimed" (`serenity-reply`) vs "InP 60-70% world supply" (`serenity-skill`). InP control stated as **~40%** (`serenity-aleabitoreddit`) vs **~60-70%** (`serenity-reply`, `serenity-skill`); critics say key player, not absolute monopolist (`serenity-reply`).

**Options stance is directly CONTRADICTORY:**
- "never touch options / markets are positive-sum if you're not touching options" (`serenity-reply`, `serenity-skill`)
- but she buys **long-dated leaps on Vega/IV mispricing** (EWY 2028 leaps at 32% IV; XLU 14-16% IV) and prefers **calls over shares** for binary/China risk (`serenity-aleabitoreddit`). `serenity-reply` explicitly flags the EWY IV-expansion play as a contradiction to her own "never options" claim.

**Internal follow-aleabito conflict:** default report dir mismatch — SKILL.md says `$HOME/Documents/aleabito-reports`, but `analyze-mentions.js` code defaults to `$HOME/Documents/us stock marketplace/reports`. Set `FOLLOW_ALEABITO_REPORTS_DIR` explicitly. `serenity-radar` inherits the same fallback.

**Most-authoritative source, by topic:**
- **Live data / mention counts / CSVs:** `follow-aleabito` (only one that hits the API).
- **Attention momentum / what's next:** `serenity-radar`.
- **The reasoning method:** `serenity-method`.
- **Per-ticker stance, dated evolution, calibrated track record:** `serenity-aleabitoreddit` (has an independent calibration note: ~61% 30-day directional accuracy, 30/49; ~41% strict +10/-10% hits).
- **Provenance / evidence discipline / persona blind spots:** `serenity-reply` (4-tier evidence labeling, ethics_tier, documented contradictions).
- **Least authoritative:** `serenity-skill` — fan-made, static, LLM-regenerated (can drift/hallucinate), crude hardcoded sentiment.

---

## 7. Consolidated Caveats & Risks

- **Not financial advice / decision-support only.** Every skill insists it is a lens/candidate-generator, never a buy/sell signal, never auto-trading (`serenity-aleabitoreddit`, `serenity-method`, `serenity-radar`, `serenity-reply`, `serenity-skill`). Mandatory footer: **仅作信息跟踪，不构成投资建议。**
- **Self-reported, unverified returns.** All % figures are her own screenshots; obvious **survivorship/selection bias** — winners are loud, losers fade; **no public error-admission record** found (`serenity-reply`, `serenity-aleabitoreddit`, `serenity-skill`).
- **Documented reversals** puncture infallibility: IQE +316% then reversed into distress (`serenity-reply`); IREN -38%, NBIS -35% in the Nov-2025 drawdown, held through (`serenity-radar`, `serenity-aleabitoreddit`); reversal flags on IREN/POET/HOOD/SNAP/LITE (`serenity-aleabitoreddit`).
- **Single-account fragility:** one person, one style, one mostly-AI-up-cycle era (`serenity-radar`, `serenity-skill`).
- **Staleness dates:** `serenity-aleabitoreddit` goes stale in **~30 min** (mandatory refresh); `serenity-reply` framework dated 2026-05-26, market-pulse as-of 2026-05-28; `serenity-method` corpus ~2026-05-28..30; `serenity-skill` static through May 2026; radar archive ends 2026-05-30 (only as fresh as the last incremental fetch).
- **Data-quality traps:** without `X_BEARER_TOKEN`, follow-aleabito analytics is non-functional (status degraded) and digest degrades to syndication; syndication/Chrome fallbacks are heuristic and macOS-only; radar **reply inflation** — a name can "heat up" because she's arguing, not initiating; ticker regex `$([A-Z]{1,5})` over-counts non-ticker all-caps (`serenity-skill`).
- **Volatile micro/small-caps** on ~1.25-1.5x margin, -35% to -89% drawdowns; sizing "not appropriate to copy blindly" (`serenity-aleabitoreddit`, `serenity-reply`).
- **Narrow universe:** weak as a general-market tool (`serenity-aleabitoreddit`, `serenity-method`).
- **The captured edge is the framework, not her proprietary first-person DD** (company visits, original-language filings) (`serenity-skill`); much customer-path "evidence" is OSINT inference, not confirmed revenue (`serenity-aleabitoreddit`).

---

## 8. Notable Specifics Worth Remembering

**Ticker universe (bull/thesis):**
- **CPO / photonics:** SIVE, AAOI, LITE, COHR, POET, JBL, AXTI, SOI, IQE, TSEM, MTSI, LPK (`follow-aleabito` theme list)
- **Power / 800VDC:** XFAB, NVTS, POWI, WOLF, ON
- **AI compute / memory / neocloud:** NVDA (demand anchor), AMD, MU, MRVL, AVGO, INTC, MSFT, AMZN, GOOGL, NBIS, META, IREN, CIFR, CRWV, SNDK
- **Emerging themes:** humanoid robotics (Agility/$CCXI, LeaderDrive, Harmonic Drive), Cerebras/$CBRS inference scarcity, EU Chips Act 2.0 photonics, BBU/power-cell bottlenecks (`serenity-aleabitoreddit`)

**Signature supply-chain climb ("bottleneck of the bottleneck"):**
hyperscaler capex → GPU/ASIC → transceiver/laser (SIVE) → InP epiwafer (IQE) → InP substrate (AXTI) → indium / high-purity red phosphorus (Nippon Chemical 4092). "Follow-the-worker": Foxconn (too diluted, ~$123B) → subsidiary Shunsin/6451 (`serenity-radar`, `serenity-method`, `serenity-aleabitoreddit`).

**CPO / photonics supercycle thesis:** CPO TAM ~**$164M (2026) → $91B (2028)** ("55,000%+"); GS optical TAM 9x, $15B→$154B; AI capex **$3-4T/yr by 2030** (Jensen Huang) (`serenity-skill`).

**Flagship calls:** $AXTI "Strait of $AXTI" ($700M MC → +1,057%, controls ~40% InP per `serenity-aleabitoreddit`; $12→$104+ per `serenity-reply`); $SIVE ("what LITE looked like at the start," ~+1900% then sharp CPO drawdown, JP Morgan 5.25%+ stake); $MU (predicted 73-75% GM, actual 74.9%); EWY 2028 leaps +300-485% on IV expansion (`serenity-aleabitoreddit`).

**Anti-thesis / bearish names:** **$IREN** ("AMC of datacenters," "dumpster fire," $6B ATM ~51% dilution, founders' $1.14B SBC, fake NVDA-partnership claim); **$HOOD** (should lose to $IBKR); **$CRWV** F-tier post-Nov-2025; prefers **$NBIS over $IREN** (NVDA stake). Anti-patterns: IONQ/OKLO/QBTS zero-rev hype, SLNH serial dilution, AAOI $600M ATM overhang, paywalled TA gurus. Hardcoded bear_list = {IREN, HOOD} in `serenity-skill`.

**Neocloud financing-quality spectrum:** NBIS (NVDA + convertibles, S-tier, #1 most-mentioned = 680 mentions) > CIFR/WULF (colo, hyperscaler backstop) > IREN (ATM) > CRWV (heavy debt) (`serenity-aleabitoreddit`).

**Theme rotation by quarter:** Q3'25 memes/squeeze (UPWK, ALAB, HIMS, HOOD, GME) → Q4'25 neoclouds (NBIS, IREN, CIFR, CRWV) → Q1'26 photonics/materials (AXTI, LITE, AAOI, SIVE, COHR, MU) → Q2'26 CPO supercycle (SIVE, LITE, AAOI, AXTI, MRVL, SOI, JBL, XFAB) (`serenity-radar`).

**Signature phrases / Expression DNA:** "thesis" (never "tips/picks"), "bottleneck," "chokepoint," "hyperscalers," "supercycle," "anon," "chat," "TLDR:," "cooked," "positive sum," "speed running," "goes brrr," "pretty decent, right?," "not bullish enough"; always $-prefixed tickers, arrow chains, precise % returns, ticker-classification lists (Core/Silver/Robotics/Energy/Speculative). Catchphrase: **"Markets are generally positive sum if you're not touching options."** (`serenity-reply`, `serenity-skill`)

**Thresholds & numbers to remember:**
- research_priority: **≥50 high, ≥15 medium, ≥5 watchlist**, else low (`follow-aleabito`)
- moonshot market-cap headroom: **<~$3B**; small-cap-first cap **<$2B** with TAM→$10B+ (`serenity-aleabitoreddit`, `serenity-skill`)
- institutional lag / validation window: **4-6 weeks** (`serenity-aleabitoreddit`, `serenity-reply`); validation typically **5-60 trading days**, not 1-day copy-trade
- radar defaults: window **14 days**, top **20**; Heating = recent≥2 & velocity>0; add on **-30%** drawdown if thesis intact (`serenity-skill`)
- iMessage chunk 3500 chars; seenTweets pruned after 90 days; incremental overlap 48h; backfill 60 days (`follow-aleabito`)
- distill pipeline: model **claude-opus-4-5**, max_tokens 4000, scrape 200 tweets/run, monthly (每月1号) (`serenity-skill`)

**Unverified credentials (self-reported, none independently confirmed):** a Nature paper beating DeepMind, RISC-V Foundation membership, a declined $6/share NVIDIA offer (~2018); ex-Reddit/WSB, X account created 2025-07-02, WSB-banned after AXTI, ~300-360k+ followers, 27,500+ paid subscribers by May 2026 (`serenity-reply`, `serenity-aleabitoreddit`).

---

*For information tracking only; not investment advice. / 仅作信息跟踪，不构成投资建议。*