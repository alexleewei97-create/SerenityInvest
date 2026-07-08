# Serenity Skill Suite —「最强版本」设计规格

- **日期 / Date:** 2026-07-08
- **项目 / Project:** `D:\投资分析`
- **状态 / Status:** 设计已获用户批准(待 spec 复核)
- **作者 / Author:** Claude (Opus 4.8) + 用户

---

## 1. 目标 / Goal

把从同一个 X 投资人 **Serenity (@aleabitoreddit)** 蒸馏出来的 **6 个高度重叠的 Claude Code skill**,整理成 **1 个专业、去重、数据刷新到今天的「最强版本」**——形态为**精炼分层套件**:6 → 4 个 skill,配一套干净的项目目录、一份刷新到 2026-07-07 的主数据集,以及一条"以后想更新再手动拉"的更新路径。

用户三项原始诉求:
1. 从专业角度整理所有目录;
2. 更新所有推文信息(要最新数据);
3. 最终产出一个最强版本。

---

## 2. 关键约束 / Constraints(实测得出)

- **X/Twitter 在本机被网络封锁。** 实测:`example.com` HTTP 200,但 `syndication.twitter.com` TLS 握手失败、`x.com` 连接超时。→ 本机所有直连 X 的抓取路径(X API / syndication / twscrape)**都不可用**,与是否有 token 无关。
- **用户无 X_BEARER_TOKEN、无 X 登录凭据。**
- **本机 WebSearch 不可用**(当前模型不支持);**WebFetch 无法到达 X syndication**("Socket is closed")。
- **✅ GitHub / npm / 普通网站可达**(`git clone`、`npx` 实测成功)。→ **突破口:GitHub 上有活跃维护的 @aleabitoreddit 推文镜像。**

### 数据源盘点 / Data sources

| 来源 | 新鲜度 | 内容 | 本机可达 |
|---|---|---|---|
| 直连 X(API/syndication/twscrape) | live | 全量 | ❌ 被封 + 无凭据 |
| `0xagata` CSV(当前已装) | 到 **2026-05-30**,抓取器 6/1 停更 | id/date/content/likes/rt/url(6 列) | ✅ 已有但陈旧 |
| **`yan-labs` GitHub 档案** | 到 **2026-07-07**,今日 06:11Z 自动同步 | **20 列富字段**(text/likes/views/quotes/media/quoted…) | ✅ **GitHub 可达** |
| `BryanChanPokJyu` GitHub(twitterapi.io) | 昨日更新 + 已打分信号 + 看板 | tweets.json + scored_signals/top_picks | ✅ GitHub 可达(备份源) |

**选定主数据源:`yan-labs/serenity-aleabitoreddit` 的 `data/aleabitoreddit_tweets.csv`**(6033 条,`createdAtISO` 2025-07-02 → 2026-07-07)。Bryan 作备份源。

---

## 3. 已批准决策 / Approved decisions

