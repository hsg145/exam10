# الأمان — Security

## ما لا يُرفع أبداً

| الملف | لماذا | الحالة |
|---|---|---|
| `.env.local` | يحتوي `SUPABASE_SERVICE_ROLE_KEY` وكلمة مرور المعلّم | **مُستثنى في `.gitignore`** |
| `.env.*.local` | أي نسخة محلية | **مُستثنى** |
| `dist/` | ناتج البناء | **مُستثنى** |

> `VITE_SUPABASE_ANON_KEY` (Publishable) **ليس سرّاً** — هو الذي يُشحن داخل
> الحزمة ويصل للمتصفح دائماً. لا يُعدَّ revealingه خطأ. أمّا
> `service_role` (أو `sb_secret_…`) فمفتاح إداري كامل: **اعتبره مكشوفاً فور
> نشره** ودوّره من Supabase → Settings → API Keys.

## قبل أول push

```bash
git check-ignore -v .env.local      # يجب أن يطبع القاعدة المطابقة
git ls-files | grep -i env          # يجب ألا يطبع شيئاً
```

## حماية لوحة الإدارة

| الحماية | كيف |
|---|---|
| **10 محاولات في اليوم** | `rpc_admin_gate()` تُستدعى **قبل** إرسال كلمة المرور. تعدّ المحاولات لكل بريد ولكل جهاز في آخر ٢٤ ساعة، وترفض الحادية عشرة. |
| جدول المحاولات نفسه | `admin_login_attempts` عليه RLS بلا أي سياسة، وكل صلاحياته مسحوبة من `anon` و`authenticated` — لا يُقرأ من المتصفح |
| المعلّم فقط | بعد الدخول يستدعي التطبيق `is_teacher()`؛ إن رجع `false` تُنهى الجلسة فوراً ولا تُرسم اللوحة |
| نفس الفحص على الخادم | كل دالة إدارية تبدأ بـ `assert_teacher()` — إخفاء الرابط ليس الحماية |
| خروج تلقائي | ٢٠ دقيقة بلا نشاط تُنهي الجلسة |
| لا باب خلفي | لا يوجد تسجيل تجريبي ولا كلمة مرور محلية. كلمة مرور خطأ لا تفتح شيئاً |
| كلمة مرور قوية | `create-teacher` يرفض أقل من ١٤ حرفاً، أو بلا حرف كبير/صغير/رقم/رمز |

## رؤوس الحماية (CSP)

`index.html` و`challenge.html` و`vercel.json` تحمل سياسة واحدة:

- `script-src 'self'` — لا سكربت خارجي ولا `inline` (لا XSS)
- `connect-src` — فقط مشروع Supabase (`https://` و`wss://`)
- `frame-ancestors 'none'` و`X-Frame-Options: DENY` — لا تُضمّن الصفحة في إطار (منع النقر المُخادع)
- `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`
- `Referrer-Policy: no-referrer`, `nosniff`, `COOP`, `CORP`, `HSTS`

## خطّ الدفاع

| الطبقة | التفصيل |
|---|---|
| المتصفح | لا يحمل إلا المفتاح العام. لا `eval` ولا `new Function` ولا بيانات من قاعدة تُنفَّذ |
| RLS | مفعّل على الجداول الثمانية. `questions` للمعلّم فقط في الكتابة |
| `results` / `player_stats` | **بلا سياسة قراءة عامة إطلاقاً** — لا تُقرأ من المتصفح |
| RPC | كلها `SECURITY DEFINER` + `set search_path = public, pg_temp` (لا حقن عبر `search_path`) |
| الهوية | `assert_teacher()` يفحص `auth.uid()` مقابل `public.teachers` في كل إجراء إداري |
| التوقيت | `rpc_answer` يقيس زمن الإجابة على الخادم؛ لا يُقبل رقم من المتصفح |
| الإجابة الصحيحة | لا تُغادر القاعدة قبل انتهاء الوقت؛ `get_question()` لا يُرجع `correct_index` |
| الإدخال | نصوص الأسئلة تُهرَّب مع إبقاء `<`/`>` حرفية كما في الأصل، فلا يمكن تنفيذ وسم |
| المعدّل | أول إجابة فقط لكل (جلسة، طالب، جولة) بسبب قيد `UNIQUE` |

## قبل النشر على الإنتاج

- [ ] كلمة مرور المعلّم ١٤+ حرفاً، فريدة، وغير مستخدمة في موقع آخر
- [ ] **Authentication → Providers**: التسجيل الذاتي مغلق (Allow new users to sign up = OFF)
- [ ] **Authentication → Policies**: أقل طول لكلمة المرور ١٤، وحماية الكلمات المسرّبة مفعّلة
- [ ] **SQL Editor** نُفِّذ بعد آخر تعديل على `supabase/schema.sql` (فيه جدول المحاولات)
- [ ] `SUPABASE_SERVICE_ROLE_KEY` موجود كمتغير بيئة في Vercel فقط
- [ ] المفتاح الإداري **ليس** في GitHub — تحقّق بـ `git log -p | grep -i secret`
- [ ] في Supabase → **Authentication → URL Configuration** أضف نطاق Vercel في
      `Site URL` و `Redirect URLs`
- [ ] في Supabase → **Authentication → Providers** عطّل أي مزوّد لا تستخدمه
- [ ] فعّل **Leak Protection** لـ `auth.users` إن كان متاحاً في خطتك
- [ ] فعّل جدولة `maintenance_sweep` (تنظيف دوري — اختياري)

## الإبلاغ عن ثغرة

افتح Issue خاصاً، أو تواصل مباشرة عبر بريد المشروع. لا تنشر تفاصيل في Issue عام.
