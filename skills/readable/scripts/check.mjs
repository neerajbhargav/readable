#!/usr/bin/env node
// readable checker: flags AI-writing tells and layout problems in a reply or draft.
// Findings are prompts to look, not orders. Review each in context; a clean score
// only proves the surface is clean. Zero dependencies.
//
// Usage:
//   node check.mjs reply.md            check a file
//   pbpaste | node check.mjs           check stdin
//   node check.mjs --edit draft.md     editing someone else's text: their dashes and
//                                      word choices are voice, so those drop to info
//   node check.mjs --json reply.md     machine-readable output
//
// Exit codes: 0 clean or advisory only, 1 at least one "fix" finding, 2 bad input.
// Ignored: YAML frontmatter, code blocks, inline code, blockquotes, and text inside
// double quotes (quoted material is someone else's words).

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('usage: node check.mjs [--edit] [--json] [file ...]   (reads stdin when no file is given)');
  process.exit(0);
}
const known = new Set(['--json', '--edit']);
const unknown = args.filter((a) => a.startsWith('--') && !known.has(a));
if (unknown.length) { console.error(`unknown option: ${unknown.join(' ')}`); process.exit(2); }
const asJson = args.includes('--json');
const editMode = args.includes('--edit');
const files = args.filter((a) => !a.startsWith('--'));
if (files.length > 1) {
  // one run per file, so line numbers stay right
  const { spawnSync } = await import('node:child_process');
  const flags = args.filter((a) => a.startsWith('--'));
  let code = 0;
  for (const f of files) {
    if (!asJson) console.log(`\n== ${f}`);
    const r = spawnSync(process.execPath, [process.argv[1], ...flags, f], { stdio: 'inherit' });
    code = Math.max(code, r.status ?? 2);
  }
  process.exit(code);
}
let input;
try {
  input = files.length ? files.map((f) => readFileSync(f, 'utf8')).join('\n\n') : readFileSync(0, 'utf8');
} catch (e) { console.error(`cannot read input: ${e.message}`); process.exit(2); }

