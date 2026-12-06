// Daily official routine checker. Finds newly published exam routine /
// admission notice links on official board & directorate sites and writes
// assets/routine-updates.json, which the Routine section reads live.
// It never rewrites a verified routine date from a headline alone: it only
// publishes the official notice link itself.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const SOURCES = [
  { name: 'ঢাকা শিক্ষা বোর্ড', url: 'https://www.dhakaeducationboard.gov.bd/' },
  { name: 'মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর (DSHE)', url: 'https://dshe.gov.bd/' },
  { name: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড', url: 'https://www.bmeb.gov.bd/' },
  { name: 'স্বাস্থ্য শিক্ষা অধিদপ্তর (মেডিকেল ভর্তি)', url: 'https://dgme.gov.bd/' },
];
const KEY = /(routine|রুটিন|time\s*table|সময়সূচি|সময়সূচি|ssc|hsc|দাখিল|আলিম|mbbs|bds|ভর্তি পরীক্ষা|admission test)/i;
const strip = s => s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

let old = { items: [] };
try { if (existsSync('assets/routine-updates.json')) old = JSON.parse(readFileSync('assets/routine-updates.json', 'utf8')); } catch {}
const seen = new Map((old.items || []).map(i => [i.url, i]));

for (const src of SOURCES) {
  try {
    const r = await fetch(src.url, { headers: { 'user-agent': 'Mozilla/5.0 routine-checker' }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) continue;
    const html = await r.text();
    for (const m of html.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
      const text = strip(m[2]);
      if (/অভিযোগ/.test(text)) continue;
      if (text.length < 8 || text.length > 220 || !KEY.test(text)) continue;
      let url; try { url = new URL(m[1], src.url).href; } catch { continue; }
      if (!/^https?:/.test(url)) continue;
      if (!seen.has(url)) seen.set(url, { title: text, url, source: src.name, foundAt: new Date().toISOString().slice(0, 10) });
    }
  } catch (e) { console.error(src.name, e.message); }
}
const items = [...seen.values()].sort((a, b) => (b.foundAt || '').localeCompare(a.foundAt || '')).slice(0, 40);
writeFileSync('assets/routine-updates.json', JSON.stringify({ checkedAt: new Date().toISOString(), items }, null, 1) + '\n');
console.log('routine items:', items.length);
