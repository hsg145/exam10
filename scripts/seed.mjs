/**
 * Imports the 10-question bank (English Grammar — Unit 4 · Period 7 · Adverbs)
 * into public.questions, removing the legacy Unit 5 bank first.
 * Safe to re-run: existing rows with the same body are updated in place.
 *
 *     npm run seed
 */
import { readFileSync, existsSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { loadQuestionBank, toRow } from './_bank.mjs';

function loadEnv(file = '.env.local') {
  if (!existsSync(file)) return {};
  const out = {};
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return out;
}

/* .env.local wins over ambient shell variables (this machine exports keys for
   another Supabase project, which would otherwise override the file). */
const env = { ...process.env, ...loadEnv() };
const url = env.VITE_SUPABASE_URL ?? env.SUPABASE_URL;
const secret = env.SUPABASE_SERVICE_ROLE_KEY ?? env.SUPABASE_SECRET_KEY;

if (!url || !secret) {
  console.error('✖  أضف VITE_SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY إلى .env.local');
  process.exit(1);
}

const admin = createClient(url, secret, { auth: { persistSession: false } });
const { QUESTION_BANK } = await loadQuestionBank();

/* the old Comparative & Superlative bank that must not stay in the session */
const LEGACY_BODIES = [
  'Today is ______ than yesterday.',
  'This is the ______ storm of the year.',
  'The wind is blowing ______ than before.',
  'Which sentence is correct?',
  'The weather forecast today is ______ than yesterday.',
  'Of all the cities, this one has the ______ temperatures.',
  'The rain is falling ______ than it did this morning.',
  'This storm is not ______ as the last storm.',
  'The emergency team worked ______ than before.',
  'Mount Everest is one of the ______ mountains in the world.',
];
const { data: existing, error: readErr } = await admin.from('questions').select('id, body, position');
if (readErr) throw readErr;

const byBody = new Map((existing ?? []).map((r) => [r.body, r]));

const inserted = [];
const updated = [];
QUESTION_BANK.forEach((q, i) => {
  const row = toRow(q, i);
  const hit = byBody.get(q.body);
  if (hit) {
    /* keep the same row (and its id) but refresh everything the generator owns */
    updated.push({ ...row, id: hit.id, position: i });
  } else {
    inserted.push({ ...row, position: i });
  }
});

if (inserted.length) {
  const { error } = await admin.from('questions').insert(inserted);
  if (error) throw error;
}
if (updated.length) {
  const { error } = await admin.from('questions').upsert(updated);
  if (error) throw error;
}

/* Remove the legacy bank only after the new rows are safely stored. */
const { error: delErr, count: removed } = await admin
  .from('questions')
  .delete({ count: 'exact' })
  .in('body', LEGACY_BODIES);
if (delErr) throw delErr;

console.log(
  `✔ ${inserted.length} سؤالاً جديداً · ${updated.length} سؤالاً محدَّثاً · ${removed ?? 0} قديماً محذوفاً → ${url}`,
);

const { count } = await admin.from('questions').select('id', { count: 'exact', head: true });
console.log(`   إجمالي الأسئلة في القاعدة: ${count ?? '?'}`);