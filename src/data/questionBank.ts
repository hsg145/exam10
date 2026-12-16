/* eslint-disable */
/**
 * بنك الأسئلة — قواعد اللغة الإنجليزية (English Grammar)
 *   Unit 4 – Emergency! · Period 7 · Page 54 — Adverbs
 *
 * كل سؤال إنجليزي، وخياراته إنجليزية، والشرح بالعربية.
 * صيغة الشرح المقروءة آلياً:
 *   السبب: …            (سطر أو أكثر)
 *   الفكرة: …           (اختياري)
 *   القاعدة: …          (قاعدة الدرس)
 *   لماذا البقية خطأ:   (يتبعها أسطر تبدأ بـ «-»)
 * الأسئلة نصية فقط، بلا رسوم بيانية.
 */
import type { Option, Question } from '../lib/types';

export { LESSONS } from '../lib/lessons';

const T = (text: string): Option => ({ kind: 'text', text });

export const QUESTION_BANK: Question[] = [
  {
    lesson: 1,
    body: 'The firefighters worked ______ to rescue the people trapped inside the building.',
    options: [T('efficient'), T('efficiently'), T('efficiency'), T('more efficient')],
    correctIndex: 1,
    explanation:
      'السبب: الكلمة المطلوبة تصف طريقة عمل رجال الإطفاء، أي تصف الفعل worked، والظرف المناسب هو efficiently.\nالفكرة: الصفة تصف الاسم، أما الظرف فيصف الفعل ويجيب عن السؤال How؟\nالقاعدة: Adjective + ly = Adverb — efficient → efficiently.\nلماذا البقية خطأ:\n- A) efficient: صفة تصف الاسم، ولا تصف الفعل worked.\n- C) efficiency: اسم بمعنى «الكفاءة».\n- D) more efficient: صيغة مقارنة لصفة، والجملة لا تقارن بين شخصين.',
  },
  {
    lesson: 1,
    body: 'The children listened ______ when the teacher explained the safety rules.',
    options: [T('silent'), T('silence'), T('silently'), T('silenter')],
    correctIndex: 2,
    explanation:
      'السبب: silently تصف الفعل listened وتبيّن كيف استمع الأطفال، أي بهدوء وبصمت.\nالفكرة: نضيف ly إلى الصفة silent لتصبح ظرفاً يصف الفعل.\nالقاعدة: silent + ly = silently.\nلماذا البقية خطأ:\n- A) silent: صفة تصف الاسم ولا تصف الفعل.\n- B) silence: اسم بمعنى «الصمت».\n- D) silenter: صيغة غير قياسية في الإنجليزية.',
  },
  {
    lesson: 4,
    body: 'Which sentence is grammatically correct?',
    options: [
      T('The paramedic carefully examined the injured man.'),
      T('The paramedic examined carefully the injured man.'),
      T('The paramedic careful examined the injured man.'),
      T('The paramedic examined the injured carefully man.'),
    ],
    correctIndex: 0,
    explanation:
      'السبب: الظرف carefully يصف الفعل examined، ووضعه قبل الفعل مباشرة يؤكد طريقة الفحص ويُبقي الفعل والمفعول به مترابطين.\nالفكرة: الظرف لا يُقحم بين الفعل والمفعول به، ولا يدخل داخل المفعول نفسه.\nالقاعدة: Subject + Adverb + Verb + Object.\nلماذا البقية خطأ:\n- B) examined carefully the injured man: وضع الظرف بين الفعل والمفعول به يفصل بينهما.\n- C) careful: صفة وليست ظرفاً.\n- D) the injured carefully man: الظرف وُضع داخل المفعول به، وهذا خطأ.',
  },
  {
    lesson: 5,
    body: 'The rescue operation was ______ successful, and everyone was saved.',
    options: [T('extreme'), T('extremely'), T('extremity'), T('extremest')],
    correctIndex: 1,
    explanation:
      'السبب: extremely تصف الصفة successful وتقوّي معناها، ولا تصف الفعل في هذه الجملة.\nالفكرة: الظروف لا تصف الأفعال فقط؛ بل يمكن أن تصف الصفات أيضاً.\nالقاعدة: Adverb + Adjective — extremely successful.\nلماذا البقية خطأ:\n- A) extreme: صفة، ولا يمكن أن تصف صفة أخرى هنا.\n- C) extremity: اسم بمعنى «الطرف» أو «الحالة القصوى».\n- D) extremest: صيغة تفضيل غير مناسبة في هذا التركيب.',
  },
  {
    lesson: 5,
    body: '______, the emergency team arrived before the fire spread to the next building.',
    options: [T('Lucky'), T('Luck'), T('Luckily'), T('Luckiest')],
    correctIndex: 2,
    explanation:
      'السبب: الظرف في بداية الجملة يصف الجملة كلها ويعبّر عن موقف المتحدث: لحسن الحظ وصل الفريق.\nالفكرة: ظرف الجملة يأتي أولاً، وتتبعه فاصلة، ثم بقية الجملة.\nالقاعدة: Sentence adverb + comma — Luckily, …\nلماذا البقية خطأ:\n- A) Lucky: صفة تصف الاسم.\n- B) Luck: اسم بمعنى «الحظ».\n- D) Luckiest: صيغة تفضيل لصفة.',
  },
  {
    lesson: 3,
    body: 'Although the road was crowded, the ambulance moved ______ towards the hospital.',
    options: [T('fastly'), T('fasterly'), T('fast'), T('fastness')],
    correctIndex: 2,
    explanation:
      'السبب: fast ظرف شاذ (Irregular Adverb) لا نضيف له ly؛ فهو نفسه صفة وظرف، ويصف هنا الفعل moved.\nالفكرة: بعض الظروف لا تتغير صيغتها، ومنها fast وhard وlate وearly.\nالقاعدة: Irregular adverbs: fast → fast (no -ly).\nلماذا البقية خطأ:\n- A) fastly: غير صحيحة في الإنجليزية القياسية.\n- B) fasterly: غير صحيحة.\n- D) fastness: اسم وليس ظرفاً.',
  },
  {
    lesson: 2,
    body: 'The villagers ______ welcomed the family whose house had been damaged.',
    options: [T('happyly'), T('happily'), T('happly'), T('happyful')],
    correctIndex: 1,
    explanation:
      'السبب: happily تصف طريقة استقبال القرويين للأسرة، أي تصف الفعل welcomed.\nالفكرة: عندما تنتهي الصفة بـ y وقبلها حرف ساكن، نحوّل y إلى i ثم نضيف ly.\nالقاعدة: y → ily — happy → happily · lucky → luckily.\nلماذا البقية خطأ:\n- A) happyly: لم نحوّل y إلى i قبل إضافة ly.\n- C) happly: حذفنا y دون تعويضها بـ i.\n- D) happyful: ليست ظرفاً ولا صيغة قياسية.',
  },
  {
    lesson: 1,
    body: 'The nurse spoke ______ to the frightened child to make him feel safe.',
    options: [T('gentle'), T('gentleness'), T('gently'), T('gentler')],
    correctIndex: 2,
    explanation:
      'السبب: gently تصف طريقة تحدث الممرضة، أي تصف الفعل spoke.\nالفكرة: الصفة gentle تنتهي بـ e، ونحذفها قبل إضافة ly.\nالقاعدة: gentle + ly = gently (نحذف e النهائية).\nلماذا البقية خطأ:\n- A) gentle: صفة تصف الاسم.\n- B) gentleness: اسم بمعنى «اللطف».\n- D) gentler: صيغة مقارنة لصفة.',
  },
  {
    lesson: 4,
    body: 'Choose the sentence in which the adverb is correctly placed to emphasize the action before a long object.',
    options: [
      T('The rescue workers moved quickly the heavy equipment into the building.'),
      T('The rescue workers quickly moved the heavy equipment into the building.'),
      T('The rescue workers quick moved the heavy equipment into the building.'),
      T('The rescue workers moved the heavy quickly equipment into the building.'),
    ],
    correctIndex: 1,
    explanation:
      'السبب: عندما يكون المفعول به طويلاً، نضع الظرف قبل الفعل الرئيسي quickly moved لتأكيد الطريقة من دون فصل الفعل عن مفعوله.\nالفكرة: الظرف قبل الفعل يلفت الانتباه إلى سرعة الاستجابة، وهذا هو المطلوب في السؤال.\nالقاعدة: Adverb before the main verb for emphasis — Subject + Adverb + Verb + long object.\nلماذا البقية خطأ:\n- A) moved quickly the heavy equipment: تركيب غير طبيعي، والظرف يفصل الفعل عن مفعوله الطويل.\n- C) quick: صفة وليست ظرفاً.\n- D) the heavy quickly equipment: الظرف وُضع داخل المفعول به.',
  },
  {
    lesson: 0,
    body: 'The driver checked the ambulance ______ before starting the journey.',
    options: [T('careful'), T('carefully'), T('care'), T('more careful')],
    correctIndex: 1,
    explanation:
      'السبب: carefully تصف الفعل checked وتبيّن كيف فحص السائق سيارة الإسعاف.\nالفكرة: الظرف يصف الفعل ويأتي بعد المفعول به في هذا التركيب.\nالقاعدة: careful + ly = carefully — Verb + Object + Adverb.\nلماذا البقية خطأ:\n- A) careful: صفة تصف الاسم.\n- C) care: اسم أو فعل، وليس ظرفاً.\n- D) more careful: صيغة مقارنة لصفة.',
  },
];
