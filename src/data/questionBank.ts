/* eslint-disable */
/**
 * بنك الأسئلة — قواعد اللغة الإنجليزية (English Grammar)
 *   Present Perfect? لا: Comparative & Superlative — Unit 5: Dangerous Weather
 *
 * كل سؤال إنجليزي، وخياراته إنجليزية، والشرح بالعربية.
 * آخر سطر في الشرح يبدأ بـ «القاعدة:» ويُعرض في بطاقة القاعدة أسفل الشرح.
 * لا رسوم بيانية ولا خطوط أعداد — أسئلة نصية فقط.
 */
import type { Option, Question } from '../lib/types';

export { LESSONS } from '../lib/lessons';

const T = (text: string): Option => ({ kind: 'text', text });

export const QUESTION_BANK: Question[] = [
  {
    lesson: 0,
    body: 'Today is ______ than yesterday.',
    options: [T('cold'), T('colder'), T('coldest'), T('more cold')],
    correctIndex: 1,
    explanation:
      'لأن كلمة cold صفة قصيرة، وعندما نقارن بين شيئين نضيف لها -er لتصبح colder.\nوكلمة than تُستخدم هنا للدلالة على المقارنة بين اليوم والأمس.\nالقاعدة: Short adjectives + er = Comparative.',
  },
  {
    lesson: 1,
    body: 'This is the ______ storm of the year.',
    options: [T('dangerous'), T('more dangerous'), T('most dangerous'), T('dangerouser')],
    correctIndex: 2,
    explanation:
      'لأن الجملة تتحدث عن العاصفة الأخطر خلال السنة، أي نقارنها بجميع العواصف الأخرى.\nكلمة dangerous صفة طويلة، لذلك نستخدم most قبلها عند التفضيل.\nالقاعدة: Long adjectives use most for superlatives.',
  },
  {
    lesson: 2,
    body: 'The wind is blowing ______ than before.',
    options: [T('strongly'), T('more strongly'), T('most strongly'), T('strong')],
    correctIndex: 1,
    explanation:
      'لأن strongly تصف طريقة هبوب الرياح، ولذلك فهي ظرف (Adverb).\nوعندما نقارن بين طريقة حدوث الفعل نستخدم more قبل معظم الظروف المنتهية بـ -ly.\nالقاعدة: More + adverb ending in -ly.',
  },
  {
    lesson: 0,
    body: 'Which sentence is correct?',
    options: [
      T('This mountain is more high than that one.'),
      T('This mountain is highest than that one.'),
      T('This mountain is higher than that one.'),
      T('This mountain is the higher.'),
    ],
    correctIndex: 2,
    explanation:
      'لأن high صفة قصيرة، وعند المقارنة بين جبلين نضيف -er لتصبح higher.\nولا نستخدم more مع هذه الصفة القصيرة في هذه الحالة.\nالقاعدة: Short adjectives + er = Comparative.',
  },
  {
    lesson: 3,
    body: 'The weather forecast today is ______ than yesterday.',
    options: [T('good'), T('best'), T('better'), T('more good')],
    correctIndex: 2,
    explanation:
      'لأن good صفة غير منتظمة (Irregular Adjective)، ولا نضيف لها -er ولا نستخدم معها more.\nبل تتغير إلى better عند المقارنة.\nالقاعدة: Good → Better → Best.',
  },
  {
    lesson: 1,
    body: 'Of all the cities, this one has the ______ temperatures.',
    options: [T('high'), T('higher'), T('highest'), T('more high')],
    correctIndex: 2,
    explanation:
      'لأن الجملة تقارن هذه المدينة بجميع المدن الأخرى، ولذلك نستخدم صيغة التفضيل.\nوكلمة high صفة قصيرة، فنضيف إليها -est لتصبح highest.\nالقاعدة: Short adjectives + est = Superlative.',
  },
  {
    lesson: 2,
    body: 'The rain is falling ______ than it did this morning.',
    options: [T('more heavily'), T('most heavily'), T('heavy'), T('heaviest')],
    correctIndex: 0,
    explanation:
      'لأن heavily تصف طريقة سقوط المطر، فهي ظرف (Adverb).\nوعند المقارنة بين طريقة سقوط المطر الآن وفي الصباح نستخدم more قبل الظرف heavily.\nالقاعدة: More + adverb ending in -ly.',
  },
  {
    lesson: 4,
    body: 'This storm is not ______ as the last storm.',
    options: [T('violent'), T('more violent'), T('most violent'), T('violently')],
    correctIndex: 0,
    explanation:
      'لأن تركيب not as … as يحتاج الصفة بصيغتها الأصلية، دون إضافة -er أو -est ودون استخدام more.\nوكلمة violent صفة تصف العاصفة.\nالقاعدة: Not as + adjective + as.',
  },
  {
    lesson: 2,
    body: 'The emergency team worked ______ than before.',
    options: [T('hard'), T('harder'), T('hardest'), T('more hard')],
    correctIndex: 1,
    explanation:
      'لأن hard هنا تصف طريقة عمل فريق الطوارئ، فهي ظرف (Adverb).\nوكلمة hard من الظروف غير المنتهية بـ -ly التي تتبع طريقة مقارنة الصفات القصيرة، لذلك نضيف -er.\nالقاعدة: Hard → Harder → Hardest.',
  },
  {
    lesson: 5,
    body: 'Mount Everest is one of the ______ mountains in the world.',
    options: [T('higher'), T('most high'), T('highest'), T('more high')],
    correctIndex: 2,
    explanation:
      'لأن الجملة تستخدم التركيب one of the، وبعده نستخدم صيغة التفضيل.\nوكلمة high صفة قصيرة، لذلك نضيف إليها -est لتصبح highest.\nالقاعدة: One of the + superlative adjective + plural noun.',
  },
];
