# Serenity 卡点研究工具 · 交接使用手册(给国内 agent)

> 目的:让另一个 agent(Claude Code / Codex / 其他能跑 Node 的 agent)在**国内网络环境**下,把这套"@aleabitoreddit(Serenity)供应链卡点"研究工具**跑起来并持续用**。
> 一句话:**X 被墙、但 GitHub 通** —— 所以数据一律走 GitHub 镜像刷新,绝不走 X API。

---

## 0. 环境前提

- **Node 18+**、**git**(必需)。
- **网络**:GitHub / npm 可达;**x.com / api.x.com / syndication.twitter.com 不可达(被墙)**。→ 只用 `pull-mirror`(GitHub 镜像),**不要**尝试 X API / twscrape / syndication 路径(会超时)。
- 无需任何 X token / X 账号 / VPN。
- 平台无关;Windows 下用 git-bash 跑 node、PowerShell 做文件操作即可。

## 1. 一次性:拉取仓库

```bash
git clone https://github.com/alexleewei97-create/SerenityInvest.git
cd SerenityInvest
```

仓库结构(拉下来就有):
```
.claude/skills/          # 4 个 skill(核心)
  ├─ follow-aleabito/    # 数据层:pull-mirror.mjs + build-analytics.mjs
  ├─ serenity-radar/     # 雷达:radar.js(注意力动量/下一步)
  ├─ serenity-method/    # 方法:5步卡点分析(纯 prompt,无脚本)
  └─ serenity-lens/      # 人格镜头:论点库 + 心智模型 + 表达DNA(纯 prompt)
data/                    # master(原始档案) / analytics(radar 输入) / sources(镜像克隆,git忽略)
docs/                    # 本手册、spec、plan、UPDATE-RUNBOOK
_archive/                # 退役的旧 skill、源码,忽略即可
```

## 2. 刷新数据(一条命令,随时可重跑)

```bash
node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs
```
它做三件事:①`git clone/pull` yan-labs 的 GitHub 镜像(@aleabitoreddit 全量推文,每日自动同步)→ `data/sources/yan-labs/`;②复制到 `data/master/aleabitoreddit_tweets.csv/.json`;③转换成雷达用的 `data/analytics/aleabito-mentions-events.csv`。
- 打印新鲜度(行数 / 最新日期 / 镜像同步时间)。想要更新到最新,重跑即可。
- 备份数据源:`--source bryan`(仅 JSON、schema 不同,主源失效时应急)。

> ⚠️ 已知限制:脚本末尾会尝试 `analyze-mentions.js --rebuild-only` 生成 cumulative/daily 汇总表,该步在镜像数据上会报 "Invalid time value" 失败——**这是预期的、已被 try/catch 兜住**;雷达只需 events CSV,不受影响。全时排行可用镜像自带的 `data/sources/yan-labs/data/ticker_stats.txt`。

## 3. 看当前卡点信号(雷达,零配置)

```bash
node .claude/skills/serenity-radar/scripts/radar.js --window 14 --top 20
# 可选:--asof YYYY-MM-DD 回看某日;--window 7 更紧;--json 机器可读
```
输出四段:🔥Heating(升温动量)、🆕New entrants(新进)、🎯Conviction(重仓核心)、🔄Theme rotation(主题轮动)。
- **数据路径零配置**:默认读 `<仓库>/data/analytics/aleabito-mentions-events.csv`;要指向别处才设 `FOLLOW_ALEABITO_REPORTS_DIR`。
- 读法:同时是 **New entrant + Heating、且所在 theme 在向上轮动** = 最强的"新兴关注"信号。

## 4. 应用方法与镜头(纯 prompt,任何 agent 都能用)

`serenity-method` 和 `serenity-lens` 是 **markdown prompt**,不是脚本。任何 LLM agent 的用法:**把对应 SKILL.md(+ references/)读进来,当作分析框架/系统提示,然后套到目标标的上。**

- **serenity-method**(`/.claude/skills/serenity-method/SKILL.md`):对**任意**标的做 5 步——① 关键卡点(4 条件:必须有/供给难扩/被设计-in/相对机会便宜)② 第一性原理(需求持久性/供给瓶颈/定价权/资本强度/地缘)③ Buffett 质量门(护城河/盈利/替换风险,**默认 unverified,只有有据才升级**)④ 叙事 vs 基本面卫生 ⑤ 结论分类:**研究地图 vs 可投资结论(默认研究地图)**。**绝不输出买卖信号。**
- **serenity-lens**(`/.claude/skills/serenity-lens/SKILL.md` + 5 个 references):双模式——A 分析镜头("Serenity 会怎么看 $X",引导到 method 闸门);B 人格扮演(第一人称 + 4 级证据标注 + 全仓/杠杆/期权自动风险提示)。内含逐票论点库、心智模型、表达 DNA、冲突数字对账(推文量以 6033 为准、战绩全标"自报未证实"等)。

