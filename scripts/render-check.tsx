/**
 * Renders the live question components to static HTML (SSR smoke test of the
 * English grammar question UI).
 *   npm run render:check
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { QuestionCard, RevealCard } from '../src/lib/questionCard';
import { QuestionPreview } from '../src/admin/QuestionPreview';
import { fmtLine } from '../src/lib/format';
import { LESSONS } from '../src/lib/lessons';
import { QUESTION_BANK } from '../src/data/questionBank';
import type { LiveQuestion, SessionInfo, SyncPayload } from '../src/lib/types';

const TOTAL = QUESTION_BANK.length;

const out: string[] = [];
const pick = (i: number): LiveQuestion => {
  const q = QUESTION_BANK[i]!;
  return {
    slot: i,
    lesson: q.lesson,
    body: q.body,
    figure: q.figure ?? null,
    options: q.options,
    numberLine: q.numberLine ?? null,
    optionCount: q.options.length,
  };
};

/** Render with a label so a failure points at the exact specimen. */
function grab(label: string, fn: () => string): string {
  try {
    return `\n${label}\n${fn()}`;
  } catch (e) {
    return `\n${label}\n!! ${(e as Error).message}`;
  }
}

/* 1. formatted text (English body + an option) */
out.push(
  grab('── fmtLine ──', () =>
    [
      fmtLine(QUESTION_BANK[0]!.body),
      fmtLine(QUESTION_BANK[1]!.body),
      QUESTION_BANK[0]!.options[0]!.kind === 'text' ? fmtLine(QUESTION_BANK[0]!.options[0]!.text) : '',
    ].join('\n'),
  ),
);

/* 2. the whole live question card */
out.push(
  grab('── QuestionCard ──', () =>
    renderToStaticMarkup(
      <QuestionCard
        question={pick(1)}
        lessonName={LESSONS[QUESTION_BANK[1]!.lesson] ?? ''}
        slot={1}
        totalSlots={TOTAL}
        secondsLeft={14}
        secondsTotal={20}
        answeredSlot={null}
        chosen={null}
        onPick={() => {}}
        onTimeUp={() => {}}
        live
      />,
    ),
  ),
);

/* 3. the reveal card — wrong answer chosen */
out.push(
  grab('── RevealCard ──', () =>
    renderToStaticMarkup(
      <RevealCard
        question={pick(1)}
        slot={1}
        totalSlots={TOTAL}
        correctIndex={QUESTION_BANK[1]!.correctIndex}
        chosen={0}
        result={{ slot: 1, correct: false, points: 0, answered: true, msTaken: 7400, chosen: 0 }}
        explanation={QUESTION_BANK[1]!.explanation}
        numberLine={null}
        timeUp
      />,
    ),
  ),
);

/* 4. a round the student let expire */
out.push(
  grab('── RevealCard (missed) ──', () =>
    renderToStaticMarkup(
      <RevealCard
        question={pick(9)}
        slot={9}
        totalSlots={TOTAL}
        correctIndex={QUESTION_BANK[9]!.correctIndex}
        chosen={null}
        result={{ slot: 9, correct: false, points: 0, answered: false, msTaken: null, chosen: null }}
        explanation={QUESTION_BANK[9]!.explanation}
        numberLine={null}
        timeUp
      />,
    ),
  ),
);

/* ═══════════════════════════════════════════════════════════════════════════
   Teacher preview — the "what do the students see" mirror.
   ═══════════════════════════════════════════════════════════════════════════ */

/** Minimal but shape-accurate SyncPayload for the four preview states. */
function payload(
  status: SessionInfo['status'],
  over: Partial<SessionInfo> = {},
  slot = 1,
): SyncPayload {
  const now = new Date();
  const s: SessionInfo = {
    id: '00000000-0000-0000-0000-000000000000',
    title: 'English Grammar — Unit 4 · Adverbs',
    status,
    isOpen: true,
    questionSeconds: 20,
    questionIndex: slot,
    totalQuestions: TOTAL,
    startedAt: now.toISOString(),
    questionStartedAt: now.toISOString(),
    questionEndsAt: new Date(now.getTime() + 14_000).toISOString(),
    revealedAt: null,
    finishedAt: null,
    answeredCount: 7,
    playerCount: 12,
    isTeacher: true,
    ...over,
  };
  return {
    serverNow: now.toISOString(),
    session: s,
    me: null,
    question: slot >= 0 ? pick(slot) : null,
    reveal: null,
    myResults: [],
    leaderboard: [],
  };
}