// ---------- prepare text ----------
let text = input.replace(/[\u2018\u2019]/g, "'");
text = text.replace(/^---\n[\s\S]*?\n---\n/, (m) => '\n'.repeat(m.split('\n').length - 1)); // frontmatter
const rawLines = text.split('\n');
let inFence = false;
let fenceOpenedAt = -1;
const lines = rawLines.map((l, i) => {
  if (/^\s*(```|~~~)/.test(l)) { inFence = !inFence; if (inFence) fenceOpenedAt = i; return ''; }
  if (inFence) return '';
  if (/^\s*>/.test(l)) return '';
  return l
    .replace(/`[^`]*`/g, 'codeval')
    .replace(/"[^"\n]{1,240}"|\u201C[^\u201D\n]{1,240}\u201D/g, 'quoteval');
});
const isTableLine = (l) => /^\s*\|.*\|\s*$/.test(l);
const prose = lines.map((l) => (isTableLine(l) ? '' : l)).join('\n');
const plain = prose.replace(/\*\*|__|[*_#>]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const words = plain.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
const wordCount = words.length;

const findings = [];
const add = (level, rule, msg, lineNo, snippet) => findings.push({ level, rule, msg, line: lineNo, snippet: snippet?.trim().slice(0, 90) });
const soften = (level) => (editMode ? 'info' : level);

function scan(re, level, rule, msg, { tables = false } = {}) {
  lines.forEach((l, i) => {
    if (!tables && isTableLine(l)) return;
    const r = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    let m;
    while ((m = r.exec(l))) add(level, rule, msg, i + 1, l.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30));
  });
}

if (inFence) add('info', 'unclosed-fence', 'Unclosed code fence; everything after it was skipped.', fenceOpenedAt + 1);
if (!wordCount) {
  if (asJson) console.log(JSON.stringify({ summary: { words: 0 }, findings }, null, 2));
  else console.log('readable check: no prose found');
  process.exit(2);
}

// paragraphs with their starting line numbers
const paras = [];
{
  let cur = [], start = 0;
  lines.forEach((l, i) => {
    if (l.trim()) { if (!cur.length) start = i; cur.push(l); }
    else if (cur.length) { paras.push({ text: cur.join('\n'), line: start + 1 }); cur = []; }
  });
  if (cur.length) paras.push({ text: cur.join('\n'), line: start + 1 });
}

// ---------- em dashes: clusters, not single hits ----------
let dashTotal = 0;
let clustered = false;
paras.forEach((p) => {
  const n = (p.text.match(/\u2014|\s\u2013\s|\s--\s/g) || []).length;
  dashTotal += n;
  if (n >= 2) {
    clustered = true;
    add(soften('fix'), 'em-dash-cluster', `${n} dashes in one paragraph. Restructure with a comma, parentheses or a new sentence; don't swap in a colon or semicolon.`, p.line, p.text.split('\n').find((l) => /\u2014|\u2013|--/.test(l)));
  }
});
if (dashTotal >= 1 && !clustered) add(soften('warn'), 'em-dash', `${dashTotal} em dash(es). Not allowed in your own writing: use a comma, parentheses or a new sentence. Checking someone else's text? Run with --edit.`, null);

// ---------- other punctuation ----------
scan(/(\u2192|\u2190|\u21d2|\s=>\s)/, 'info', 'arrow-in-prose', 'Arrow in prose. Write "to" or "then" (arrows are fine in tables and diagrams).');
scan(/!{2,}/, 'fix', 'multi-exclaim', 'Stacked exclamation marks.');
scan(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u, 'warn', 'emoji', 'Emoji in prose.');

// ---------- openers and closers ----------
const firstIdx = lines.findIndex((l) => l.trim());
const firstLine = firstIdx >= 0 ? lines[firstIdx] : '';
const OPENERS = /^\s*(#+\s*)?(great question|good question|excellent question|certainly[,!.]|absolutely[,!.]|of course[,!.]|sure[,!.]|happy to help|i'd (be )?(love|happy) to|i hope (this|you)|it'?s great that|what a great|you'?re (absolutely )?right[,!.]|thanks for (asking|sharing)|here'?s a (quick |brief )?(breakdown|look|rundown|summary|overview)|let me (explain|break|walk|start)|let'?s (dive|break|explore|unpack)|as an ai|in today'?s|in the (ever-(evolving|changing)|fast-paced)|when it comes to)/i;
if (OPENERS.test(firstLine)) add('fix', 'opener', 'Warm-up opener. Start with the answer.', firstIdx + 1, firstLine);
const nonEmpty = lines.map((l, i) => [l, i]).filter(([l]) => l.trim());
const tailText = nonEmpty.slice(-3).map(([l]) => l).join(' ');
const CLOSERS = /(let me know if|i hope (this|that) helps|hope this helps|feel free to (reach|ask|let)|happy to help|don'?t hesitate|in conclusion|to summarize|in summary)/i;
const cm = tailText.match(CLOSERS);
if (cm) add('fix', 'closer', `Closing filler ("${cm[0]}"). End on the pick, the next step, or one question.`, null, cm[0]);
const MENU = /(would you like me to|want me to|i can also|if you'?d like,? i can)[^?.\n]{0,120}\bor\b/i;
const mm = tailText.match(MENU);
if (mm) add('warn', 'follow-up-menu', 'Closing offer with options. Ask one question with one action, or none.', null, mm[0]);
const lastLine = nonEmpty.length ? nonEmpty[nonEmpty.length - 1] : null;
if (lastLine && /^\s*\**so:/i.test(lastLine[0])) add('warn', 'so-closer', 'Ends on "So:". Delete it if it restates the first sentence; end on the pick, the flip condition or the first step.', lastLine[1] + 1);

// ---------- phrases ----------
const PHRASES = [
  [/\b(delve|delves|delving|tapestry|testament to|embark(ed|ing)? on|ever-evolving|fast-paced world|paradigm shift|game[- ]changer|harness the power|unleash(es|ing)?|in today'?s (world|age|landscape|rapidly)|realm of)\b/i, soften('warn'), 'stock-phrase', 'Stock AI phrase. Use the plain words.'],
  [/\b(it'?s worth noting|it is worth noting|it'?s important to (note|remember)|it is important to note|needless to say|at the end of the day|the bottom line is|make no mistake|let'?s dive in|let'?s break (it|this) down|without further ado|the results speak for themselves)\b/i, soften('warn'), 'filler-phrase', 'Filler phrase. Cut it and say the thing.'],
  [/\b((not|isn'?t|aren'?t|wasn'?t|weren'?t) (just|only|merely|simply) [^.;!?]{1,50}[,;]\s*(but|it'?s|it is|they'?re|this is)|isn'?t (just )?about [^.]{1,40}, it'?s about|rather than merely|less like an? [^.]{1,30} and more like)\b/i, soften('warn'), 'not-x-but-y', '"Not X, but Y" framing. State Y directly unless the reader actually believes X.'],
  [/\b(here'?s the (thing|kicker|catch|deal)|the result\?|the answer\?|the catch\?|the twist\?|plot twist:|spoiler:)/i, soften('warn'), 'rhetorical-setup', 'Rhetorical setup. State the point.'],
  [/\bwhether you'?re (a|an) [^.]{1,40} or /i, 'info', 'whether-youre', '"Whether you\'re X or Y" audience padding, unless the advice really branches.'],
  [/\b(may potentially|could potentially|might possibly|could possibly|might arguably)\b/i, soften('warn'), 'stacked-hedge', 'Stacked hedge. Keep one hedge at the true strength.'],
  [/\b(remarkabl[ey]|flawless(ly)?|huge win|massive win|game-changing|world-class|best-in-class|unwavering commitment|nothing short of)\b/i, soften('warn'), 'inflation', 'Inflated claim. Give the number or cut the adjective.'],
  [/\b(first,? i (checked|looked|ran|read)|i went ahead and|i'?ve successfully|i have successfully|successfully (completed|implemented|updated|created|deployed))\b/i, soften('warn'), 'process-narration', 'Process narration or "successfully". Report the result, not the steps.'],
  [/\b(great question|excellent point|you'?re absolutely right|what a (great|fantastic|wonderful) (question|idea))\b/i, 'fix', 'sycophancy', 'Praise or agreement filler.'],
  [/\b(as an ai( language model)?,|as a large language model|i don'?t have personal (opinions|feelings))/i, 'fix', 'ai-disclaimer', 'AI self-reference disclaimer.'],
  [/\b(moreover|furthermore|additionally)\b/i, 'info', 'stock-transition', 'Stock transition. Often deletable; sentence order already shows the link.'],
  [/\bwithout (sacrificing|compromising) /i, 'info', 'no-tradeoff-claim', '"Without sacrificing" claims no tradeoff. Name the cost if there is one.'],
  [/\b(studies show|experts (say|agree|believe)|research shows)\b/i, 'warn', 'vague-source', 'Unnamed source. Name it or cut the claim.'],
];
for (const [re, level, rule, msg] of PHRASES) scan(re, level, rule, msg);

// ---------- cluster vocabulary: only 2+ per paragraph ----------
const CLUSTER = /\b(landscape|journey|crucial|pivotal|seamless(ly)?|robust|leverag(e|es|ing)|foster(s|ing)?|showcas(e|es|ing)|intricate|nuanced|multifaceted|holistic|meticulous(ly)?|comprehensive|ecosystem|empower(s|ing)?|streamlin(e|es|ing)|elevat(e|es|ing)|vibrant|synergy|cutting[- ]edge|groundbreaking|transformative|incredibl[ey]|truly|genuinely)\b/gi;
paras.forEach((p) => {
  if (isTableLine(p.text.split('\n')[0] || '')) return;
  const hits = p.text.match(CLUSTER) || [];
  if (hits.length >= 2) add(soften('warn'), 'buzzword-cluster', `${hits.length} buzzwords in one paragraph (${[...new Set(hits.map((h) => h.toLowerCase()))].join(', ')}). Keep technical senses; cut the rest or replace with the fact.`, p.line);
});

// ---------- ALL CAPS shouting: runs of 3+ caps words (common acronyms don't count) ----------
const ACRONYMS = new Set('API REST JSON HTTP HTTPS GET POST PUT PATCH DELETE SQL CSV URL URI HTML CSS CLI SDK AWS GCP LLM RAG MCP CI CD PR UI UX ID PDF YAML TOML JWT DNS TCP UDP SSH TLS SSL CPU GPU TPU RAM SSD AI ML NLP OS DB ORM CRUD SLA KPI ROI FAQ US UK EU NYC OK IDE CDN VPC IAM S3 EC2 RDS SSO OTP MFA PII GDPR HIPAA SOC'.split(' '));
lines.forEach((l, i) => {
  const runs = (l.match(/\b[A-Z]{2,}\b(?:[\s,!']+\b[A-Z]{2,}\b){2,}/g) || [])
    .filter((r) => r.split(/[\s,!']+/).filter((w) => w && !ACRONYMS.has(w)).length >= 2);
  runs.forEach((r) => add('warn', 'all-caps', `"${r}" in caps. Shouting reads as hype.`, i + 1, l));
});

// ---------- layout ----------
const headings = lines.map((l, i) => [l, i]).filter(([l]) => /^\s*#{1,6}\s/.test(l));
if (headings.length && wordCount < 300) add('warn', 'headings-in-short', `${headings.length} markdown heading(s) in a ${wordCount}-word reply. Use bold run-in labels or plain paragraphs.`, headings[0][1] + 1, headings[0][0]);
headings.forEach(([l, i]) => {
  const t = l.replace(/^\s*#+\s*/, '').replace(/[*_`]/g, '').trim();
  const ws = t.split(/\s+/).filter((w) => w.length > 3);
  if (ws.length >= 3 && ws.every((w) => /^[A-Z]/.test(w))) add('info', 'title-case-heading', 'Title Case heading. Use sentence case and state the finding.', i + 1, l);
});
const boldSpans = prose.match(/\*\*[^*\n]+\*\*/g) || [];
if (wordCount >= 60 && boldSpans.length / wordCount > 1 / 30) add('warn', 'bold-density', `${boldSpans.length} bold spans in ${wordCount} words. When everything is bold, nothing stands out.`, null);
const firstIdx0 = lines.findIndex((l) => l.trim());
const firstBold = (lines[firstIdx0] || '').match(/^\s*(\*\*[^*\n]+\*\*)\s*$/)?.[1];
boldSpans.forEach((b) => { if (b !== firstBold && b.split(/\s+/).length > 12) add('warn', 'bold-sentence', 'Whole sentence in bold. Bold the label or the one key fact.', null, b); });
if (wordCount < 300) {
  lines.forEach((l, i) => {
    const next = rawLines.slice(i + 1).find((x) => x.trim()) || '';
    if (i === firstIdx0 || /^\s*(```|~~~)/.test(next)) return; // status verdict, or a step title above its command
    if (/^\s*\*\*[^*]{3,60}\*\*\s*$/.test(l)) add('info', 'bold-pseudo-heading', 'Bold line on its own acting as a heading in a short reply. Put the label inline at the start of the paragraph.', i + 1, l);
  });
}
const hr = lines.filter((l) => /^\s*(---|\*\*\*|___)\s*$/.test(l)).length;
if (hr && wordCount < 400) add('info', 'horizontal-rule', 'Horizontal rule in a short reply.', null);

// ---------- rhythm ----------
const sentences = plain.split(/\n+/).flatMap((ln) => ln.split(/(?<=[.!?])\s+(?=[A-Z"(])/)).map((s) => s.replace(/^\s*([-*+]|\d+\.)\s+/, '').trim()).filter((s) => s.split(/\s+/).length >= 3);
const lens = sentences.map((s) => s.split(/\s+/).length);
const avg = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;
const sd = lens.length ? Math.sqrt(lens.reduce((a, b) => a + (b - avg) ** 2, 0) / lens.length) : 0;
if (avg > 26) add('warn', 'long-sentences', `Average sentence is ${avg.toFixed(0)} words. Aim for 15 to 20.`, null);
if (lens.length >= 8 && sd < 4) add('info', 'flat-rhythm', `Sentence lengths barely vary (sd ${sd.toFixed(1)}). Let length follow content.`, null);
sentences.filter((s) => s.split(/\s+/).length > 45).slice(0, 3).forEach((s) => add('info', 'very-long-sentence', `${s.split(/\s+/).length}-word sentence. Split it.`, null, s));

// ---------- length ----------
if (wordCount > 800) add('info', 'length', `${wordCount} words. Past ~800, put it in a file or page and reply with a two-line summary and the link, if you can create files.`, null);

// ---------- report ----------
const weight = { fix: 8, warn: 3, info: 1 };
const score = Math.max(0, 100 - findings.reduce((a, f) => a + weight[f.level], 0));
const counts = { fix: 0, warn: 0, info: 0 };
findings.forEach((f) => counts[f.level]++);
const summary = { words: wordCount, sentences: lens.length, avgSentence: +avg.toFixed(1), boldSpans: boldSpans.length, headings: headings.length, score, counts, mode: editMode ? 'edit' : 'write' };

if (asJson) {
  console.log(JSON.stringify({ summary, findings }, null, 2));
} else {
  console.log(`readable check${editMode ? ' (edit mode)' : ''}: score ${score}/100 | ${wordCount} words, ${lens.length} sentences (avg ${avg.toFixed(1)}), ${boldSpans.length} bold, ${headings.length} headings`);
  console.log(`fix ${counts.fix} | warn ${counts.warn} | info ${counts.info}`);
  for (const lvl of ['fix', 'warn', 'info']) {
    findings.filter((f) => f.level === lvl).forEach((f) => {
      console.log(`  [${lvl}] ${f.rule}${f.line ? ` (line ${f.line})` : ''}: ${f.msg}${f.snippet ? `\n         "${f.snippet}"` : ''}`);
    });
  }
  if (!findings.length) console.log('  clean');
  console.log('Findings are prompts to look, not orders. Review each in context.');
}
process.exit(counts.fix ? 1 : 0);