## 5. 完整研究闭环(给 agent 的标准流程)

```
1) 刷新数据      node .../pull-mirror.mjs
2) 看信号        node .../radar.js --window 14 --top 20   → 挑升温/新进的美股卡点主题
3) 上一轮类比    用 serenity-lens/method:这个美股卡点在"上一轮"是谁?在 A 股对应哪个细分?
4) 卡点闸门      用 serenity-method 对候选跑 5 步 → 多数落"研究地图" + 列"需核实项"
5) 落地核实      (agent 若有实时行情/财报数据源)核实:业务占比、订单/认证、是否已大涨、估值分位
6) 产出          研究地图报告(非买卖建议),标清所有 unverified 假设
```

## 6. 美股→A股映射的正确姿势(重要经验)

- 雷达追踪的是 **@aleabitoreddit 的美股宇宙**(SIVE/NVDA/MU/AXTI/POET…),**不是 A 股**。它给的是"哪个卡点主题在升温"的**领先信号**,不是 A 股标的。
- 映射到 A 股靠**方法(类比)**,不是靠数据:美股卡点 → 上一轮类比 → A 股对应细分 → method 闸门。
- **两条铁律(踩过的坑)**:① 热门主题的 A 股龙头(光模块/光芯片/HBM/液冷/SiC 龙头)**大概率已被爆炒**,别当"未启动";真机会在**更上游/更小/更冷、或下一层/轮动到还没炒的主题**。② **"是否低估/未启动"必须用实时行情验证**——本工具与训练数据都无法确认当前价格,只能给方向和"需核实清单"。

## 7. 如果国内 agent 不是 Claude Code

- **脚本**:`radar.js`、`pull-mirror.mjs`、`build-analytics.mjs` 是标准 Node,任何环境 `node` 直接跑。
- **方法/镜头**:直接把 `serenity-method/SKILL.md`、`serenity-lens/SKILL.md`(及 references)的内容喂进该 agent 的 system prompt / 知识库即可,与具体 agent 框架无关。
- (可选)`npx skills add alexleewei97-create/SerenityInvest --full-depth` 可尝试装进 Codex 等 agent 的 skills 目录;不确定就用 `git clone` + 手动指路更稳。

## 8. 校验工具是否正常(交接自检)

```bash
node --test .claude/skills/follow-aleabito/scripts/build-analytics.test.mjs .claude/skills/follow-aleabito/scripts/pull-mirror.test.mjs   # 期望 6 pass / 0 fail
node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs        # 期望打印 rows≈6033, max 为近期日期
node .claude/skills/serenity-radar/scripts/radar.js --window 14 --top 5   # 期望 4 段信号
ls .claude/skills   # 期望正好 4 个:follow-aleabito serenity-method serenity-radar serenity-lens
```

## 9. 边界与免责

- **候选发生器 + 检查清单,不是预言机、不是买卖建议、绝不自动交易、无目标价。**
- 单账号脆弱性、幸存者偏差;战绩数字均自报未证实。
- 数据只到镜像最新同步日;方法侧模型知识有截止期。
- **仅作信息跟踪与研究框架,不构成投资建议。** 一切以你自己核实的公司公告、财报、实时行情为准。

---

## 附:进阶研究方向 & 报告清单(供国内 agent 深挖)

仓库内已备好的研究产出,按此顺序读:

1. **`reports/industrial-revolution-directions-2026-07-09.md`** —— **最该先读**。8 个工业革命级大方向的评估 + 对抗性核查(结论:大标签全"叙事领先兑现")。**重点是第四节"更优细分角落"**(非人形具身智能、实验室自动化硬件"卖铁锹"、端侧 CIM 存算一体、钠电上游、SMR 小堆、星载边缘计算等)+ **第五节"给国内 agent 的研究清单"**(已拆成可执行的查证/证伪任务,直接照做)。
2. **`reports/ashare-chokepoint-candidates-2026-07-08.md`** —— 美股卡点主题 → A股细分候选地图,含**自筛筛选器**(用 Serenity 三杠杆自己筛"未启动"标的)。
3. **`_SERENITY-SKILLS-UNDERSTANDING.md`** —— 方法/技能套件的统一理解(背景补充)。

**一条铁律(核查反复强调):** "产业兑现还早" ≠ "未爆发",是两条轴——对已被炒过至少一轮的大标签**默认扣分**,只在能找到"细分卡点公司尚未被定价"的一手证据(订单/产能/专利)时才当机会。真正的 alpha 不在大标签,在被"按外形/大词"错配定价的细分角落。

把上述方向按第 5 节闭环逐个交给 agent 去**查证/证伪**(不是去确认叙事)。
