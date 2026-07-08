# UPDATE-RUNBOOK.md — @aleabitoreddit 数据刷新手册

> 面向：需要定期刷新 `follow-aleabito` / `serenity-radar` / `serenity-method` / `serenity-lens` 所用数据的人。
> For future operators: how to refresh the @aleabitoreddit dataset that powers the 4 skills in `.claude/skills/`.

---

## 1. 一条命令刷新（首选路径 / Primary path）

```bash
cd "/d/投资分析"
node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs
```

**做了什么 / What it does:**
- 默认 `--source yan-labs`：`git clone`/`git pull --ff-only` GitHub 上的 `yan-labs/serenity-aleabitoreddit` 镜像仓库到 `data/sources/yan-labs/`。
- **为什么走 GitHub 而不是 X**：本机所在网络环境下 X（Twitter）被封锁，直连不可达；GitHub 可正常访问。这个镜像仓库由第三方定期从 X 同步 @aleabitoreddit 的推文，是当前唯一可靠、零凭据的刷新路径。
- 把镜像里的 `data/aleabitoreddit_tweets.csv` / `.json` 复制到本项目 `data/master/`。
- 调用 `build-analytics.mjs` 把 master CSV 转换成 radar 可直接消费的 `data/analytics/aleabito-mentions-events.csv`（表头：`tweet_id,created_at,kind,text,tickers,source_url,conversation_id,referenced_tweet_id`）。
- 尝试调用 `analyze-mentions.js --rebuild-only` 重建 cumulative/daily digest 分析文件。

**已知限制 / Known limitation:** `analyze-mentions.js --rebuild-only` 目前在纯镜像数据路径下会报 **`Invalid time value`** 并失败——这是已知问题，不影响 events CSV 的产出（events CSV 在 rebuild 调用之前就已经写盘成功）。**radar 只需要 events CSV**，所以这个限制不阻塞日常使用；累计/每日摘要类分析（cumulative/daily digest）暂时拿不到，如需要请手工排查 `analyze-mentions.js` 或跳过。

**无需凭据 / No credentials or VPN needed** — 不用 X token、不用 VPN、不用登录态。

---

## 2. 备份数据源 / Backup source

如果 GitHub 主镜像临时不可达（网络抖动、GitHub 限流等），可切换到第二个镜像：

```bash
node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs --source bryan
```

来源：`BryanChanPokJyu/twitter-scraper-aleabitoreddit`（twitterapi.io 抓取）。

**注意事项：**
- 这个源只提供 `tweets.json`，**不提供** `aleabitoreddit_tweets.csv`，且字段 schema 与主源不同（不是同一套列名）。
- 因此 **events CSV 转换管线（`build-analytics.mjs`）在这个源下会跳过 / 报错**——它不是能直接套用主源 schema 转换的数据，只能当作原始 JSON 备份存档，不能直接产出 radar 可用的 events CSV。
- 用途：主源恢复正常后，`bryan` 源可以作为交叉核对，或在主源长期不可用时手工处理。日常刷新请优先用 `--source yan-labs`。

---

## 3. 新鲜度自检 / Freshness self-check

**看 events CSV 当前最大日期 + 行数：**

```bash
cd "/d/投资分析"
python -c "import csv;r=list(csv.reader(open('data/analytics/aleabito-mentions-events.csv',encoding='utf-8')));ds=[x[1][:10] for x in r[1:] if len(x)>1];print('events',len(r)-1,'max',max(ds))"
```

**看镜像仓库自身的同步状态**（由镜像维护者的自动化写入，包含它最后一次从 X 拉取的时间）：

```bash
cat "/d/投资分析/data/master/sync_state.json"
```

字段说明：`last_update_time` = 镜像仓库最后一次成功从 X 同步的时间（不是你本地 `pull-mirror.mjs` 跑的时间）；`last_tweet_id` = 镜像已同步到的最新推文 ID。两者结合可以判断"数据到底新不新"——如果 `pull-mirror.mjs` 跑完后 events CSV 的 max 日期仍然落后很多，先看这个文件确认是镜像源本身滞后，还是本地转换出了问题。

