#!/usr/bin/env node
// 从 GitHub 镜像(X 被封时的数据源)拉取 @aleabitoreddit 推文到 data/master,并重建分析。
import { existsSync, mkdirSync, copyFileSync, readFileSync } from "fs";
import { execFileSync } from "child_process";
import { join, dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { parseCsv } from "./build-analytics.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));                 // .../follow-aleabito/scripts
const PROJECT = resolve(HERE, "..", "..", "..", "..");                // D:\投资分析
const MASTER_DIR = join(PROJECT, "data", "master");
const ANALYTICS_DIR = process.env.FOLLOW_ALEABITO_REPORTS_DIR || join(PROJECT, "data", "analytics");
const SOURCES_DIR = join(PROJECT, "data", "sources");

export const SOURCES = {
  "yan-labs": { url:"https://github.com/yan-labs/serenity-aleabitoreddit.git", csv:"data/aleabitoreddit_tweets.csv", json:"data/aleabitoreddit_tweets.json", state:"data/sync_state.json" },
  "bryan":    { url:"https://github.com/BryanChanPokJyu/twitter-scraper-aleabitoreddit.git", json:"tweets.json" },
};

function arg(name, fb){ const i=process.argv.indexOf(name); return i===-1?fb:(process.argv[i+1]??fb); }
function hasFlag(n){ return process.argv.includes(n); }
function sh(cmd,args,cwd){ return execFileSync(cmd,args,{cwd,stdio:["ignore","pipe","pipe"]}).toString(); }

export function summarize(csvText){
  const rows = parseCsv(csvText);
  if (rows.length < 2) return { rows: 0, min: null, max: null };
  const di = rows[0].indexOf("createdAtISO");
  let min=null, max=null, n=0;
  for (const r of rows.slice(1)) {
    if (r.length !== rows[0].length) continue; // skip malformed rows
    const d = di >= 0 ? r[di] : "";
    if (!d) continue;
    n++;
    if (!min || d < min) min = d;
    if (!max || d > max) max = d;
  }
  return { rows: n, min, max };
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
  if (!src.csv) {
    console.log(JSON.stringify({ source: name, note: "backup JSON source (tweets.json copied to data/sources/); CSV events pipeline skipped — schema differs. Use --source yan-labs for the analytics pipeline." }, null, 2));
    return;
  }
  const csvPath=join(MASTER_DIR,"aleabitoreddit_tweets.csv");
  if (!existsSync(csvPath)) { console.error(`master CSV not found at ${csvPath}; cannot build analytics.`); process.exit(1); }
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
