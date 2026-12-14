import { useEffect, useState } from 'react';
import { Backdrop } from './Backdrop';
import type { ScreenKind } from './Backdrop';
import { HomeScreen } from './HomeScreen';
import { QuizScreen } from './QuizScreen';
import { ResultsScreen } from './ResultsScreen';
import { MAX_SCORE, POINTS_PER_QUESTION, QUESTIONS, TOTAL_QUESTIONS } from './questions';

type Screen = ScreenKind;

export function WeatherChallenge() {
  const [screen, setScreen] = useState<Screen>('home');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array<number | null>(TOTAL_QUESTIONS).fill(null),
  );

  const correctCount = answers.reduce<number>(
    (total, answer, i) => total + (answer === QUESTIONS[i].correctIndex ? 1 : 0),
    0,
  );
  const score = correctCount * POINTS_PER_QUESTION;
  const completed = answers.filter((answer) => answer !== null).length;
  const selected = answers[current] ?? null;

  useEffect(() => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  }, [screen, current]);

  const reset = () => {
    setAnswers(Array<number | null>(TOTAL_QUESTIONS).fill(null));
    setCurrent(0);
  };

  const startChallenge = () => {
    reset();
    setScreen('quiz');
  };

  const selectAnswer = (optionIndex: number) => {
    if (answers[current] !== null) return;
    setAnswers((previous) => {
      const next = [...previous];
      next[current] = optionIndex;
      return next;
    });
  };

  const nextQuestion = () => {
    if (answers[current] === null) return;
    if (current === TOTAL_QUESTIONS - 1) {
      setScreen('results');
      return;
    }
    setCurrent((index) => index + 1);
  };

  const playAgain = () => {
    reset();
    setScreen('quiz');
  };

  const goHome = () => {
    reset();
    setScreen('home');
  };

  return (
    <div className={`weather-app screen-${screen}`}>
      <Backdrop variant={screen} />

      {screen === 'home' && <HomeScreen onStart={startChallenge} />}

      {screen === 'quiz' && (
        <QuizScreen
          question={QUESTIONS[current]}
          index={current}
          completed={completed}
          score={score}
          maxScore={MAX_SCORE}
          selected={selected}
          onSelect={selectAnswer}
          onNext={nextQuestion}
          onHome={goHome}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen answers={answers} score={score} onPlayAgain={playAgain} onHome={goHome} />
      )}
    </div>
  );
}
