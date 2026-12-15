/**
 * Question-bank fidelity check — every live question in src/data/questionBank.ts
 * must match the Weather Challenge question it was copied from, field by field.
 *
 *   npm run verify:port
 *
 * For every question it checks: the prompt, the four options, the correct
 * index, the Arabic explanation (paragraphs + rule line), and that no figure
 * or number line crept in. It also checks the count and that lesson numbers
 * point at a real lesson.
 */
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { build } from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));

/* ── our side ──────────────────────────────────────────────────────────── */
const bundle = resolve(here, '.port-check.cjs');
await build({
  entryPoints: [resolve(here, 'port-check.tsx')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: bundle,
  jsx: 'automatic',
  logLevel: 'error',
  define: { 'import.meta.env': '{}' },
});
const MINE = createRequire(import.meta.url)(bundle);
const BANK = MINE.QUESTION_BANK;
const SOURCE = MINE.WEATHER_QUESTIONS;

let pass = 0;
const bad = [];
const ok = (c, label, extra = '') => {
  if (c) pass++;
  else bad.push(label + (extra ? `  →  ${extra}` : ''));
  return c;
};

const LESSON_COUNT = 6;

console.log(`\n══ مقارنة ${SOURCE.length} سؤالاً مع أسئلة تحدّي الطقس ══\n`);

ok(BANK.length === SOURCE.length, 'عدد الأسئلة', `${SOURCE.length} vs ${BANK.length}`);

for (let i = 0; i < SOURCE.length; i++) {
  const src = SOURCE[i];
  const mq = BANK[i];
  const tag = `#${String(i).padStart(2, '0')}`;

  if (!ok(!!mq, `${tag} موجود في بنكنا`)) continue;

  ok(mq.body === src.prompt, `${tag} نص السؤال`, diff(mq.body, src.prompt));
  ok(
    mq.correctIndex === src.correctIndex,
    `${tag} الإجابة الصحيحة`,
    `المصدر ${src.correctIndex} / عندنا ${mq.correctIndex}`,
  );

  const opts = mq.options.map((o) => (o.kind === 'text' ? o.text : '[figure]'));
  ok(
    JSON.stringify(opts) === JSON.stringify(src.options),
    `${tag} الخيارات`,
    JSON.stringify(src.options) === JSON.stringify(opts) ? '' : `${JSON.stringify(src.options)} vs ${JSON.stringify(opts)}`,
  );

  const explanation = `${src.explanation.join('\n')}\nالقاعدة: ${src.rule}`;
  ok(mq.explanation === explanation, `${tag} الشرح`, diff(mq.explanation, explanation));

  ok(!mq.figure, `${tag} لا رسم بياني`);
  ok(!mq.numberLine, `${tag} لا خط أعداد`);
  ok(
    Number.isInteger(mq.lesson) && mq.lesson >= 0 && mq.lesson < LESSON_COUNT,
    `${tag} رقم الدرس`,
    String(mq.lesson),
  );
}

console.log(`  ناجح: ${pass}   ·   فاشل: ${bad.length}`);
if (bad.length) {
  console.log('\n── الفروقات ──');
  for (const b of bad) console.log('  • ' + b);
}
console.log(
  bad.length === 0
    ? '\n✔ مطابقة تامة مع أسئلة تحدّي الطقس — النصوص والخيارات والشروح.'
    : `\n✖ ${bad.length} فرق — يجب إصلاحها.`,
);
process.exit(bad.length === 0 ? 0 : 1);

/* ── helpers ───────────────────────────────────────────────────────────── */
function diff(a = '', b = '') {
  const s = String(a ?? '');
  const t = String(b ?? '');
  if (s === t) return '';
  let i = 0;
  while (i < s.length && i < t.length && s[i] === t[i]) i++;
  return `عند ${i}: «${s.slice(i, i + 46)}» ≠ «${t.slice(i, i + 46)}»`;
}
