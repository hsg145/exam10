import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from './icons';
import { ar, arNum, fmtLine, secs } from './format';
import { Figure, NumberLine } from './graph';
import { Badge, Timer } from './ui';
import type { LiveQuestion, MyResult, NumberLineSpec, Option } from './types';
import { OPTION_LETTERS } from './lessons';

/* ═══════════════════════════════════════════════════════════════════════════
   The question card — visually identical to the original quiz, with one
   crucial difference: the option list is the only part that behaves differently
   during a live round. Before the round closes the correct answer is not
   rendered anywhere (the server does not even send it), so it can no longer
   leak the way the single-file version did.
   ═══════════════════════════════════════════════════════════════════════════ */

const LETTERS = OPTION_LETTERS;

export function OptionBody({ opt }: { opt: Option }) {
  if (opt.kind === 'figure') return <Figure spec={opt.figure} />;
  return <span className="en" dir="ltr" dangerouslySetInnerHTML={{ __html: fmtLine(opt.text) }} />;
}

/** English grammar forms highlighted inside the Arabic explanation. */
const HL =
  /(\b[A-Za-z][A-Za-z'’-]*(?:ly|ily)\b|\b(?:adverb|adjective|verb|subject|object|comma)\b|\b(?:fast|hard|late|early|well|good)\b|y\s*→\s*ily|Adjective\s*\+\s*ly|Adverb\s*\+\s*Adjective|Sentence adverb|\+ ly|-ly|-ily)/gi;

function Highlighted({ text }: { text: string }) {
  const parts = text.split(HL);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <b key={i} className="ex__hl" dir="ltr">
            {part}
          </b>
        ) : (
          <span key={i} dangerouslySetInnerHTML={{ __html: fmtLine(part) }} />
        ),
      )}
    </>
  );
}

/* ── Explanation parsing ────────────────────────────────────────────────── */

type WrongItem = { letter: string; text: string };

type ExplanationParts = {
  reason: string[];
  idea: string[];
  rule: string | null;
  wrong: WrongItem[];
};

const WRONG_HEAD = /^لماذا\s+البقية\s+خطأ\s*:?\s*$/;
const WRONG_LINE = /^[-•]\s*([A-F])\s*[).:\-–]\s*(.+)$/i;
const PLAIN_WRONG = /^[-•]\s*(.+)$/;

function parseExplanation(text: string): ExplanationParts {
  const out: ExplanationParts = { reason: [], idea: [], rule: null, wrong: [] };
  let inWrong = false;

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith('السبب:')) {
      inWrong = false;
      const rest = line.slice('السبب:'.length).trim();
      if (rest) out.reason.push(rest);
    } else if (line.startsWith('الفكرة:')) {
      inWrong = false;
      const rest = line.slice('الفكرة:'.length).trim();
      if (rest) out.idea.push(rest);
    } else if (line.startsWith('القاعدة:')) {
      inWrong = false;
      out.rule = line.slice('القاعدة:'.length).trim();
    } else if (WRONG_HEAD.test(line)) {
      inWrong = true;
    } else if (inWrong) {
      const hit = WRONG_LINE.exec(line);
      if (hit) out.wrong.push({ letter: hit[1]!.toUpperCase(), text: hit[2]!.trim() });
      else {
        const plain = PLAIN_WRONG.exec(line);
        out.wrong.push({ letter: '', text: (plain ? plain[1] : line).trim() });
      }
    } else {
      out.reason.push(line);
    }
  }

  return out;
}

/* ── Three explanation designs ──────────────────────────────────────────── */

type ExStyle = 'focus' | 'steps' | 'compare';

const EX_STYLES: { id: ExStyle; label: string; icon: 'book' | 'list' | 'grid' }[] = [
  { id: 'focus', label: 'بطاقة', icon: 'book' },
  { id: 'steps', label: 'خطوات', icon: 'list' },
  { id: 'compare', label: 'مقارنة', icon: 'grid' },
];

function RuleCallout({ rule }: { rule: string }) {
  return (
    <div className="ex__rule exv__rule">
      <span className="ex__rule-label">GRAMMAR RULE</span>
      <strong dir="ltr">{rule}</strong>
    </div>
  );
}

function ReasonLines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <p key={i}>
          <Highlighted text={line} />
        </p>
      ))}
    </>
  );
}

