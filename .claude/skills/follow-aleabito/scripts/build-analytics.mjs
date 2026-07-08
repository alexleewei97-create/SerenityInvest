#!/usr/bin/env node
// yan-labs 镜像 tweets CSV → follow-aleabito events CSV。仅做 schema 转换 + ticker 抽取。
import { readFileSync, writeFileSync } from "fs";

export const EVENT_HEADERS = ["tweet_id","created_at","kind","text","tickers","source_url","conversation_id","referenced_tweet_id"];

function arg(name, fb){ const i = process.argv.indexOf(name); return i === -1 ? fb : (process.argv[i+1] ?? fb); }

export function parseCsv(text){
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
    if (r.length !== h.length) continue; // skip malformed/misaligned rows rather than silently corrupting columns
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