1. **形态:** 精炼分层套件,6 → 4。
2. **数据源:** yan-labs GitHub 镜像。
3. **更新节奏:** **一次性拉到今天**;不做每日自动化;以后手动重跑即可。
4. **命名:** 新合并的人格镜头叫 **`serenity-lens`**。
5. **垃圾目录:** **移入 `_archive\`(移动,不强删)**。
6. **radar:** 顺带刷新其 `patterns/signals` 里的示例数字到最新档案。

---

## 4. 目标架构 / Target architecture:4 个 skill

| 保留/新建 | Skill | 角色 | 处理 |
|---|---|---|---|
| 保留(改造) | **follow-aleabito** | 数据层 DATA | 新增 `pull-mirror` + `build-analytics`;数据改从 yan-labs 镜像来,不再依赖被封的 X |
| 保留(微调) | **serenity-method** | 方法 METHOD | 原样保留;修脚本路径引用;"接实时数据"改指向镜像更新流程 |
| 保留(改造) | **serenity-radar** | 雷达 RADAR | 数据口径指向项目 `data/analytics`;刷新 patterns/signals 示例数字 |
| 新建(合并) | **serenity-lens** | 人格镜头 LENS | 三合一:`serenity-aleabitoreddit` + `serenity-reply` + `serenity-skill` |
| 退役 | 旧 3 个人格 skill | — | 移入 `_archive\retired-skills\` |

---

## 5. 目标目录布局 / Directory layout

```
D:\投资分析\
├─ .claude\skills\                       # Claude Code 实际加载的 4 个最终 skill
│  ├─ follow-aleabito\
│  │  └─ scripts\  (+ pull-mirror.mjs, build-analytics.mjs)
│  ├─ serenity-method\
│  ├─ serenity-radar\
│  └─ serenity-lens\                      # 新合并
├─ data\
│  ├─ master\    aleabitoreddit_tweets.csv | .json | sync_state.json   # 权威原始档案 → 今天
│  ├─ analytics\ aleabito-mentions-events.csv | ...-cumulative.csv | ...-daily.csv
│  └─ sources\   yan-labs\ | bryan\ | 0xagata-2026-05-30\             # 溯源快照
├─ reports\                               # 生成的简报/研究地图/看板输出
├─ docs\
│  ├─ superpowers\specs\2026-07-08-serenity-strongest-version-design.md
│  └─ UPDATE-RUNBOOK.md                   # 以后刷新:一条命令重拉镜像
├─ _archive\
│  ├─ aleabito-serenity-skills-main\      # 原始本地源 repo
│  ├─ retired-skills\ serenity-aleabitoreddit\ | serenity-reply\ | serenity-skill\
│  └─ junk-agent-dirs\                     # 从根目录移入的 ~48 个安装扇出垃圾目录
└─ _SERENITY-SKILLS-UNDERSTANDING.md      # 已生成的统一理解报告(保留)
```

`FOLLOW_ALEABITO_REPORTS_DIR` 统一指向 `D:\投资分析\data\analytics`。

---

## 6. 数据契约与数据流 / Data contract & flow

### 6.1 数据流

```
yan-labs GitHub repo (auto-synced daily)
   │  scripts\pull-mirror.mjs   (git clone/pull —— GitHub 可达,X 不可达)
   ▼
data\master\aleabitoreddit_tweets.csv/json  (6033 行, 20 列)
   │  scripts\build-analytics.mjs   (转 schema + 抽 ticker)
   ▼
data\analytics\aleabito-mentions-events.csv   (EVENT_HEADERS)
   │  analyze-mentions.js --rebuild-only        (复用已测逻辑, 不碰 X)
   ▼
data\analytics\...-cumulative.csv + ...-daily.csv
   │
   ▼
