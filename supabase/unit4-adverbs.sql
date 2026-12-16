/* ???????????????????????????????????????????????????????????????????????????
   Unit 4 ? Emergency! ? Period 7 ? Page 54 ? Adverbs
   Standalone seed/migration for an existing database. Safe to re-run.
   Uses the six lesson slots already allowed by public.questions.
   ??????????????????????????????????????????????????????????????????????????? */

/* ══════════════════  seed: Unit 4 · Period 7 — Adverbs (10 questions)  ══════════════════ */

/* Replaces the previous grammar bank. Safe to re-run: legacy rows from the
   old bank are removed, the ten questions are updated in place when their
   body already exists, and missing ones are inserted. */
do $$
declare
  v_bank jsonb := $bank$[
    {
      "lesson": 1,
      "position": 0,
      "body": "The firefighters worked ______ to rescue the people trapped inside the building.",
      "options": [{"kind":"text","text":"efficient"},{"kind":"text","text":"efficiently"},{"kind":"text","text":"efficiency"},{"kind":"text","text":"more efficient"}],
      "correct_index": 1,
      "explanation": "السبب: الكلمة المطلوبة تصف طريقة عمل رجال الإطفاء، أي تصف الفعل worked، والظرف المناسب هو efficiently.\nالفكرة: الصفة تصف الاسم، أما الظرف فيصف الفعل ويجيب عن السؤال How؟\nالقاعدة: Adjective + ly = Adverb — efficient → efficiently.\nلماذا البقية خطأ:\n- A) efficient: صفة تصف الاسم، ولا تصف الفعل worked.\n- C) efficiency: اسم بمعنى «الكفاءة».\n- D) more efficient: صيغة مقارنة لصفة، والجملة لا تقارن بين شخصين."
    },
    {
      "lesson": 1,
      "position": 1,
      "body": "The children listened ______ when the teacher explained the safety rules.",
      "options": [{"kind":"text","text":"silent"},{"kind":"text","text":"silence"},{"kind":"text","text":"silently"},{"kind":"text","text":"silenter"}],
      "correct_index": 2,
      "explanation": "السبب: silently تصف الفعل listened وتبيّن كيف استمع الأطفال، أي بهدوء وبصمت.\nالفكرة: نضيف ly إلى الصفة silent لتصبح ظرفاً يصف الفعل.\nالقاعدة: silent + ly = silently.\nلماذا البقية خطأ:\n- A) silent: صفة تصف الاسم ولا تصف الفعل.\n- B) silence: اسم بمعنى «الصمت».\n- D) silenter: صيغة غير قياسية في الإنجليزية."
    },
    {
      "lesson": 4,
      "position": 2,
      "body": "Which sentence is grammatically correct?",
      "options": [{"kind":"text","text":"The paramedic carefully examined the injured man."},{"kind":"text","text":"The paramedic examined carefully the injured man."},{"kind":"text","text":"The paramedic careful examined the injured man."},{"kind":"text","text":"The paramedic examined the injured carefully man."}],
      "correct_index": 0,
      "explanation": "السبب: الظرف carefully يصف الفعل examined، ووضعه قبل الفعل مباشرة يؤكد طريقة الفحص ويُبقي الفعل والمفعول به مترابطين.\nالفكرة: الظرف لا يُقحم بين الفعل والمفعول به، ولا يدخل داخل المفعول نفسه.\nالقاعدة: Subject + Adverb + Verb + Object.\nلماذا البقية خطأ:\n- B) examined carefully the injured man: وضع الظرف بين الفعل والمفعول به يفصل بينهما.\n- C) careful: صفة وليست ظرفاً.\n- D) the injured carefully man: الظرف وُضع داخل المفعول به، وهذا خطأ."
    },
    {
      "lesson": 5,
      "position": 3,
      "body": "The rescue operation was ______ successful, and everyone was saved.",
      "options": [{"kind":"text","text":"extreme"},{"kind":"text","text":"extremely"},{"kind":"text","text":"extremity"},{"kind":"text","text":"extremest"}],
      "correct_index": 1,
      "explanation": "السبب: extremely تصف الصفة successful وتقوّي معناها، ولا تصف الفعل في هذه الجملة.\nالفكرة: الظروف لا تصف الأفعال فقط؛ بل يمكن أن تصف الصفات أيضاً.\nالقاعدة: Adverb + Adjective — extremely successful.\nلماذا البقية خطأ:\n- A) extreme: صفة، ولا يمكن أن تصف صفة أخرى هنا.\n- C) extremity: اسم بمعنى «الطرف» أو «الحالة القصوى».\n- D) extremest: صيغة تفضيل غير مناسبة في هذا التركيب."
    },
    {
      "lesson": 5,
      "position": 4,
      "body": "______, the emergency team arrived before the fire spread to the next building.",
      "options": [{"kind":"text","text":"Lucky"},{"kind":"text","text":"Luck"},{"kind":"text","text":"Luckily"},{"kind":"text","text":"Luckiest"}],
      "correct_index": 2,
      "explanation": "السبب: الظرف في بداية الجملة يصف الجملة كلها ويعبّر عن موقف المتحدث: لحسن الحظ وصل الفريق.\nالفكرة: ظرف الجملة يأتي أولاً، وتتبعه فاصلة، ثم بقية الجملة.\nالقاعدة: Sentence adverb + comma — Luckily, …\nلماذا البقية خطأ:\n- A) Lucky: صفة تصف الاسم.\n- B) Luck: اسم بمعنى «الحظ».\n- D) Luckiest: صيغة تفضيل لصفة."
    },
    {
      "lesson": 3,
      "position": 5,
      "body": "Although the road was crowded, the ambulance moved ______ towards the hospital.",
      "options": [{"kind":"text","text":"fastly"},{"kind":"text","text":"fasterly"},{"kind":"text","text":"fast"},{"kind":"text","text":"fastness"}],
      "correct_index": 2,
      "explanation": "السبب: fast ظرف شاذ (Irregular Adverb) لا نضيف له ly؛ فهو نفسه صفة وظرف، ويصف هنا الفعل moved.\nالفكرة: بعض الظروف لا تتغير صيغتها، ومنها fast وhard وlate وearly.\nالقاعدة: Irregular adverbs: fast → fast (no -ly).\nلماذا البقية خطأ:\n- A) fastly: غير صحيحة في الإنجليزية القياسية.\n- B) fasterly: غير صحيحة.\n- D) fastness: اسم وليس ظرفاً."
    },
    {
      "lesson": 2,
      "position": 6,
      "body": "The villagers ______ welcomed the family whose house had been damaged.",
      "options": [{"kind":"text","text":"happyly"},{"kind":"text","text":"happily"},{"kind":"text","text":"happly"},{"kind":"text","text":"happyful"}],
      "correct_index": 1,
      "explanation": "السبب: happily تصف طريقة استقبال القرويين للأسرة، أي تصف الفعل welcomed.\nالفكرة: عندما تنتهي الصفة بـ y وقبلها حرف ساكن، نحوّل y إلى i ثم نضيف ly.\nالقاعدة: y → ily — happy → happily · lucky → luckily.\nلماذا البقية خطأ:\n- A) happyly: لم نحوّل y إلى i قبل إضافة ly.\n- C) happly: حذفنا y دون تعويضها بـ i.\n- D) happyful: ليست ظرفاً ولا صيغة قياسية."
    },
    {
      "lesson": 1,
      "position": 7,
      "body": "The nurse spoke ______ to the frightened child to make him feel safe.",
      "options": [{"kind":"text","text":"gentle"},{"kind":"text","text":"gentleness"},{"kind":"text","text":"gently"},{"kind":"text","text":"gentler"}],
      "correct_index": 2,
      "explanation": "السبب: gently تصف طريقة تحدث الممرضة، أي تصف الفعل spoke.\nالفكرة: الصفة gentle تنتهي بـ e، ونحذفها قبل إضافة ly.\nالقاعدة: gentle + ly = gently (نحذف e النهائية).\nلماذا البقية خطأ:\n- A) gentle: صفة تصف الاسم.\n- B) gentleness: اسم بمعنى «اللطف».\n- D) gentler: صيغة مقارنة لصفة."
    },
    {
      "lesson": 4,
      "position": 8,
      "body": "Choose the sentence in which the adverb is correctly placed to emphasize the action before a long object.",
      "options": [{"kind":"text","text":"The rescue workers moved quickly the heavy equipment into the building."},{"kind":"text","text":"The rescue workers quickly moved the heavy equipment into the building."},{"kind":"text","text":"The rescue workers quick moved the heavy equipment into the building."},{"kind":"text","text":"The rescue workers moved the heavy quickly equipment into the building."}],
      "correct_index": 1,
      "explanation": "السبب: عندما يكون المفعول به طويلاً، نضع الظرف قبل الفعل الرئيسي quickly moved لتأكيد الطريقة من دون فصل الفعل عن مفعوله.\nالفكرة: الظرف قبل الفعل يلفت الانتباه إلى سرعة الاستجابة، وهذا هو المطلوب في السؤال.\nالقاعدة: Adverb before the main verb for emphasis — Subject + Adverb + Verb + long object.\nلماذا البقية خطأ:\n- A) moved quickly the heavy equipment: تركيب غير طبيعي، والظرف يفصل الفعل عن مفعوله الطويل.\n- C) quick: صفة وليست ظرفاً.\n- D) the heavy quickly equipment: الظرف وُضع داخل المفعول به."
    },
    {
      "lesson": 0,
      "position": 9,
      "body": "The driver checked the ambulance ______ before starting the journey.",
      "options": [{"kind":"text","text":"careful"},{"kind":"text","text":"carefully"},{"kind":"text","text":"care"},{"kind":"text","text":"more careful"}],
      "correct_index": 1,
      "explanation": "السبب: carefully تصف الفعل checked وتبيّن كيف فحص السائق سيارة الإسعاف.\nالفكرة: الظرف يصف الفعل ويأتي بعد المفعول به في هذا التركيب.\nالقاعدة: careful + ly = carefully — Verb + Object + Adverb.\nلماذا البقية خطأ:\n- A) careful: صفة تصف الاسم.\n- C) care: اسم أو فعل، وليس ظرفاً.\n- D) more careful: صيغة مقارنة لصفة."
    }
  ]$bank$::jsonb;
  r jsonb;
  v_len int;
