'use strict';
const fs = require('fs');
const path = require('path');

function findInput() {
  const cands = [process.argv[2], process.env.INPUT_PATH, process.env.MAKEFUN_INPUT,
    '/input/input.txt', '/input/entry.txt', '/input/data.txt', '/input/input.csv', 'input.txt'];
  for (const c of cands) if (c && fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  try {
    for (const f of fs.readdirSync('/input')) {
      const p = path.join('/input', f);
      if (fs.statSync(p).isFile()) return p;
    }
  } catch {}
  return null;
}

// Field count = 1 + commas outside double-quoted sections.
// A double-quote opens a quoted section until the next double-quote;
// a doubled double-quote inside a quoted section is one literal quote
// (the section stays open). An empty line has one (empty) field.
function countFields(line) {
  if (!line.includes('"')) return line.split(',').length;
  let commas = 0;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { i++; continue; }
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      commas++;
    }
  }
  return commas + 1;
}

function solve(text) {
  if (text === '') return '';
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  const out = lines.map((line) => String(countFields(line)));
  return out.length ? out.join('\n') + '\n' : '';
}

function main() {
  const input = findInput();
  const data = input ? fs.readFileSync(input, 'utf8') : fs.readFileSync(0, 'utf8');
  const result = solve(data);
  const outArg = process.argv[3] || process.env.OUTPUT_PATH || process.env.MAKEFUN_OUTPUT;
  if (outArg) { fs.writeFileSync(outArg, result); return; }
  let wrote = false;
  for (const dir of ['/output', process.env.MAKEFUN_OUTPUT_DIR, process.env.OUTPUT_DIR]) {
    if (!dir) continue;
    try {
      fs.mkdirSync(dir, { recursive: true });
      for (const name of ['output.txt', 'entry.txt']) {
        const p = path.join(dir, name);
        fs.writeFileSync(p, result);
        try { fs.chmodSync(p, 0o644); } catch {}
      }
      wrote = true;
    } catch {}
  }
  if (!wrote) process.stdout.write(result);
}
main();