function WrongList({ items, compact }: { items: WrongItem[]; compact?: boolean }) {
  if (!items.length) return null;
  return (
    <ul className={`exv__wrong-list${compact ? ' is-compact' : ''}`}>
      {items.map((w, i) => (
        <li key={i}>
          {w.letter && <b className="exv__letter" dir="ltr">{w.letter}</b>}
          <span>
            <Highlighted text={w.text} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The Arabic explanation card shown after every reveal. Three layouts share the
 * same parsed content: a focused card, a numbered walk-through, and a
 * correct-vs-distractors comparison. The opening layout follows the question
 * slot, and the student can switch at any time.
 */
export function ExplanationBlock({ text, styleSeed = 0 }: { text: string; styleSeed?: number }) {
  const parts = useMemo(() => parseExplanation(text), [text]);
  const initial = EX_STYLES[Math.abs(styleSeed) % EX_STYLES.length]!.id;
  const [style, setStyle] = useState<ExStyle>(initial);

  useEffect(() => {
    setStyle(EX_STYLES[Math.abs(styleSeed) % EX_STYLES.length]!.id);
  }, [styleSeed]);

  const hasReason = parts.reason.length > 0;
  const hasIdea = parts.idea.length > 0;
  const hasWrong = parts.wrong.length > 0;

  return (
    <div className={`ex__ar exv exv--${style}`} dir="rtl" lang="ar">
      <header className="ex__head exv__head">
        <span className="ex__badge" aria-hidden="true">
          <Icon name="book" size={16} />
        </span>
        <div className="exv__title">
          <span className="ex__kicker">ARABIC EXPLANATION</span>
          <h3>لماذا هذه الإجابة صحيحة؟</h3>
        </div>
        <div className="exv__tabs" role="tablist" aria-label="أسلوب الشرح">
          {EX_STYLES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={style === s.id}
              className={style === s.id ? 'is-on' : ''}
              onClick={() => setStyle(s.id)}
            >
              <Icon name={s.icon} size={13} />
              {s.label}
            </button>
          ))}
        </div>
      </header>

      {style === 'focus' && (
        <div className="exv__focus">
          {hasIdea && (
            <div className="exv__idea">
              <Icon name="sparkle" size={15} />
              <ReasonLines lines={parts.idea} />
            </div>
          )}
          {hasReason && (
            <div className="ex__body exv__reason">
              <ReasonLines lines={parts.reason} />
            </div>
          )}
          {hasWrong && (
            <div className="exv__wrong">
              <h4>
                <Icon name="xCircle" size={15} />
                لماذا البدائل خطأ؟
              </h4>
              <WrongList items={parts.wrong} />
            </div>
          )}
          {parts.rule && <RuleCallout rule={parts.rule} />}
        </div>
      )}

      {style === 'steps' && (
        <div className="exv__steps-wrap">
          <ol className="exv__steps">
            {hasReason &&
              parts.reason.map((line, i) => (
                <li key={i}>
                  <span className="exv__num">{i + 1}</span>
                  <div>
                    <small>{`الخطوة ${i + 1}`}</small>
                    <p>
                      <Highlighted text={line} />
                    </p>
                  </div>
                </li>
              ))}
            {hasIdea && (
              <li className="is-idea">
                <span className="exv__num">
                  <Icon name="sparkle" size={15} />
                </span>
                <div>
                  <small>الفكرة</small>
                  <ReasonLines lines={parts.idea} />
                </div>
              </li>
            )}
            {parts.rule && (
              <li className="is-rule">
                <span className="exv__num">
                  <Icon name="check" size={16} />
                </span>
                <div>
                  <small>القاعدة</small>
                  <p dir="ltr" className="exv__rule-en">
                    {parts.rule}
                  </p>
                </div>
              </li>
            )}
          </ol>
          {hasWrong && (
            <div className="exv__wrong exv__wrong--chips">
              <h4>
                <Icon name="info" size={15} />
                أخطاء شائعة
              </h4>
              <WrongList items={parts.wrong} compact />
            </div>
          )}
        </div>
      )}

      {style === 'compare' && (
        <div className="exv__compare-wrap">
          <div className="exv__compare">
            <div className="exv__compare-col is-right">
              <span className="exv__compare-tag">
                <Icon name="checkCircle" size={14} />
                الإجابة الصحيحة
              </span>
              {hasReason ? <ReasonLines lines={parts.reason} /> : <p>الإجابة المختارة هي الصيغة الصحيحة في هذا السياق.</p>}
              {hasIdea && (
                <div className="exv__idea">
                  <Icon name="sparkle" size={15} />
                  <ReasonLines lines={parts.idea} />
                </div>
              )}
            </div>
            <div className="exv__compare-col is-wrong">
              <span className="exv__compare-tag">
                <Icon name="xCircle" size={14} />
                لماذا البدائل خطأ؟
              </span>
              {hasWrong ? <WrongList items={parts.wrong} compact /> : <p>لا توجد بدائل خاطئة موضّحة لهذا السؤال.</p>}
            </div>
          </div>
          {parts.rule && <RuleCallout rule={parts.rule} />}
        </div>
      )}
    </div>
  );
}

/* ── Live question ─────────────────────────────────────────────────────── */
export function QuestionCard({
  question,
  lessonName,
  slot,
  totalSlots,
  secondsLeft,
  secondsTotal,
  answeredSlot,
  chosen,
  onPick,
  onTimeUp,
  live,
  readOnly,
}: {
  question: LiveQuestion;
  lessonName: string;
  slot: number;
  totalSlots: number;
  secondsLeft: number;
  secondsTotal: number;
  answeredSlot: number | null;
  chosen: number | null;
  onPick: (index: number) => void;
  onTimeUp: () => void;
  live: boolean;
  /**
   * Teacher preview: render the identical card (including the running
   * countdown) but the options are inert, so watching the round can never be
   * mistaken for answering it.
   */
  readOnly?: boolean;
}) {
  const figureOptions = useMemo(
    () => question.options.some((o) => o.kind === 'figure'),
    [question.options],
  );
  const locked = answeredSlot !== null || !live || readOnly === true;
  const showTimer = live || readOnly === true;

  return (
    <section className={`card ${locked ? 'still' : ''}`}>
      <div className="top">
        <span className="badge">
          <Icon name="book" size={13} style={{ verticalAlign: '-2px', marginInlineEnd: 4 }} />
          {`القاعدة ${ar(question.lesson + 1)}: ${lessonName}`}
        </span>
        <span>{`السؤال ${ar(slot + 1)} من ${ar(totalSlots)}`}</span>
      </div>

      <div className="bar">
        <i style={{ width: `${((slot + 1) / Math.max(totalSlots, 1)) * 100}%` }} />
      </div>

      <div className="spread" style={{ alignItems: 'flex-start' }}>
        <h2 className="en q-en" style={{ margin: '4px 0', flex: 1 }} dangerouslySetInnerHTML={{ __html: fmtLine(question.body) }} />
        {showTimer && <Timer secondsLeft={secondsLeft} total={secondsTotal} onDone={live ? onTimeUp : undefined} />}
      </div>

      {question.figure && (
        <div className="pan">
          <Figure spec={question.figure} />
        </div>
      )}

      <div className={`ops ${figureOptions ? 'gr' : ''}`}>
        {question.options.map((opt, j) => {
          const mine = chosen === j;
          return (
            <button
              key={j}
              type="button"
              className={`op ${mine ? 'no locked' : 'in'}`}
              style={{ '--i': j } as CSSProperties}
              disabled={locked}
              onClick={() => onPick(j)}
              aria-pressed={mine}
            >
              <b>{LETTERS[j]}</b>
              <span>
                <OptionBody opt={opt} />
              </span>
              {mine && <Icon name="check" size={18} />}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ── Waiting for the other students / next question ────────────────────── */
export function WaitingCard({
  answeredCount,
  playerCount,
  slot,
  totalSlots,
  paused,
}: {
  answeredCount: number;
  playerCount: number;
  slot: number;
  totalSlots: number;
  paused: boolean;
}) {
  const done = answeredCount >= playerCount && playerCount > 0;
  return (
    <section className="card center">
      <Badge icon={done ? 'checkCircle' : paused ? 'pause' : 'hourglass'} tone={done ? 'good' : 'warn'} size={78} />
      <h2 style={{ margin: '4px 0' }}>
        {paused ? 'أوقف المعلّم اللعبة مؤقتاً' : done ? 'أنهى الجميع الإجابة!' : 'تم تسجيل إجابتك'}
      </h2>
      <p className="mut">
        {done
          ? 'بانتظار أن يرسل المعلّم السؤال التالي…'
          : `بانتظار باقي الطلاب (${ar(answeredCount)} من ${ar(playerCount)})`}
      </p>
      <div className="bar" style={{ maxWidth: 420, margin: '14px auto 6px' }}>
        <i style={{ width: `${playerCount ? (answeredCount / playerCount) * 100 : 0}%` }} />
      </div>
      <p className="tiny mut">
        {`السؤال ${ar(slot + 1)} من ${ar(totalSlots)}`}
      </p>
    </section>
  );
}

/* ── Between rounds ────────────────────────────────────────────────────── */
export function BetweenCard({ nextIn, slot, totalSlots }: { nextIn: number | null; slot: number; totalSlots: number }) {
  return (
    <section className="card center">
      <Badge icon="sparkle" tone="muted" size={78} />
      <h2 style={{ margin: '4px 0' }}>بانتظار السؤال التالي</h2>
      <p className="mut">{`أنجزت ${ar(slot)} من ${ar(totalSlots)} — استمر، بقي القليل!`}</p>
      {nextIn != null && (
        <p className="tiny mut" style={{ marginTop: 6 }}>
          {ar(Math.ceil(nextIn))} ثانية
        </p>
      )}
    </section>
  );
}

/* ── Reveal ────────────────────────────────────────────────────────────── */
export function RevealCard({
  question,
  slot,
  totalSlots,
  correctIndex,
  chosen,
  result,
  explanation,
  numberLine,
  timeUp,
}: {
  question: LiveQuestion;
  slot: number;
  totalSlots: number;
  correctIndex: number;
  chosen: number | null;
  result: MyResult | null;
  explanation: string;
  numberLine: NumberLineSpec | null;
  timeUp: boolean;
}) {
  const ok = result?.correct === true;
  const missed = result ? !result.answered : true;
  const figureOptions = useMemo(
    () => question.options.some((o) => o.kind === 'figure'),
    [question.options],
  );

  return (
    <section className="card still">
      <div className="top">
        <span className={`badge ${ok ? 'g' : missed ? 'n' : 'r'}`}>
          {`السؤال ${ar(slot + 1)} من ${ar(totalSlots)}`}
        </span>
        <span>{timeUp ? 'انتهى الوقت' : 'كشف المعلّم الحل'}</span>
      </div>

      <div className="spread" style={{ margin: '10px 0 4px', alignItems: 'flex-start' }}>
        <div className="row" style={{ gap: 12, flex: 1 }}>
          <Badge
            icon={ok ? 'checkCircle' : missed ? 'hourglass' : 'book'}
            tone={ok ? 'good' : missed ? 'warn' : 'bad'}
            size={62}
          />
          <div style={{ minWidth: 0 }}>
            <h2 style={{ margin: 0 }}>
              {ok
                ? 'إجابة صحيحة!'
                : missed
                  ? timeUp
                    ? 'انتهى الوقت… راحت عليك'
                    : 'لم تُسجَّل إجابة'
                  : 'إجابة غير صحيحة'}
            </h2>
            <p className="mut tiny" style={{ margin: 0 }}>
              {missed
                ? 'لم تُجب عن هذا السؤال'
                : `أجبت في ${arNum(((result?.msTaken ?? 0) / 1000).toFixed(1))} ثانية`}
            </p>
          </div>
        </div>

        <div className="stat" style={{ boxShadow: '3px 3px 0 var(--ink)', padding: '4px 16px', flex: 'none' }}>
          <b style={{ fontSize: 26, color: ok ? 'var(--ok)' : 'var(--mut)' }}>{ar(result?.points ?? 0)}</b>
          <span>نقطة</span>
        </div>
      </div>

      {missed && (
        <div className="note" style={{ marginTop: 12 }}>
          <Icon name="hourglass" size={18} />
          {timeUp
            ? 'انتهى الوقت قبل أن تصل إجابتك، فلم تُحتسب نقاط لهذه الجولة.'
            : 'كُشف الحل قبل أن تجيب، فلم تُحتسب نقاط لهذه الجولة.'}
        </div>
      )}

      {question.figure && (
        <div className="pan">
          <Figure spec={question.figure} />
        </div>
      )}

      <h2 className="en q-en" style={{ margin: '14px 0 0' }} dangerouslySetInnerHTML={{ __html: fmtLine(question.body) }} />

      <div className={`ops ${figureOptions ? 'gr' : ''}`} style={{ pointerEvents: 'none', marginTop: 12 }}>
        {question.options.map((opt, j) => {
          const correct = j === correctIndex;
          const mine = chosen === j;
          const cls = correct ? 'ok' : mine ? 'no' : 'locked';
          return (
            <div key={j} className={`op ${cls}`} style={{ cursor: 'default' }}>
              <b>{LETTERS[j]}</b>
              <span>
                <OptionBody opt={opt} />
              </span>
              {correct ? (
                <Icon name="checkCircle" size={20} />
              ) : mine ? (
                <Icon name="xCircle" size={20} />
              ) : null}
            </div>
          );
        })}
      </div>

      <div className={`ex ex--ar ${ok ? 'good' : missed ? 'idle' : 'bad'}`}>
        <ExplanationBlock text={explanation} styleSeed={slot} />
        {numberLine && <NumberLine spec={numberLine} />}
        {result?.msTaken != null && result.answered && (
          <p className="tiny" style={{ marginTop: 8 }}>
            {`زمن الإجابة: ${ar(secs(result.msTaken))} — النقاط تعتمد على الصواب وسرعة الإجابة`}
          </p>
        )}
      </div>
    </section>
  );
}