begin
  delete from public.questions
   where body in (
     'Today is ______ than yesterday.',
     'This is the ______ storm of the year.',
     'The wind is blowing ______ than before.',
     'Which sentence is correct?',
     'The weather forecast today is ______ than yesterday.',
     'Of all the cities, this one has the ______ temperatures.',
     'The rain is falling ______ than it did this morning.',
     'This storm is not ______ as the last storm.',
     'The emergency team worked ______ than before.',
     'Mount Everest is one of the ______ mountains in the world.'
   );

  for r in select value from jsonb_array_elements(v_bank) loop
    update public.questions
       set lesson        = (r->>'lesson')::smallint,
           position      = (r->>'position')::int,
           body          = r->>'body',
           options       = r->'options',
           correct_index = (r->>'correct_index')::smallint,
           explanation   = r->>'explanation',
           figure        = null,
           number_line   = null,
           is_active     = true,
           updated_at    = now()
     where body = r->>'body';

    if not found then
      insert into public.questions
        (lesson, position, body, options, correct_index, explanation, is_active)
      values
        ((r->>'lesson')::smallint, (r->>'position')::int, r->>'body',
         r->'options', (r->>'correct_index')::smallint, r->>'explanation', true);
    end if;
  end loop;

  select count(*) into v_len from public.questions;
  raise notice 'quiz_live: بنك أسئلة Adverbs جاهز — إجمالي الأسئلة = %', v_len;
end $$;
