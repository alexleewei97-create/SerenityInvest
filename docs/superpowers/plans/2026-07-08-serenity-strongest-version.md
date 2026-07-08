# Serenity「最强版本」Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 6 个重叠的 @aleabitoreddit skill 精炼成 4 个(follow-aleabito / serenity-method / serenity-radar / serenity-lens),数据经 GitHub 镜像刷新到 2026-07-07,目录专业化整理,退役内容全部移入 `_archive`。

**Architecture:** 数据层新增两个 Node 脚本 `pull-mirror.mjs`(从 yan-labs GitHub 镜像拉取,绕过被封的 X)+ `build-analytics.mjs`(镜像 20 列 schema → follow-aleabito 的 events CSV),再复用 `analyze-mentions.js --rebuild-only` 重建 cumulative/daily。radar 直接消费 events CSV。三个旧人格 skill 内容合并进新的 `serenity-lens`,旧件与垃圾目录移入 `_archive`。

**Tech Stack:** Node 18+ (ESM `.mjs`, 内置 `node:test`), git-bash(跑 node/git)+ PowerShell(移动目录),GitHub 数据源。

## Global Constraints

- **Node 18+**,脚本用 ESM `.mjs`,测试用内置 `node --test`(零依赖)。
- **平台:** Windows。node/git 用 **Bash 工具**(git-bash,`/d/投资分析`);批量移动目录用 **PowerShell**(`D:\投资分析`)。注意 git-bash 的 `/tmp` = `C:\Users\admin\AppData\Local\Temp`;Windows Python 需用完整 `C:\...` 路径。
- **项目初始非 git 仓库** → Task 1 执行 `git init`,之后每个 task 结束提交一次。
- **每条 commit message 末尾追加**(DRY,后续 commit 步骤不再重复):
  ```
  Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>
  ```