---

## 4. 刷新后跑 radar / Run radar after refresh

```bash
node .claude/skills/serenity-radar/scripts/radar.js --window 14 --top 20
```

`FOLLOW_ALEABITO_REPORTS_DIR` 现在是可选的：不设置时两个脚本都默认使用项目内 `data/analytics`（零配置）；仅当需要指向别处时才设置，例如 `FOLLOW_ALEABITO_REPORTS_DIR="D:\投资分析\data\analytics"`（PowerShell）或 `FOLLOW_ALEABITO_REPORTS_DIR="/d/投资分析/data/analytics"`（git-bash）。

会输出四段信号：🔥Heating（升温）/ 🆕New（新进）/ 💪Conviction（高确信）/ 🔁Theme rotation（主题轮动），`asof` 字段显示 events CSV 的最新日期。

---

## 5. 未来：自建抓取（拿到 X 访问权限后）/ Future: self-hosted scraping

一旦具备以下任一条件 —— **(a)** VPN 能直连 X 且有 twitterapi.io key，或 **(b)** 有可登录的 X 账号 —— 就可以不再依赖第三方镜像，自建抓取管线。两条参考实现已retire 但**未删除**，存档在 `_archive/`，可以直接拿回来改：

### 5.1 twscrape 路径（需要 X 账号登录态）

参考实现：`_archive/retired-skills/serenity-skill/scripts/scrape.py`

- 依赖 `twscrape`，用真实 X 账号的用户名/密码/邮箱（`X_USERNAME` / `X_PASSWORD` / `X_EMAIL`，可选 `X_COOKIES`）登录后抓取 @aleabitoreddit 最新推文，追加写入 CSV。
- 步骤概览：
  1. `pip install twscrape pandas`
  2. 设置环境变量 `X_USERNAME`、`X_PASSWORD`、`X_EMAIL`（可选 `X_COOKIES` 复用已登录 cookie，减少验证码风险）。
  3. 运行 `python scrape.py`，产出追加到 `data/latest_tweets.csv`。
  4. 把产出接到 `build-analytics.mjs --master <这个csv> --out data/analytics/aleabito-mentions-events.csv`，复用现有转换逻辑（列名需要对齐 `build-analytics.mjs` 期望的 schema：`id,url,createdAtISO,...,isRetweet,...,quoted_id,...,text`）。
  5. 注意账号被限流/风控的风险，抓取频率不要太高。

### 5.2 follow-aleabito 官方 X API 路径（需要 twitterapi.io / X API key）

参考实现：`.claude/skills/follow-aleabito/scripts/fetch-updates.js` + `.claude/skills/follow-aleabito/scripts/analyze-mentions.js`（这两个脚本**没有 retire**，一直都在，只是本机因为没 token/被封网所以走不通）。

- 步骤概览：
  1. 在 `~/.follow-aleabito/.env` 里配置 `X_BEARER_TOKEN`（X API v2 的 Bearer Token）。
  2. `node .claude/skills/follow-aleabito/scripts/fetch-updates.js` 直接用 X API 拉取最新推文（如果没配 token，脚本会自动降级到 X 公共 syndication fallback，可能漏掉最新推文或截断长文）。
  3. `node .claude/skills/follow-aleabito/scripts/analyze-mentions.js` 用同一个 token 增量抓取 + 重建 cumulative/daily digest 分析（这条路径下没有 pull-mirror 的 `Invalid time value` 限制，因为它走的是原生数据流程，不是镜像 CSV 转换）。
  4. 一旦 X 直连恢复且 token 配好，这条路径产出的数据可以完全替代/补全镜像路径的缺口（尤其是 cumulative/daily digest）。

两条路径都建议先在小窗口（比如最近 3 天）试跑，确认字段和数量对得上，再接回主流程。

---

仅作信息跟踪，不构成投资建议。