serenity-radar (动量/下一步)   +   serenity-method / serenity-lens (对任意标的推理)
```

### 6.2 目标 events CSV schema(必须 byte 兼容,radar 与 analyze-mentions 都依赖)

`EVENT_HEADERS` = `tweet_id, created_at, kind, text, tickers, source_url, conversation_id, referenced_tweet_id`

radar.js 实际只用 `created_at`(取前 10 位 YYYY-MM-DD)、`text`、`tickers`(`|` 分隔)。

### 6.3 转换映射(yan-labs → events CSV)

| events 列 | 来源(yan-labs 列) | 规则 |
|---|---|---|
| `tweet_id` | `id` | 直取 |
| `created_at` | `createdAtISO` | 直取(ISO8601) |
| `kind` | `quoted_id` | 有 `quoted_id` → `quote`;否则 `post`(⚠️ 镜像无 reply 标记,reply 计入 post,见风险 R3) |
| `text` | `text` | 直取 |
| `tickers` | `text` | 用 follow-aleabito 的 `extractTickers()` 同款 cashtag 正则抽取,`|` join |
| `source_url` | `url` | 直取 |
| `conversation_id` | — | 空(镜像无) |
| `referenced_tweet_id` | `quoted_id` | 有则填,否则空 |

**过滤:** `isRetweet == true` 的行剔除(沿用 follow-aleabito"排除转推"约定)。

---

## 7. 组件规格 / Component specs

### 7.1 follow-aleabito(数据层改造)

**新增 `scripts/pull-mirror.mjs`** — 一条命令"更新到今天":
- 输入(flags):`--source yan-labs|bryan`(默认 yan-labs)、`--repo-dir data/sources/<name>`、`--master-dir data/master`。
- 行为:若 `data/sources/<name>` 已是 git repo → `git pull`;否则 `git clone --depth 1 <url>`。然后把镜像的 `data/aleabitoreddit_tweets.csv/.json` + `sync_state.json` 复制到 `data/master/`。
- 输出:打印新鲜度报告(行数、`createdAtISO` min/max、镜像 `last_update_time`)。
- 不需要任何凭据 / VPN。

**新增 `scripts/build-analytics.mjs`** — master → events CSV:
- 输入:`--master data/master/aleabitoreddit_tweets.csv`、`--out data/analytics/aleabito-mentions-events.csv`。
- 行为:按 §6.3 映射 + `extractTickers` 抽 ticker + 过滤转推 → 写 events CSV(`EVENT_HEADERS`)。
- 随后调用(或提示调用)`analyze-mentions.js --rebuild-only --events <events.csv> --output-dir data/analytics` 重建 cumulative/daily。

**一键封装:** `pull-mirror.mjs` 末尾顺序调用 `build-analytics.mjs` + `analyze-mentions.js --rebuild-only`,做到"一条命令刷到今天"。

**SKILL.md 更新:** 把"需要 X_BEARER_TOKEN 才能抓"的默认路径改为"本机 X 被封时,用 `pull-mirror` 从 GitHub 镜像刷新";保留 X API 路径作为"有 token + 能连 X 时"的可选项。iMessage/Chrome 回退明确标注 macOS-only(本机 no-op)。

### 7.2 serenity-method(微调)

- 内容原样保留(它是 method-only、无数据依赖的核心)。
- 修 SKILL.md 里 `skills/...` 的仓库根路径引用 → `.claude/skills/...`。
- "Optional: tie into the live feed" 段:把 `follow-aleabito` 的 X fetch 改述为 `pull-mirror` 镜像刷新。

### 7.3 serenity-radar(改造 + 刷新)

- 数据路径:默认读 `FOLLOW_ALEABITO_REPORTS_DIR`(= `data/analytics`)下的 `aleabito-mentions-events.csv`。
- 修 SKILL.md 脚本路径引用。
- **刷新示例数字:** 用刷新后的档案(到 2026-07-07)重跑 radar,把 `references/patterns.md` / `signals.md` 里过时的示例(主题轮动季度、热门 ticker 例子)更新到当前窗口的真实结果。定性模式(卡点逻辑、三杠杆)不动。
- 保留全部"候选发生器 ≠ 预言机 / 幸存者偏差 / 不构成投资建议"免责。

### 7.4 serenity-lens(新建合并)

**SKILL.md**(统一触发 + 双模式):
- 触发词去重合并三家的:"用 Serenity 视角 / aleabitoreddit 会怎么看 / Serenity 模式 / what would Serenity think about $X / 用她的方法看 / 这是不是真卡点 / $AXTI 的类比"。
- 模式 A(分析镜头):"Serenity 会怎么看 $X" → 用论点库 + 卡点/小市值/TAM/类比框架;引导到 serenity-method 做纪律化闸门。
- 模式 B(人格扮演):"用 Serenity 视角/切换到 Serenity" → 第一人称口吻 + reply 的 4 级证据标注 + 高风险(全仓/杠杆/期权)自动风险提示与顾问模式切换。

**references/(取各家最强):**
- `thesis-library.md` ← yan-labs `theses.md` + `track-record.md` + `analysis/*.md`(最新最全,已到 6033 条),用刷新档案校准 top ticker。
- `mental-models.md` ← reply `03-expression-dna` + skill 的 6 心智模型 + 决策启发式,去重合并。
- `evidence-and-safety.md` ← reply 的 4 级证据分级 + ethics/高风险退出。
- `external-views.md` ← reply 的批评者/外部视角(诚实反面)。
- `expression-dna.md` ← 签名短语 + 结构 + 语言规则(默认跟随用户语言)。

**冲突对账规则**(写进 `serenity-lens` 顶部"数据口径"说明):
- 推文量:以主数据源 **6033 条(→2026-07-07)** 为准,其余(1700/4740)标注为不同抓取快照。
- 战绩 %:全部标注"自报、未经独立证实";引用 yan-labs 的校准注(~61% 30 日方向准确率)作为唯一有校准依据的数字。
- InP 控制份额等分歧(40% vs 60-70%):并列呈现 + 标注来源与不确定性。

**退役:** `serenity-aleabitoreddit` / `serenity-reply` / `serenity-skill` 移入 `_archive\retired-skills\`,从 `.claude/skills` 移除。

---

## 8. 目录清理 / Cleanup

- 把根目录下 ~48 个安装扇出的垃圾 agent 目录(`.adal`…`.zencoder`、`agent\`、`skills\`、旧 `data\`)**移入** `_archive\junk-agent-dirs\`。
- 原始源 repo `aleabito-serenity-skills-main\` 移入 `_archive\`。
- ⚠️ 移动大批目录可能触发自动安全拦截:实施时**逐步移动 + 遇阻则列清单请用户授权**,绝不强删。移动=可逆。

---

## 9. 更新说明书 / UPDATE-RUNBOOK.md(交付物)

写一份 `docs\UPDATE-RUNBOOK.md`,内容:
- 一条命令刷新:`node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs`(自动 clone/pull → 转换 → 重建 analytics)。
- 如何切换到 Bryan 备份源(`--source bryan`)。
- 未来若拿到 X 访问(VPN + twitterapi.io key 或 X 账号):如何改用自建抓取(方案二)的步骤存档。
- 各数据源的新鲜度自检命令。

---

## 10. 非目标 / Non-goals(YAGNI)

- 不做每日自动同步 / 定时任务(用户明确只要"更新到今天")。
- 不自建抓取器(方案二),只在 runbook 留档。
- 不把 4 个 skill 合并成单一 mega-skill(保留分层边界)。
- 不删除任何原始内容(全部 `_archive` 保底,可回滚)。
- 不改 serenity-method 的分析逻辑(只改路径/接口引用)。

---

## 11. 风险与缓解 / Risks

| # | 风险 | 缓解 |
|---|---|---|
| R1 | yan-labs 镜像停更 / 删库 | 保留 Bryan 备份源 + `data/sources` 本地快照 + runbook 留自建抓取方案 |
| R2 | 镜像 schema 变更 | `build-analytics` 做列名容错 + 校验(缺列即报错) |
| R3 | 镜像无 reply 标记,reply 计入 post | cumulative 的 post/quote/reply 拆分略失真;radar 不受影响(只用 count);在 SKILL 注明 |
| R4 | 批量移动目录被安全拦截 | 逐步移动 + 遇阻请用户授权;移动可逆 |
| R5 | ticker 正则过度抽取(全大写词误判) | 沿用 follow-aleabito 已验证的 `isValidTicker` 正则 |

---

## 12. 验收 / Verification(每步可观测)

1. `pull-mirror` 跑完:`data/master/aleabitoreddit_tweets.csv` 存在,`createdAtISO` max = 2026-07-07,行数 ≈ 6033。
2. `build-analytics` 跑完:`data/analytics/aleabito-mentions-events.csv` 表头 = `EVENT_HEADERS`,行数与主档案一致(减去转推),`tickers` 列非空占比合理。
3. `analyze-mentions.js --rebuild-only` 产出 cumulative/daily,`latest_event` = 2026-07-07。
4. `radar.js --window 14 --top 20` 正常输出四段信号,`asof` = 2026-07-07,升温榜含近月真实 ticker(可与 Bryan `top_picks.json` 的 AEVA/LPK/AXTI 交叉验证)。
5. `.claude/skills` 下正好 4 个 skill,均有合法 frontmatter;旧 3 人格 skill 已在 `_archive`。
6. 根目录已无 ~48 垃圾 agent 目录(在 `_archive\junk-agent-dirs\`)。
7. `serenity-lens` 触发词能召唤;`references/` 五个文件齐全;冲突数字有对账说明。

---

## 13. 回滚 / Rollback

所有原始内容(3 个退役 skill、源 repo、垃圾目录、0xagata 旧数据)均**移动**到 `_archive\` 而非删除;`.claude/skills` 的改动可从 `_archive` 恢复。数据层改造是新增脚本,不覆盖原 `fetch-updates.js` / `analyze-mentions.js`(X API 路径保留)。
