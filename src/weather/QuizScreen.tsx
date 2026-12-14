import { Fragment } from 'react';
import type { QuizQuestion } from './questions';
import { OPTION_LETTERS, TOTAL_QUESTIONS } from './questions';
import { Brand, Icon } from './icons';
import { QuestionArt } from './art';
import { Confetti } from './Confetti';

interface QuizScreenProps {
  question: QuizQuestion;
  index: number;
  completed: number;
  score: number;
  maxScore: number;
  selected: number | null;
  onSelect: (index: number) => void;
  onNext: () => void;
  onHome: () => void;
}

export function QuizScreen({
  question,
  index,
  completed,
  score,
  maxScore,
  selected,
  onSelect,
  onNext,
  onHome,
}: QuizScreenProps) {
  const answered = selected !== null;
  const isCorrect = selected === question.correctIndex;
  const isLast = index === TOTAL_QUESTIONS - 1;
  const correctOption = question.options[question.correctIndex];
  const correctLetter = OPTION_LETTERS[question.correctIndex];
  const progress = (completed / TOTAL_QUESTIONS) * 100;

  return (
    <div className="screen screen--quiz">
      <header className="topbar topbar--quiz container">
        <Brand onClick={onHome} compact />
        <span className="topbar__context">UNIT 5 · DANGEROUS WEATHER</span>
        <div className="score-chip" aria-live="polite" aria-label={`Score ${score} out of ${maxScore}`}>
          <span className="score-chip__icon">
            <Icon name="star" size={16} />
          </span>
          <span className="score-chip__text">
            <span>SCORE</span>
            <strong key={score} className="score-chip__value">
              {score}
              <em> / {maxScore}</em>
            </strong>
          </span>
        </div>
      </header>

      <main className="quiz container">
        <div className="quiz-progress">
          <div className="quiz-progress__top">
            <span className="quiz-step">
              QUESTION <strong>{index + 1}</strong> OF {TOTAL_QUESTIONS}
            </span>
            <span className="quiz-progress__meta">
              {completed} OF {TOTAL_QUESTIONS} COMPLETE
            </span>
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={TOTAL_QUESTIONS}
            aria-valuenow={completed}
          >
            <span className="progress__fill" style={{ width: `${progress}%` }} />
            <span className="progress__ticks" aria-hidden="true">
              {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => (
                <i key={i} className={i < completed ? 'is-done' : undefined} />
              ))}
            </span>
          </div>
        </div>

        <div className="quiz-grid">
          <article className="question-card" key={question.id}>
            <header className="question-card__head">
              <div className="question-card__identity">
                <span className="question-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="question-icon-mobile" aria-hidden="true">
                  <QuestionArt kind={question.icon} />
                </span>
                <span className="category-chip">
                  <span className="category-chip__dot" />
                  {question.category}
                </span>
              </div>
              <span className="question-card__points">
                +10 <span>PTS</span>
              </span>
            </header>

            <h2 id="question-title" className="question-text">
              <Prompt text={question.prompt} />
            </h2>
            <p className="question-hint">Choose the best answer to complete the forecast.</p>

            <div className="options" role="group" aria-labelledby="question-title">
              {question.options.map((option, i) => {
                const state = !answered
                  ? ''
                  : i === question.correctIndex
                    ? 'is-correct'
                    : i === selected
                      ? 'is-wrong'
                      : 'is-muted';
                return (
                  <button
                    key={option}
                    type="button"
                    className={`option ${state} ${option.length > 34 ? 'option--long' : ''}`}
                    onClick={() => onSelect(i)}
                    disabled={answered}
                    aria-pressed={selected === i}
                    aria-label={`${OPTION_LETTERS[i]}. ${option}${
                      answered && i === question.correctIndex ? '. Correct answer.' : ''
                    }`}
                  >
                    <span className="option__letter">{OPTION_LETTERS[i]}</span>
                    <span className="option__text">{option}</span>
                    <span className="option__mark" aria-hidden="true">
                      {answered && i === question.correctIndex && <Icon name="check" size={16} />}
                      {answered && i === selected && i !== question.correctIndex && <Icon name="close" size={16} />}
                    </span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                className={`feedback ${isCorrect ? 'feedback--ok' : 'feedback--no'}`}
                role="status"
                aria-live="polite"
              >
                <span className="feedback__icon">
                  <Icon name={isCorrect ? 'check' : 'close'} size={20} />
                </span>
                <div className="feedback__content">
                  <strong>{isCorrect ? 'Excellent! Correct Answer!' : 'Not quite! Look at the correct answer.'}</strong>
                  <p>
                    {isCorrect ? (
                      'Your forecast is spot on. 10 points added to your score.'
                    ) : (
                      <>
                        The correct answer is <b>{correctLetter}</b> — {correctOption}.
                      </>
                    )}
                  </p>
                </div>
                {isCorrect && <span className="feedback__points">+10</span>}
              </div>
            )}

            {answered && (
              <ExplainCard question={question} isCorrect={isCorrect} selected={selected} />
            )}

            {answered && (
              <div className="quiz-actions">
                <button type="button" className="btn btn--ocean" onClick={onNext}>
                  {isLast ? 'VIEW RESULTS' : 'NEXT QUESTION'}
                  <Icon name="arrow" size={17} className="btn__arrow" />
                </button>
              </div>
            )}

            {answered && isCorrect && <Confetti />}
          </article>

          <aside className="weather-brief" aria-label="Weather brief">
            <div className="brief-card">
              <div className="brief-card__head">
                <span>WEATHER BRIEF</span>
                <span className="live-pill">
                  <i />
                  LIVE
                </span>
              </div>

              <div className={`brief-art brief-art--${question.icon}`}>
                <QuestionArt kind={question.icon} />
              </div>

              <div className="brief-card__meta">
                <span>CONDITIONS</span>
                <strong>{question.conditions}</strong>
              </div>

              <div className="brief-card__foot">
                <span>STORM TRACKER</span>
                <div className="tracker">
                  <i style={{ width: `${((index + 1) / TOTAL_QUESTIONS) * 100}%` }} />
                </div>
                <span>
                  {index + 1} / {TOTAL_QUESTIONS}
                </span>
              </div>
            </div>

            <div className="tip-card">
              <span className="tip-card__label">GRAMMAR FOCUS</span>
              <strong>{question.focus}</strong>
              <p className="tip-card__rule" dir="ltr">
                {question.rule}
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

/* ── Arabic explanation card ───────────────────────────────────────────── */

/** Latin grammar forms to highlight inside the Arabic sentences. */
const HIGHLIGHT =
  /(-est\b|-er\b|\bmost\b|\bmore\b|\bbetter\b|\bbest\b|\bone of the\b|\bnot as\b|\bthan\b)/gi;

function ArabicText({ text }: { text: string }) {
  const parts = text.split(HIGHLIGHT);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <b key={i} className="explain__hl" dir="ltr">
            {part}
          </b>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function ExplainCard({
  question,
  isCorrect,
  selected,
}: {
  question: QuizQuestion;
  isCorrect: boolean;
  selected: number | null;
}) {
  return (
    <section
      className={`explain ${isCorrect ? 'explain--ok' : 'explain--no'}`}
      dir="rtl"
      lang="ar"
      aria-live="polite"
    >
      <header className="explain__head">
        <span className="explain__badge" aria-hidden="true">
          <Icon name="book" size={17} />
        </span>
        <div>
          <span className="explain__kicker">ARABIC EXPLANATION</span>
          <h3>لماذا هذه الإجابة صحيحة؟</h3>
        </div>
      </header>

      <div className="explain__body">
        {question.explanation.map((line, i) => (
          <p key={i}>
            <ArabicText text={line} />
          </p>
        ))}
      </div>

      {selected !== null && !isCorrect && (
        <p className="explain__note">
          الإجابة التي اخترتها غير صحيحة، والصحيحة موضّحة باللون الأخضر في الأعلى.
        </p>
      )}

      <div className="explain__rule">
        <span className="explain__rule-label">GRAMMAR RULE</span>
        <strong dir="ltr">{question.rule}</strong>
      </div>
    </section>
  );
}

function Prompt({ text }: { text: string }) {
  const parts = text.split('______');
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <span className="question-blank">
              <span className="sr-only">blank</span>
            </span>
          )}
        </Fragment>
      ))}
    </>
  );
}