const withReveal = (p: SyncPayload, correctIndex: number): SyncPayload => ({
  ...p,
  reveal: {
    slot: p.session.questionIndex,
    correctIndex,
    explanation: QUESTION_BANK[p.session.questionIndex]!.explanation,
    numberLine: QUESTION_BANK[p.session.questionIndex]!.numberLine ?? null,
  },
});

/* 5. no session at all */
out.push(grab('── Preview: no session ──', () => renderToStaticMarkup(<QuestionPreview data={null} />)));

/* 6. lobby — waiting for the teacher to press start */
out.push(
  grab('── Preview: lobby ──', () =>
    renderToStaticMarkup(<QuestionPreview data={payload('lobby', { questionIndex: -1 }, -1)} />),
  ),
);

/* 7. live round — mirror of the student card, countdown running */
out.push(
  grab('── Preview: question ──', () =>
    renderToStaticMarkup(<QuestionPreview data={payload('question')} />),
  ),
);

/* 8. round closed — correct option plus the explanation underneath */
out.push(
  grab('── Preview: reveal ──', () =>
    renderToStaticMarkup(
      <QuestionPreview data={withReveal(payload('reveal'), QUESTION_BANK[1]!.correctIndex)} />,
    ),
  ),
);

/* 9. finished */
out.push(
  grab('── Preview: finished ──', () =>
    renderToStaticMarkup(<QuestionPreview data={payload('finished', { questionIndex: -1 }, -1)} />),
  ),
);

const html = out.join('\n\n');
console.log(
  html.length > 3000 ? `${html.slice(0, 1500)}\n\n… [truncated] …\n\n${html.slice(-1500)}` : html,
);

/* sanity assertions */
const checks: [string, boolean][] = [
  ['option letters rendered', html.includes('>A<') && html.includes('>B<')],
  ['correct option marked ok', html.includes('class="op ok"')],
  ['wrong option marked no', html.includes('class="op no"')],
  ['other options locked (answer never leaks early)', html.includes('class="op locked"')],
  ['timed-out notice present', html.includes('راحت عليك')],
  ['countdown rendered', html.includes('class="timer')],
  ['question body rendered', html.includes('The children listened ______ when the teacher explained the safety rules.')],
  ['lesson name rendered', html.includes('تكوين الظرف بإضافة -ly')],
  ['explanation style tabs rendered', html.includes('class="exv__tabs"') && html.includes('أسلوب الشرح')],
  /* teacher preview */
  ['preview names the student screen', html.includes('شاشة الطلاب الآن')],
  ['preview is labelled read-only', html.includes('محاكاة للعرض فقط')],
  ['preview options are all disabled (teacher cannot answer)', /class="op in"[^>]*disabled=""/.test(html)],
  ['preview asks the teacher to start', html.includes('اضغط «ابدأ اللعبة»')],
  ['preview carries its own countdown', html.split('الوقت المتبقي').length - 1 >= 3],
  ['preview reveals the correct option', html.includes('class="op ok"')],
  ['preview prints the explanation under the question', html.includes('class="badge g"') && html.includes('الحل')],
  [
    'preview prints the explanation body',
    html.replace(/<[^>]+>/g, '').includes(
      fmtLine(QUESTION_BANK[1]!.explanation.replace(/^السبب:\s*/, ''))
        .replace(/<[^>]+>/g, '')
        .slice(0, 18),
    ),
  ],
];
console.log('\n── checks ──');
let bad = 0;
for (const [name, ok] of checks) {
  if (!ok) bad++;
  console.log(`${ok ? '✔' : '✖'} ${name}`);
}
console.log(bad ? `\n${bad} check(s) failed` : '\nall checks passed');
process.exit(bad ? 1 : 0);