- **数据源:** `yan-labs/serenity-aleabitoreddit` 的 `data/aleabitoreddit_tweets.csv`;新鲜度目标 `createdAtISO` max = **2026-07-07**,行数 ≈ 6033。备份源 `BryanChanPokJyu/twitter-scraper-aleabitoreddit`。
- **events CSV 表头必须逐字为:** `tweet_id,created_at,kind,text,tickers,source_url,conversation_id,referenced_tweet_id`(radar.js 与 analyze-mentions.js 都依赖)。`tickers` 用 `|` 分隔。
- **ticker 正则(逐字):** `/^[A-Z][A-Z0-9.\-]{0,11}$/` 校验;cashtag 抽取正则 `/(^|[^A-Za-z0-9_])\$([A-Za-z][A-Za-z0-9.\-]{0,11})(?![A-Za-z0-9_])/g`。
- **Serenity 类输出规则:** 绝不给买卖信号;缺证据默认 `unverified`;每份中文交付物结尾:`仅作信息跟踪，不构成投资建议。`
- **绝不强删:** 所有退役内容一律**移动**到 `_archive\`(可逆)。
- **路径引用修正:** 各 SKILL.md 里 `skills/<x>/scripts/...` 的仓库根路径引用统一改为 `.claude/skills/<x>/scripts/...`。

**依赖关系(供 subagent 派发排序):** T1 → {T2, T3, T6} → T4 → {T5, T7};T8 → T9;T10 最后。T2/T3/T6 可并行;T4 后 T5/T7 可并行;T8(内容合并)可与数据管线并行,但必须在 T9(归档旧件)之前完成。

---

## File Structure

**新建:**
- `.claude/skills/follow-aleabito/scripts/pull-mirror.mjs` — 从 GitHub 镜像拉取 → `data/master/`
- `.claude/skills/follow-aleabito/scripts/build-analytics.mjs` — master CSV → events CSV(+ 触发 rebuild)
- `.claude/skills/follow-aleabito/scripts/build-analytics.test.mjs` — 转换逻辑单测
- `.claude/skills/follow-aleabito/scripts/pull-mirror.test.mjs` — 新鲜度汇总单测
- `.claude/skills/serenity-lens/SKILL.md` + `references/{thesis-library,mental-models,evidence-and-safety,external-views,expression-dna}.md`
- `docs/UPDATE-RUNBOOK.md`
- `data/{master,analytics,sources}/`、`reports/`、`_archive/{retired-skills,junk-agent-dirs}/`

**修改:**
- `.claude/skills/follow-aleabito/SKILL.md`(改数据获取默认路径)
- `.claude/skills/serenity-method/SKILL.md`(路径引用 + feed 说明)
- `.claude/skills/serenity-radar/SKILL.md`(数据路径 + 引用)、`references/{patterns,signals}.md`(刷新示例数字)

**移动到 `_archive/`:** `serenity-aleabitoreddit`、`serenity-reply`、`serenity-skill`(→`retired-skills/`);根目录 ~48 垃圾 agent 目录(→`junk-agent-dirs/`);`aleabito-serenity-skills-main/`。

---

## Task 1: 项目基线(git + 目录骨架)

**Files:**
- Create: `D:\投资分析\.gitignore`, 目录骨架

**Interfaces:**
- Produces: 一个已初始化的 git 仓库(含当前 6 skill 的安全基线提交)、`data/`、`reports/`、`_archive/` 目录。

- [ ] **Step 1: 建目录骨架**

Bash:
```bash
cd "/d/投资分析" && mkdir -p data/master data/analytics data/sources reports docs/superpowers/{specs,plans} _archive/retired-skills _archive/junk-agent-dirs && ls -d data reports _archive
```
Expected: 三个目录名打印出来。

- [ ] **Step 2: 写 .gitignore**

Create `D:\投资分析\.gitignore`:
```
node_modules/
data/sources/*/          # 镜像克隆(可重新拉),不入库
*.log
.DS_Store
Thumbs.db
```

- [ ] **Step 3: git init + 安全基线提交(当前状态)**

Bash:
```bash
cd "/d/投资分析" && git init -q && git add -A && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "chore: baseline before strongest-version refactor" && git log --oneline -1
```
Expected: 打印一条提交。若 `git add -A` 因 `data/sources` 空目录无内容,忽略。

> 说明:此提交把当前 6 个 skill + 垃圾目录一并入库 = 回滚保底。后续每 task 一提交。

---

## Task 2: build-analytics.mjs(镜像 → events CSV,TDD)

**Files:**
- Create: `.claude/skills/follow-aleabito/scripts/build-analytics.mjs`
- Test: `.claude/skills/follow-aleabito/scripts/build-analytics.test.mjs`

**Interfaces:**
- Produces: `export { convert, extractTickers }`；CLI `node build-analytics.mjs --master <in.csv> --out <events.csv>`。
  - `extractTickers(text: string): string[]` — 排序、去重、大写、校验后的 ticker 数组。
  - `convert(masterCsvText: string): Array<{tweet_id,created_at,kind,text,tickers,source_url,conversation_id,referenced_tweet_id}>` — `tickers` 为 `|` 连接的字符串;过滤 `isRetweet==true`;有 `quoted_id` → `kind="quote"` 且 `referenced_tweet_id=quoted_id`,否则 `kind="post"`。

- [ ] **Step 1: 写失败测试**

Create `.claude/skills/follow-aleabito/scripts/build-analytics.test.mjs`:
```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { convert, extractTickers } from "./build-analytics.mjs";

const FIXTURE = `id,url,createdAtISO,createdAtLocal,lang,isRetweet,retweetedBy,likes,retweets,replies,quotes,views,bookmarks,media_count,media_urls,link_urls,quoted_id,quoted_author,quoted_text,text
1,https://x.com/aleabitoreddit/status/1,2026-07-07T10:00:00+00:00,,en,false,,10,1,0,0,100,0,0,,,,,,I like $axti and $AXTI and $SIVE
2,https://x.com/aleabitoreddit/status/2,2026-07-06T10:00:00+00:00,,en,true,acct,0,0,0,0,0,0,0,,,,,,RT should be dropped
3,https://x.com/aleabitoreddit/status/3,2026-07-05T10:00:00+00:00,,en,false,,5,0,0,0,50,0,0,,,999,bob,orig,quoting $NBIS, nice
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
});
```

- [ ] **Step 2: 跑测试,确认失败**

Bash:
```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test build-analytics.test.mjs 2>&1 | tail -15
```
Expected: FAIL —— `Cannot find module './build-analytics.mjs'` 或导入错误。

- [ ] **Step 3: 写实现**

Create `.claude/skills/follow-aleabito/scripts/build-analytics.mjs`:
```js
#!/usr/bin/env node
// yan-labs 镜像 tweets CSV → follow-aleabito events CSV。仅做 schema 转换 + ticker 抽取。
import { readFileSync, writeFileSync } from "fs";

export const EVENT_HEADERS = ["tweet_id","created_at","kind","text","tickers","source_url","conversation_id","referenced_tweet_id"];

function arg(name, fb){ const i = process.argv.indexOf(name); return i === -1 ? fb : (process.argv[i+1] ?? fb); }

function parseCsv(text){
  const rows=[]; let row=[], f="", q=false;
  for(let i=0;i<text.length;i++){ const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){ f+='"'; i++; } else q=false; } else f+=c; }
    else { if(c==='"')q=true; else if(c===','){ row.push(f); f=""; } else if(c==='\n'){ row.push(f); rows.push(row); row=[]; f=""; } else if(c==='\r'){} else f+=c; }
  }
  if(f.length||row.length){ row.push(f); rows.push(row); }
  return rows;
}
function csvEscape(v){ v=String(v??""); return /[",\n\r]/.test(v) ? `"${v.replace(/"/g,'""')}"` : v; }

const VALID=/^[A-Z][A-Z0-9.\-]{0,11}$/;
export function extractTickers(text){
  const set=new Set();
  const re=/(^|[^A-Za-z0-9_])\$([A-Za-z][A-Za-z0-9.\-]{0,11})(?![A-Za-z0-9_])/g;
  for(const m of String(text||"").matchAll(re)){
    const t=m[2].replace(/[.,;:!?]+$/g,"").toUpperCase();
    if(VALID.test(t)) set.add(t);
  }
  return [...set].sort();
}

export function convert(masterCsvText){
  const rows=parseCsv(masterCsvText);
  if(!rows.length) return [];
  const h=rows[0]; const idx=Object.fromEntries(h.map((x,i)=>[x,i]));
  for(const need of ["id","createdAtISO","text","url"]){
    if(!(need in idx)) throw new Error(`master CSV missing required column: ${need}`);
  }
  const out=[];
  for(const r of rows.slice(1)){
    if(!r.length || r.every(c=>c==="")) continue;
    if(String(r[idx.isRetweet]??"").toLowerCase()==="true") continue;
    const id=r[idx.id], created=r[idx.createdAtISO];
    if(!id||!created) continue;
    const quotedId = ("quoted_id" in idx) ? (r[idx.quoted_id]||"") : "";
    const text=r[idx.text]||"";
    out.push({
      tweet_id:id, created_at:created, kind: quotedId ? "quote" : "post",
      text, tickers: extractTickers(text).join("|"),
      source_url: r[idx.url]||"", conversation_id:"", referenced_tweet_id: quotedId,
    });
  }
  return out;
}

function main(){
  const master=arg("--master","data/master/aleabitoreddit_tweets.csv");
  const out=arg("--out","data/analytics/aleabito-mentions-events.csv");
  const ev=convert(readFileSync(master,"utf8"));
  const body=`${EVENT_HEADERS.join(",")}\n${ev.map(e=>EVENT_HEADERS.map(h=>csvEscape(e[h])).join(",")).join("\n")}\n`;
  writeFileSync(out, body);
  const dates=ev.map(e=>e.created_at).filter(Boolean).sort();
  console.log(JSON.stringify({ events: ev.length, min: dates[0]||null, max: dates.at(-1)||null, withTickers: ev.filter(e=>e.tickers).length, out }, null, 2));
}
if (process.argv[1] && process.argv[1].replace(/\\/g,"/").endsWith("build-analytics.mjs")) main();
```

- [ ] **Step 4: 跑测试,确认通过**

Bash:
```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test build-analytics.test.mjs 2>&1 | tail -8
```
Expected: `# pass 2` / `# fail 0`。

- [ ] **Step 5: 提交**

Bash:
```bash
cd "/d/投资分析" && git add .claude/skills/follow-aleabito/scripts/build-analytics.mjs .claude/skills/follow-aleabito/scripts/build-analytics.test.mjs && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "feat(data): build-analytics converts mirror CSV to events CSV" && echo done
```

---

## Task 3: pull-mirror.mjs(GitHub 镜像拉取,TDD)

**Files:**
- Create: `.claude/skills/follow-aleabito/scripts/pull-mirror.mjs`
- Test: `.claude/skills/follow-aleabito/scripts/pull-mirror.test.mjs`

**Interfaces:**
- Produces: `export { summarize, SOURCES }`;CLI `node pull-mirror.mjs [--source yan-labs|bryan] [--no-build]`。
  - `summarize(csvText: string): {rows:number, min:string|null, max:string|null}` —— 用 `createdAtISO` 列(索引固定为第 3 列,前 3 列 id/url/createdAtISO 不含逗号,可安全按逗号切)。
  - `SOURCES: Record<string,{url,csv?,json?,state?}>`。
  - 行为:clone/pull 到 `data/sources/<name>` → 复制数据到 `data/master/` → 打印新鲜度 → 除非 `--no-build`,顺序调用 `build-analytics.mjs` 与 `analyze-mentions.js --rebuild-only`。

- [ ] **Step 1: 写失败测试**

Create `.claude/skills/follow-aleabito/scripts/pull-mirror.test.mjs`:
```js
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
```

- [ ] **Step 2: 跑测试,确认失败**

Bash:
```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test pull-mirror.test.mjs 2>&1 | tail -12
```
Expected: FAIL —— 找不到模块 `./pull-mirror.mjs`。

- [ ] **Step 3: 写实现**

Create `.claude/skills/follow-aleabito/scripts/pull-mirror.mjs`:
```js
#!/usr/bin/env node
// 从 GitHub 镜像(X 被封时的数据源)拉取 @aleabitoreddit 推文到 data/master,并重建分析。
import { existsSync, mkdirSync, copyFileSync, readFileSync } from "fs";
import { execFileSync } from "child_process";
import { join, dirname, resolve } from "path";
import { fileURLToPath } from "url";

const HERE = dirname(fileURLToPath(import.meta.url));                 // .../follow-aleabito/scripts
const PROJECT = resolve(HERE, "..", "..", "..", "..");                // D:\投资分析
const MASTER_DIR = join(PROJECT, "data", "master");
const ANALYTICS_DIR = join(PROJECT, "data", "analytics");
const SOURCES_DIR = join(PROJECT, "data", "sources");

export const SOURCES = {
  "yan-labs": { url:"https://github.com/yan-labs/serenity-aleabitoreddit.git", csv:"data/aleabitoreddit_tweets.csv", json:"data/aleabitoreddit_tweets.json", state:"data/sync_state.json" },
  "bryan":    { url:"https://github.com/BryanChanPokJyu/twitter-scraper-aleabitoreddit.git", json:"tweets.json" },
};

function arg(name, fb){ const i=process.argv.indexOf(name); return i===-1?fb:(process.argv[i+1]??fb); }
function hasFlag(n){ return process.argv.includes(n); }
function sh(cmd,args,cwd){ return execFileSync(cmd,args,{cwd,stdio:["ignore","pipe","pipe"]}).toString(); }

export function summarize(csvText){
  const lines=csvText.split(/\r?\n/).filter(Boolean);
  if(lines.length<2) return {rows:0,min:null,max:null};
  const di=lines[0].split(",").indexOf("createdAtISO");
  let min=null,max=null,n=0;
  for(const l of lines.slice(1)){ const d=l.split(",")[di]; if(!d) continue; n++; if(!min||d<min)min=d; if(!max||d>max)max=d; }
  return {rows:n,min,max};
}

function main(){
  const name=arg("--source","yan-labs");
  const src=SOURCES[name]; if(!src) throw new Error(`unknown source: ${name}`);
  mkdirSync(SOURCES_DIR,{recursive:true}); mkdirSync(MASTER_DIR,{recursive:true}); mkdirSync(ANALYTICS_DIR,{recursive:true});
  const repoDir=join(SOURCES_DIR,name);
  if(existsSync(join(repoDir,".git"))){ console.error(`pulling ${name}...`); sh("git",["-C",repoDir,"pull","--ff-only","-q"]); }
  else { console.error(`cloning ${name}...`); sh("git",["clone","--depth","1","-q",src.url,repoDir]); }
  // 复制数据到 master
  if(src.csv) copyFileSync(join(repoDir,src.csv), join(MASTER_DIR,"aleabitoreddit_tweets.csv"));
  if(src.json) copyFileSync(join(repoDir,src.json), join(MASTER_DIR,"aleabitoreddit_tweets.json"));
  if(src.state) copyFileSync(join(repoDir,src.state), join(MASTER_DIR,"sync_state.json"));
  const csvPath=join(MASTER_DIR,"aleabitoreddit_tweets.csv");
  const s=summarize(readFileSync(csvPath,"utf8"));
  const state=src.state && existsSync(join(MASTER_DIR,"sync_state.json")) ? JSON.parse(readFileSync(join(MASTER_DIR,"sync_state.json"),"utf8")) : {};
  console.log(JSON.stringify({source:name, ...s, mirror_last_update: state.last_update_time||null},null,2));
  if(hasFlag("--no-build")) return;
  // 转换 + 重建
  const events=join(ANALYTICS_DIR,"aleabito-mentions-events.csv");
  console.error("building events CSV..."); sh("node",[join(HERE,"build-analytics.mjs"),"--master",csvPath,"--out",events],PROJECT);
  console.error("rebuilding analytics..."); 
  try { sh("node",[join(HERE,"analyze-mentions.js"),"--rebuild-only","--events",events,"--output-dir",ANALYTICS_DIR],PROJECT); }
  catch(e){ console.error("rebuild-only failed (radar only needs events CSV; cumulative/daily skipped):", e.message); }
}
if (process.argv[1] && process.argv[1].replace(/\\/g,"/").endsWith("pull-mirror.mjs")) main();
```

- [ ] **Step 4: 跑测试,确认通过**

Bash:
```bash
cd "/d/投资分析/.claude/skills/follow-aleabito/scripts" && node --test pull-mirror.test.mjs 2>&1 | tail -8
```
Expected: `# pass 2` / `# fail 0`。

- [ ] **Step 5: 提交**

Bash:
```bash
cd "/d/投资分析" && git add .claude/skills/follow-aleabito/scripts/pull-mirror.mjs .claude/skills/follow-aleabito/scripts/pull-mirror.test.mjs && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "feat(data): pull-mirror fetches yan-labs GitHub archive" && echo done
```

---

## Task 4: 跑通真实数据(刷新到 2026-07-07)

**Files:** 生成 `data/master/*`、`data/analytics/aleabito-mentions-events.csv`(+ cumulative/daily 若 rebuild 成功)。

**Interfaces:**
- Consumes: Task 2 `build-analytics.mjs`、Task 3 `pull-mirror.mjs`。
- Produces: 刷新后的本地数据集(radar/lens/method 的输入)。

- [ ] **Step 1: 一键刷新(真实拉取)**

Bash:
```bash
cd "/d/投资分析" && node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs --source yan-labs
```
Expected: JSON 打印 `rows≈6033`,`max` 以 `2026-07-07` 开头,`mirror_last_update` 为 2026-07-08 附近。若 GitHub 拉取超时,重试一次;仍失败则 `--source bryan` 作备份(注意 bryan schema 不同,见 R2,备份路径下 build-analytics 会因缺列报错——此时仅记录,主源恢复后再跑)。

- [ ] **Step 2: 校验 events CSV schema + 覆盖**

Bash:
```bash
cd "/d/投资分析" && head -1 data/analytics/aleabito-mentions-events.csv && python -c "import csv;r=list(csv.reader(open('data/analytics/aleabito-mentions-events.csv',encoding='utf-8')));print('rows',len(r)-1);ds=[x[1][:10] for x in r[1:] if len(x)>1];print('min',min(ds),'max',max(ds));print('withTickers',sum(1 for x in r[1:] if len(x)>4 and x[4]))"
```
Expected: 表头 = `tweet_id,created_at,kind,text,tickers,source_url,conversation_id,referenced_tweet_id`;`max` = `2026-07-07`;`withTickers` 有相当占比(数百+)。

- [ ] **Step 3: 冒烟测 radar(确认能消费)**

Bash:
```bash
cd "/d/投资分析" && FOLLOW_ALEABITO_REPORTS_DIR="/d/投资分析/data/analytics" node .claude/skills/serenity-radar/scripts/radar.js --window 14 --top 12
```
Expected: 打印四段信号,`asof 2026-07-07`,🔥Heating 含近月真实 ticker。**记下 heating/new/conviction/theme 的实际结果**(Task 7 要用)。

- [ ] **Step 4: 提交数据快照**

Bash:
```bash
cd "/d/投资分析" && git add data/master data/analytics && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "data: refresh @aleabitoreddit archive to 2026-07-07 via yan-labs mirror" && echo done
```

---

## Task 5: follow-aleabito SKILL.md 更新

**Files:** Modify `.claude/skills/follow-aleabito/SKILL.md`

- [ ] **Step 1: 加"无 X / 镜像刷新"章节**

在 SKILL.md 的数据获取说明处,把默认路径改述为:本机 X 被封或无 token 时,**首选** `node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs`(GitHub 镜像,零凭据);X API(`fetch-updates.js`/`analyze-mentions.js`)保留为"有 token 且能连 X 时"的可选路径。明确标注 iMessage/Chrome 回退为 **macOS-only**,本机 no-op。修正所有 `skills/...` 路径引用为 `.claude/skills/...`。

- [ ] **Step 2: 校验 frontmatter 未破坏**

Bash:
```bash
cd "/d/投资分析" && head -1 .claude/skills/follow-aleabito/SKILL.md && grep -c "pull-mirror" .claude/skills/follow-aleabito/SKILL.md
```
Expected: 第一行 `---`;`pull-mirror` 命中 ≥1。

- [ ] **Step 3: 提交**

Bash:
```bash
cd "/d/投资分析" && git add .claude/skills/follow-aleabito/SKILL.md && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "docs(follow-aleabito): document GitHub-mirror no-X update path" && echo done
```

---

## Task 6: serenity-method 微调

**Files:** Modify `.claude/skills/serenity-method/SKILL.md`

- [ ] **Step 1: 修路径 + feed 说明**

把 `skills/serenity-radar/...`、`follow-aleabito/scripts/...` 等引用改为 `.claude/skills/...`;"Optional: tie into the live feed" 段落把 X fetch 改述为 `pull-mirror.mjs` 镜像刷新。分析逻辑(5 步/Buffett 门/研究地图 vs 可投资结论)**一字不改**。

- [ ] **Step 2: 校验**

Bash:
```bash
cd "/d/投资分析" && head -1 .claude/skills/serenity-method/SKILL.md && grep -c "pull-mirror\|.claude/skills" .claude/skills/serenity-method/SKILL.md
```
Expected: 第一行 `---`;命中 ≥1。

- [ ] **Step 3: 提交**

Bash:
```bash
cd "/d/投资分析" && git add .claude/skills/serenity-method/SKILL.md && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "docs(serenity-method): fix script paths + mirror feed note" && echo done
```

---

## Task 7: serenity-radar 改造 + 刷新数字

**Files:** Modify `.claude/skills/serenity-radar/SKILL.md`、`references/patterns.md`、`references/signals.md`

**Interfaces:**
- Consumes: Task 4 Step 3 记录的真实 radar 输出。

- [ ] **Step 1: SKILL.md 数据路径 + 引用**

把默认数据路径说明改为 `FOLLOW_ALEABITO_REPORTS_DIR=D:\投资分析\data\analytics`,命令示例改 `.claude/skills/serenity-radar/scripts/radar.js`。保留全部免责段落。

- [ ] **Step 2: 刷新示例数字**

用 Task 4 Step 3 的真实 asof=2026-07-07 输出,更新 `patterns.md`/`signals.md` 里过时的示例(主题轮动的季度快照、"升温/新进"举例 ticker、conviction 例子)。**只改举例数字与日期**;定性模式(三杠杆、卡点逻辑、幸存者偏差警告)不动。每处更新标注 `(as of 2026-07-07)`。

- [ ] **Step 3: 重跑确认一致**

Bash:
```bash
cd "/d/投资分析" && FOLLOW_ALEABITO_REPORTS_DIR="/d/投资分析/data/analytics" node .claude/skills/serenity-radar/scripts/radar.js --window 14 --top 12 --json | python -c "import json,sys;d=json.load(sys.stdin);print('asof',d['asof']);print('heating',[x['ticker'] for x in d['heating'][:6]])"
```
Expected: `asof 2026-07-07`;heating ticker 与文档里新写的示例一致。

- [ ] **Step 4: 提交**

Bash:
```bash
cd "/d/投资分析" && git add .claude/skills/serenity-radar && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "docs(serenity-radar): retarget data path + refresh examples to 2026-07-07" && echo done
```

---

## Task 8: 创建 serenity-lens(合并三个人格 skill)

**Files:**
- Create: `.claude/skills/serenity-lens/SKILL.md` + `references/{thesis-library,mental-models,evidence-and-safety,external-views,expression-dna}.md`
- Read-from(合并来源,尚在 .claude/skills,T9 才归档): `serenity-aleabitoreddit/`、`serenity-reply/`、`serenity-skill/`

**Interfaces:**
- Produces: 一个 frontmatter 合法、触发词去重、双模式(分析镜头 / 人格扮演)的 `serenity-lens` skill。

- [ ] **Step 1: 写 SKILL.md(合法 frontmatter + 双模式)**

Create `.claude/skills/serenity-lens/SKILL.md`:frontmatter `name: serenity-lens`,`description` 覆盖统一触发词(去重合并三家:"用 Serenity 视角 / aleabitoreddit 会怎么看 / Serenity 模式 / what would Serenity think about $X / 这是不是真卡点 / $AXTI 的类比 / 切换到 Serenity")。正文两模式:A 分析镜头(引导到 serenity-method 闸门)、B 人格扮演(reply 的 4 级证据标注 + 全仓/杠杆/期权自动风险提示)。顶部加"数据口径"说明(§Step 6 的对账值)。结尾免责。

- [ ] **Step 2: thesis-library.md ← yan-labs(最新最全)**

从 `serenity-aleabitoreddit/references/{theses,track-record,methodology}.md` + `analysis/*.md` 提炼逐票论点库、按 Task 4 的刷新档案标注 top ticker。保留 conviction tier / dated evolution / reversal flags。

- [ ] **Step 3: mental-models.md ← reply + skill 去重**

合并 `serenity-reply/references/research/03-expression-dna.md` 的模型 + `serenity-skill/SKILL.md` 的 6 心智模型 + 决策启发式(entry/sizing/exit/FOMO),去重成一份。

- [ ] **Step 4: evidence-and-safety.md ← reply**

搬 `serenity-reply` 的 4 级证据分级 + ethics_tier + 高风险退出规则。

- [ ] **Step 5: external-views.md ← reply**

搬 `serenity-reply/references/research/04-external-views.md` 的批评者/外部视角(诚实反面 + 记录在案的反转:IQE、IREN/NBIS 回撤)。

- [ ] **Step 6: expression-dna.md + 冲突对账**

`expression-dna.md`:签名短语/结构/语言规则(默认跟随用户语言)。在 SKILL.md 顶部"数据口径"写入对账:推文量以 6033(→2026-07-07)为准,其余标不同快照;战绩 % 全标"自报未证实",仅引 yan-labs 校准注(~61% 30 日方向准确率);InP 份额 40% vs 60-70% 并列标注。

- [ ] **Step 7: 校验齐全 + frontmatter 合法**

Bash:
```bash
cd "/d/投资分析" && for f in SKILL.md references/thesis-library.md references/mental-models.md references/evidence-and-safety.md references/external-views.md references/expression-dna.md; do test -f ".claude/skills/serenity-lens/$f" && echo "OK $f" || echo "MISSING $f"; done && head -1 .claude/skills/serenity-lens/SKILL.md
```
Expected: 6 个 `OK`;第一行 `---`。

- [ ] **Step 8: 提交**

Bash:
```bash
cd "/d/投资分析" && git add .claude/skills/serenity-lens && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "feat(serenity-lens): merge 3 persona skills into one lens" && echo done
```

---

## Task 9: 目录清理(移入 _archive,绝不强删)

**Files:** 移动(非删除)旧件与垃圾目录。

- [ ] **Step 1: 退役旧 3 人格 skill**

PowerShell:
```powershell
$sk='D:\投资分析\.claude\skills'; $arc='D:\投资分析\_archive\retired-skills'
foreach($n in 'serenity-aleabitoreddit','serenity-reply','serenity-skill'){
  if(Test-Path "$sk\$n"){ Move-Item -LiteralPath "$sk\$n" -Destination "$arc\$n"; Write-Output "archived $n" }
}
Get-ChildItem -LiteralPath $sk -Directory | Select-Object -ExpandProperty Name
```
Expected: 打印 3 条 archived;`.claude/skills` 剩 `follow-aleabito serenity-method serenity-radar serenity-lens`。

- [ ] **Step 2: 移走垃圾 agent 目录 + 源 repo**

PowerShell(显式命名,逐个移动;遇权限拦截则停下报用户):
```powershell
$base='D:\投资分析'; $junk='D:\投资分析\_archive\junk-agent-dirs'
$names=@('.adal','.agents','.aider-desk','.augment','.autohand','.bob','.codeartsdoer','.codebuddy','.codemaker','.codestudio','.commandcode','.continue','.cortex','.crush','.devin','.factory','.forge','.goose','.hermes','.iflow','.inferencesh','.jazz','.junie','.kilocode','.kiro','.kode','.lingma','.mcpjam','.moxby','.mux','.neovate','.ona','.openhands','.pi','.pochi','.qoder','.qwen','.reasonix','.roo','.rovodev','.tabnine','.terramind','.tinycloud','.trae','.vibe','.windsurf','.zencoder','agent','skills')
foreach($n in $names){ $p=Join-Path $base $n; if(Test-Path -LiteralPath $p){ Move-Item -LiteralPath $p -Destination (Join-Path $junk $n); Write-Output "moved $n" } }
if(Test-Path "$base\aleabito-serenity-skills-main"){ Move-Item -LiteralPath "$base\aleabito-serenity-skills-main" -Destination "$base\_archive\aleabito-serenity-skills-main"; Write-Output "moved source repo" }
```
> ⚠️ 若 Move-Item 被自动安全策略拦截,**停止**并把待移动清单交用户授权,不要强删。

- [ ] **Step 3: 校验根目录干净**

Bash:
```bash
cd "/d/投资分析" && ls -d */ .*/ 2>/dev/null | grep -vE '^(\./|\.\./|\.git/|\.claude/|data/|reports/|docs/|_archive/)$' || echo "ROOT CLEAN"
```
Expected: `ROOT CLEAN`(或仅剩预期目录)。

- [ ] **Step 4: 提交**

Bash:
```bash
cd "/d/投资分析" && git add -A && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "chore: archive retired skills + junk agent dirs + source repo" && echo done
```

---

## Task 10: UPDATE-RUNBOOK.md + 最终验收

**Files:** Create `docs/UPDATE-RUNBOOK.md`

- [ ] **Step 1: 写 runbook**

Create `docs/UPDATE-RUNBOOK.md`:①一条命令刷新 `node .claude/skills/follow-aleabito/scripts/pull-mirror.mjs`(自动 clone/pull→转换→重建);②切备份源 `--source bryan`;③各源新鲜度自检命令;④未来拿到 X 访问(VPN + twitterapi.io key 或 X 账号)后如何改用自建抓取(存档步骤,引用 `_archive` 里 0xagata 的 `scrape.py` / bryan 的 `scrape.js`)。结尾免责。

- [ ] **Step 2: 跑完整验收(spec §12)**

Bash:
```bash
cd "/d/投资分析"
echo "=== skills (expect 4) ==="; ls -1 .claude/skills
echo "=== each frontmatter ==="; for d in .claude/skills/*/; do head -1 "$d/SKILL.md"; done
echo "=== data freshness ==="; python -c "import csv;r=list(csv.reader(open('data/analytics/aleabito-mentions-events.csv',encoding='utf-8')));ds=[x[1][:10] for x in r[1:] if len(x)>1];print('events',len(r)-1,'max',max(ds))"
echo "=== radar ==="; FOLLOW_ALEABITO_REPORTS_DIR="/d/投资分析/data/analytics" node .claude/skills/serenity-radar/scripts/radar.js --window 14 --top 5 | head -6
echo "=== archive present ==="; ls -1 _archive _archive/retired-skills
```
Expected: 4 skills;全部 `---` frontmatter;events max=2026-07-07;radar asof=2026-07-07;3 retired skills 在 `_archive`。

- [ ] **Step 3: 提交 + 更新记忆**

Bash:
```bash
cd "/d/投资分析" && git add -A && git -c user.name="serenity-build" -c user.email="build@local" commit -q -m "docs: add UPDATE-RUNBOOK + final acceptance" && git log --oneline | head -12
```
更新 `serenity-skills-project.md` 记忆:6→4 已完成、数据刷新到 2026-07-07、更新命令、_archive 位置。

---

## Self-Review

- **Spec coverage:** §4 架构→T5/6/7/8;§6 数据契约→T2;§数据流→T3/T4;§7 组件→T2/3/5/6/7/8;§8 清理→T9;§9 runbook→T10;§12 验收→T4/T10;§13 回滚→T1(git baseline)+T9(move-not-delete)。全覆盖。
- **Placeholder scan:** 两个脚本 + 测试均为完整代码;内容任务给出"来源文件 + 章节 + 对账值"的可执行指令(合并类任务的最终散文由执行者依来源产出,非占位)。
- **Type consistency:** `EVENT_HEADERS`、`convert`/`extractTickers`/`summarize`/`SOURCES` 签名跨 Task 一致;radar 输入契约(`created_at`/`text`/`tickers|`)与 T2 输出一致。

## Execution Handoff

见下方对话:推荐 **Subagent-Driven**(每 task 派新 subagent + 任务间复核)。
