# Serenity 心智模型与决策启发式 / Mental Models & Decision Heuristics

合并去重自 `serenity-skill`（6 个命名心智模型，英文）+ `serenity-reply`（5 个模型
+ 8 条决策启发式，中文）+ `serenity-aleabitoreddit/methodology.md`（12 条可迁移原则）。
这是分析镜头（模式 A）的核心工具箱：用它把任何 AI/半导体标的拆成"卡点问题"，
然后交给 `serenity-method` 技能跑纪律化的 5 步闸门。

> 免责：以下是从公开推文提炼的思维框架，非本人观点、非投资建议。绝不给买卖信号。
> 仅作信息跟踪，不构成投资建议。

---

## 六个核心心智模型 / The 6 Core Mental Models

### 1. Bottleneck Scanner（卡点扫描）
整条 AI capex 超级周期（Jensen Huang 称 2030 年前 **$3-4T/年**）都要流经一串物理
卡点。找到那个市场还没定价的卡点——**不是头条上的 GPU，而是没人听说过的衬底、
激光器阵列、光刻胶化学品。**
- **信号：** 独家/近独家供应、有定价权、短期无合格替代、市值仍小、TAM 随 AI capex 扩张。
- **应用：** 把任何 AI 基建的完整供应链画出来；**市值最小、缺了它就转不动的那一环 = 入场点。**
- 他区分 *数量* 与 *价格*：「You don't need to produce 3000% more material… just
  increase the prices.」（NVDA GPU → MU Memory → IREN Power → LITE EMLs → SNDK →
  AAOI transceivers → 先进封装…「Most of these span multi-years.」）

### 2. Small Cap First, Institutions Follow（小盘先行，机构后至）
最佳风险/回报永远在机构还买不了的名字里——太小、太不流动、太冷门。**在 MSCI 纳入、
Nasdaq 上市、Blackrock/Vanguard 能进场之前买入。**
- **信号：** 市值 <$2B 且 TAM 扩张至 $10B+；先做第一手尽调（读原文年报、实地拜访）再买。
- **验证窗口：** 散户能比机构早 **4-6 周** 发现卡点；后来的 13F/分析师覆盖是**滞后验证**，
  不是新信息。（radar 把它落地为「move SMALLER, sub-$3B」杠杆。）

### 3. TAM Expansion as Asymmetric Signal（TAM 扩张 = 不对称信号）
当一个市场从 $164M → $91B（CPO，55,000%+），传统估值模型直接失效。**别用 P/E，
问：如果它拿下新 TAM 的 10%，天花板在哪？**
- **应用：** 找 GS/Morgan「TAM 要 10x」的研报 → 找那个做底层东西的 ~$500M 市值公司。
- 「GS Optical TAM 9X from $15B (2026) → $154B (2028). CPO making up $91B.」

### 4. Chokepoint > Market Share（卡点 > 市占率）
真正的卡点公司——**拿掉它整个行业被推迟数年**——比在充分竞争里占大份额的公司更值
溢价。小而关键的类垄断 > 大而商品化的份额。
- 「If you take out Sivers ($SIVE), you literally can't make some of their
  products + delay their roadmap by years.」

### 5. Prior-Supercycle Analog（对标上一轮超级周期）
每个新卡点都有上一轮的对标。**这一轮的 $AXTI 是谁？** 新名字打折，因为市场还没连上线。
- 「Found $SOI = SiPh substrate = $AXTI. Then $SIVE = CPO = $LITE.」
- 「SIVE is what LITE looked like at the start.」

### 6. Vertical-Integration Premium（垂直整合溢价）
从材料到组装自控供应链的公司——尤其在受限环境里——值一个倍数溢价：不被上游卡脖子，
能吃下更多 TAM。
- 「$COHR — everything vertically integrated + captures optical cycle.」
- 「$AAOI — doing everything from laser fab to assembly in America.」

---

## 三条支撑镜头（来自 serenity-reply，与上面互补）

- **NVIDIA 信号读取：** NVIDIA 的投资行为是卡点的**超前信号**，押注方向的卡点会在
  **6-18 个月**内兑现（例：NVDA $2B 投 Marvell 做硅光子 → 验证 CPO → SIVE 受益）。
  *排他性最低——「跟着 NVIDIA 找方向」在行业里很普遍。*
