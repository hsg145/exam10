import type { CSSProperties } from 'react';
import { Brand, Icon } from './icons';
import { Confetti } from './Confetti';
import { getResultInfo, MAX_SCORE, QUESTIONS, TOTAL_QUESTIONS } from './questions';

interface ResultsScreenProps {
  answers: (number | null)[];
  score: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

type RingStyle = CSSProperties & {
  '--target': number;
};

export function ResultsScreen({ answers, score, onPlayAgain, onHome }: ResultsScreenProps) {
  const correct = answers.filter((answer, i) => answer === QUESTIONS[i].correctIndex).length;
  const incorrect = TOTAL_QUESTIONS - correct;
  const percentage = Math.round((score / MAX_SCORE) * 100);
  const result = getResultInfo(score);

  return (
    <div className="screen screen--results">
      <header className="topbar container">
        <Brand />
        <div className="topbar__meta">
          <span className="meta-pill">
            <span className="meta-pill__dot" />
            UNIT 5 · DANGEROUS WEATHER
          </span>
          <span className="meta-pill">
            <span className="meta-pill__dot meta-pill__dot--yellow" />
            PERIOD 2 · ENGLISH GRAMMAR
          </span>
        </div>
      </header>

      <main className="results-wrap container">
        <section className={`results-card results-card--${result.tone}`} aria-labelledby="results-title">
          <span className="results-eyebrow">FORECAST COMPLETE · UNIT 5</span>
          <h1 id="results-title">CHALLENGE COMPLETED!</h1>
          <p className="results-sub">You made it through the storm. Here is your final forecast.</p>

          <div className="results-main">
            <div className="score-ring">
              <svg viewBox="0 0 240 240" role="img" aria-label={`Final score ${score} out of ${MAX_SCORE}`}>
                <defs>
                  <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#42B9D5" />
                    <stop offset="0.55" stopColor="#20B486" />
                    <stop offset="1" stopColor="#FFC857" />
                  </linearGradient>
                </defs>
                <circle className="score-ring__track" cx="120" cy="120" r="104" />
                <circle
                  className="score-ring__bar"
                  cx="120"
                  cy="120"
                  r="104"
                  pathLength={100}
                  strokeDasharray="100"
                  style={{ '--target': 100 - percentage } as RingStyle}
                />
              </svg>
              <div className="score-ring__center">
                <span className="score-ring__label">FINAL SCORE</span>
                <strong>{score}</strong>
                <span className="score-ring__max">OUT OF {MAX_SCORE}</span>
              </div>
            </div>

            <div className="results-stats">
              <div className="stat stat--ok">
                <span className="stat__icon">
                  <Icon name="check" size={17} />
                </span>
                <div>
                  <span>CORRECT</span>
                  <strong>
                    {correct} <em>/ {TOTAL_QUESTIONS}</em>
                  </strong>
                </div>
              </div>
              <div className="stat stat--no">
                <span className="stat__icon">
                  <Icon name="close" size={16} />
                </span>
                <div>
                  <span>INCORRECT</span>
                  <strong>
                    {incorrect} <em>/ {TOTAL_QUESTIONS}</em>
                  </strong>
                </div>
              </div>
              <div className="stat stat--pct">
                <span className="stat__icon">
                  <Icon name="target" size={17} />
                </span>
                <div>
                  <span>PERCENTAGE</span>
                  <strong>{percentage}%</strong>
                </div>
              </div>
            </div>
          </div>

          <div className={`result-message result-message--${result.tone}`}>
            <span className="result-message__icon">
              <Icon name={result.icon} size={24} />
            </span>
            <div>
              <span>YOUR RESULT</span>
              <strong>{result.message}</strong>
            </div>
          </div>

          <div className="answer-map">
            <div className="answer-map__head">
              <span>ANSWER MAP</span>
              <div className="answer-map__key">
                <span>
                  <i className="is-ok" />
                  Correct
                </span>
                <span>
                  <i className="is-no" />
                  Review
                </span>
              </div>
            </div>
            <div className="answer-map__dots">
              {answers.map((answer, i) => (
                <span
                  key={i}
                  className={answer === QUESTIONS[i].correctIndex ? 'is-ok' : 'is-no'}
                  title={`Question ${i + 1}: ${answer === QUESTIONS[i].correctIndex ? 'Correct' : 'Incorrect'}`}
                >
                  {i + 1}
                </span>
              ))}
            </div>
          </div>

          <div className="results-actions">
            <button type="button" className="btn btn--primary" onClick={onPlayAgain}>
              <Icon name="replay" size={17} />
              PLAY AGAIN
            </button>
            <button type="button" className="btn btn--ghost" onClick={onHome}>
              <Icon name="home" size={17} />
              BACK TO HOME
            </button>
          </div>

          {score >= 70 && <Confetti />}
        </section>
      </main>

      <footer className="home-foot container">
        <span>UNIT 5 · DANGEROUS WEATHER</span>
        <span>GRADE 7 · ENGLISH · PERIOD 2</span>
      </footer>
    </div>
  );
}
