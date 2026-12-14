export type WeatherIconKind =
  | 'cold'
  | 'storm'
  | 'wind'
  | 'mountain'
  | 'forecast'
  | 'heat'
  | 'rain'
  | 'rescue'
  | 'everest';

export interface QuizQuestion {
  id: number;
  category: string;
  prompt: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  icon: WeatherIconKind;
  conditions: string;
  focus: string;
  /** Arabic explanation, one entry per paragraph (shown after answering). */
  explanation: readonly string[];
  /** The English grammar rule behind the answer. */
  rule: string;
}

export const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Comparatives',
    prompt: 'Today is ______ than yesterday.',
    options: ['cold', 'colder', 'coldest', 'more cold'],
    correctIndex: 1,
    icon: 'cold',
    conditions: 'COLD FRONT · -3°C',
    focus: 'Comparative adjectives',
    explanation: [
      'لأن كلمة cold صفة قصيرة، وعندما نقارن بين شيئين نضيف لها -er لتصبح colder.',
      'وكلمة than تُستخدم هنا للدلالة على المقارنة بين اليوم والأمس.',
    ],
    rule: 'Short adjectives + er = Comparative.',
  },
  {
    id: 2,
    category: 'Superlatives',
    prompt: 'This is the ______ storm of the year.',
    options: ['dangerous', 'more dangerous', 'most dangerous', 'dangerouser'],
    correctIndex: 2,
    icon: 'storm',
    conditions: 'SEVERE STORM · LEVEL 4',
    focus: 'Superlative adjectives',
    explanation: [
      'لأن الجملة تتحدث عن العاصفة الأخطر خلال السنة، أي نقارنها بجميع العواصف الأخرى.',
      'كلمة dangerous صفة طويلة، لذلك نستخدم most قبلها عند التفضيل.',
    ],
    rule: 'Long adjectives use most for superlatives.',
  },
  {
    id: 3,
    category: 'Adverbs',
    prompt: 'The wind is blowing ______ than before.',
    options: ['strongly', 'more strongly', 'most strongly', 'strong'],
    correctIndex: 1,
    icon: 'wind',
    conditions: 'GALE WINDS · 74 KM/H',
    focus: 'Comparative adverbs',
    explanation: [
      'لأن strongly تصف طريقة هبوب الرياح، ولذلك فهي ظرف (Adverb).',
      'وعندما نقارن بين طريقة حدوث الفعل نستخدم more قبل معظم الظروف المنتهية بـ -ly.',
    ],
    rule: 'More + adverb ending in -ly.',
  },
  {
    id: 4,
    category: 'Sentence Check',
    prompt: 'Which sentence is correct?',
    options: [
      'This mountain is more high than that one.',
      'This mountain is highest than that one.',
      'This mountain is higher than that one.',
      'This mountain is the higher.',
    ],
    correctIndex: 2,
    icon: 'mountain',
    conditions: 'ALPINE RIDGE · 3,200 M',
    focus: 'Sentence accuracy',
    explanation: [
      'لأن high صفة قصيرة، وعند المقارنة بين جبلين نضيف -er لتصبح higher.',
      'ولا نستخدم more مع هذه الصفة القصيرة في هذه الحالة.',
    ],
    rule: 'Short adjectives + er = Comparative.',
  },
  {
    id: 5,
    category: 'Irregular Forms',
    prompt: 'The weather forecast today is ______ than yesterday.',
    options: ['good', 'best', 'better', 'more good'],
    correctIndex: 2,
    icon: 'forecast',
    conditions: 'FORECAST DESK · 07:00',
    focus: 'Irregular comparatives',
    explanation: [
      'لأن good صفة غير منتظمة (Irregular Adjective)، ولا نضيف لها -er ولا نستخدم معها more.',
      'بل تتغير إلى better عند المقارنة.',
    ],
    rule: 'Good → Better → Best.',
  },
  {
    id: 6,
    category: 'Superlatives',
    prompt: 'Of all the cities, this one has the ______ temperatures.',
    options: ['high', 'higher', 'highest', 'more high'],
    correctIndex: 2,
    icon: 'heat',
    conditions: 'CITY HEAT INDEX · 38°C',
    focus: 'Superlative adjectives',
    explanation: [
      'لأن الجملة تقارن هذه المدينة بجميع المدن الأخرى، ولذلك نستخدم صيغة التفضيل.',
      'وكلمة high صفة قصيرة، فنضيف إليها -est لتصبح highest.',
    ],
    rule: 'Short adjectives + est = Superlative.',
  },
  {
    id: 7,
    category: 'Adverbs',
    prompt: 'The rain is falling ______ than it did this morning.',
    options: ['more heavily', 'most heavily', 'heavy', 'heaviest'],
    correctIndex: 0,
    icon: 'rain',
    conditions: 'HEAVY RAIN · 42 MM',
    focus: 'Comparative adverbs',
    explanation: [
      'لأن heavily تصف طريقة سقوط المطر، فهي ظرف (Adverb).',
      'وعند المقارنة بين طريقة سقوط المطر الآن وفي الصباح نستخدم more قبل الظرف heavily.',
    ],
    rule: 'More + adverb ending in -ly.',
  },
  {
    id: 8,
    category: 'As … as',
    prompt: 'This storm is not ______ as the last storm.',
    options: ['violent', 'more violent', 'most violent', 'violently'],
    correctIndex: 0,
    icon: 'storm',
    conditions: 'STORM WARNING · LEVEL 3',
    focus: 'As … as structure',
    explanation: [
      'لأن تركيب not as … as يحتاج الصفة بصيغتها الأصلية، دون إضافة -er أو -est ودون استخدام more.',
      'وكلمة violent صفة تصف العاصفة.',
    ],
    rule: 'Not as + adjective + as.',
  },
  {
    id: 9,
    category: 'Adverbs',
    prompt: 'The emergency team worked ______ than before.',
    options: ['hard', 'harder', 'hardest', 'more hard'],
    correctIndex: 1,
    icon: 'rescue',
    conditions: 'NIGHT SHIFT · EMERGENCY TEAM',
    focus: 'Comparative adverbs',
    explanation: [
      'لأن hard هنا تصف طريقة عمل فريق الطوارئ، فهي ظرف (Adverb).',
      'وكلمة hard من الظروف غير المنتهية بـ -ly التي تتبع طريقة مقارنة الصفات القصيرة، لذلك نضيف -er.',
    ],
    rule: 'Hard → Harder → Hardest.',
  },
  {
    id: 10,
    category: 'Superlatives',
    prompt: 'Mount Everest is one of the ______ mountains in the world.',
    options: ['higher', 'most high', 'highest', 'more high'],
    correctIndex: 2,
    icon: 'everest',
    conditions: 'MOUNT EVEREST · 8,849 M',
    focus: 'Superlative adjectives',
    explanation: [
      'لأن الجملة تستخدم التركيب one of the، وبعده نستخدم صيغة التفضيل.',
      'وكلمة high صفة قصيرة، لذلك نضيف إليها -est لتصبح highest.',
    ],
    rule: 'One of the + superlative adjective + plural noun.',
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;
export const POINTS_PER_QUESTION = 10;
export const MAX_SCORE = TOTAL_QUESTIONS * POINTS_PER_QUESTION;

export type ResultTone = 'outstanding' | 'great' | 'good' | 'keep';

export interface ResultInfo {
  message: string;
  tone: ResultTone;
  icon: 'trophy' | 'star' | 'cloud' | 'book';
}

export function getResultInfo(score: number): ResultInfo {
  if (score >= 90) {
    return {
      message: "OUTSTANDING! You're an English Champion!",
      tone: 'outstanding',
      icon: 'trophy',
    };
  }
  if (score >= 70) {
    return {
      message: 'GREAT JOB! You have excellent grammar skills!',
      tone: 'great',
      icon: 'star',
    };
  }
  if (score >= 50) {
    return {
      message: 'GOOD EFFORT! Keep practicing!',
      tone: 'good',
      icon: 'cloud',
    };
  }
  return {
    message: 'KEEP LEARNING! Every challenge makes you better!',
    tone: 'keep',
    icon: 'book',
  };
}