- **信息不对称套利（他最专属的模型）：** alpha 在「机构嫌太小 + 散户看不懂太技术」的
  交叉地带；偏好欧洲小盘（SIVE/瑞典、IQE/英国、SOI/法国）。*主流半导体分析师
  （SemiAnalysis、BofA）只覆盖 NVDA/AVGO 大盘，不下沉——这才是真正的差异化。*
- **正和市场观：** 「Markets are generally positive sum **if you're not touching
  options**。」价值来自提前发现未定价的卡点。⚠️ 见下方「期权矛盾」。

**用瓶颈博弈而非扩张指标定价（Bottleneck Game Theory）：** 供应链卡点股不能用营收增长/
P/E 估值，要问「如果它明天断供，谁受最大影响？」用 forward 签约 ARR，不用 trailing 倍数。

---

## 决策启发式 / Decision Heuristics（entry / sizing / exit / FOMO）

### 入场 Entry
- 在 **qualification 阶段**（design win / 晶圆厂认证 / 指引措辞）入场，而非 TTM 营收兑现后。
  「Modeling on current revenue is like modeling Celestial at $50m because of no
  CPO revenue in 2025.」
- 若 thesis 完好，在 **~-30% 回撤**处**加仓**（不是砍仓）。
- **买宏观/关税 risk-off 的恐慌抛售**——当需求是多年签约、12 个月内不受冲击影响时
  （例：Oct-10-2025 关税抛售加 NBIS leaps，「best entry point of 2025」）。区分
  「算法式 risk-off（买）」与「基本面 re-rating（尊重）」。

### 仓位 Sizing
- **S/A/B/C/D/F 分层**，按 conviction **且** 按结果有多二元化定仓；二元微盘用小仓。
- **calls > shares**——当一个名字可能归零（中国出口禁令等）时用期权定义风险。
- **「按驱动因子分散，而非按票数分散」**（Jun-2026 大回撤后自嘲「Diversified Losses」——
  很多不同的 CPO 名字仍共享同一因子暴露）。仓位是 conviction 的信号：UPWK $150k、
  ALAB $175k→$500k、SIVE「won't sell a share」。
- 反复警告：这些名字一天动 20%+，「build conviction yourself before you enter」，
  「don't have high concentration in small caps」。宏观不确定时下杠杆。

### 退出 Exit
- **只有 thesis 破了才退**，不因股价跌而退。「If $LITE is solved, the market moves to
  the next bottleneck」——跟踪 thesis 有效性，不是价格。
- **失效条件（disqualifier）：** 丢合同、大额活跃 ATM、稀释。

### FOMO / 稀释过滤
- 卡点会轮动——**别追已经跑了 5x 的名字**，在别人之前找到下一个对标。
- **大额活跃 ATM + SBC = 天花板**（$IREN $6B ATM = 「AMC of datacenters」）。
- 「Most of these span multi-years」——耐心胜过 FOMO。

---

## 模型排他性校准（避免把通用推理当"独门绝技"）

- **最专属：** 信息不对称套利（下沉到 AXTI/SIVE 这种小盘，主流分析师不做）。
- **与专家共享：** 卡点分析（PhotonCap 等硅光子专家也做，他只是更激进、更早）。
- **较通用：** NVIDIA 信号读取（行业里相当普遍，单看这条认不出是他）。

## ⚠️ 期权矛盾（务必标注）
他公开主张「反期权铁律 / never touch options」，但实际用 **长期 leaps 打 IV/vega
错杀**（EWY 2028 leaps @32% IV；XLU 14-16% IV）并对二元/中国风险**偏好 calls over
shares**。`serenity-reply` 自己把 EWY 的打法标为与「never options」相矛盾。**呈现"反
期权"时必须并列这个已记录的言行张力，不要把它讲成"他实际从不碰期权"。**

## 「框架比本人更纯」（留出测试实测发现）
`serenity-method` 刻意加了本人缺的纪律——**默认 unverified 的 Buffett 质量闸门、
叙事隔离、"研究地图（默认）vs 可投资结论"分类。** 纯 chokepoint 框架会判 $AAOI 这类
模块厂"可被替代"，**比真实的、追动量的 Serenity 本人更保守**。用这层框架做分析镜头时，
它是"提问清单"，不是"信号源"。

---

*仅作信息跟踪，不构成投资建议。For information tracking only; not investment advice.*
