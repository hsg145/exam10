import { useCallback, useState } from 'react';
import type { CSSProperties } from 'react';
import { BrandMark, Icon } from '../lib/icons';
import { CodeInput, filled, withHyphen } from '../student/CodeInput';
import { resolveCode } from '../lib/api';
import { navigate, save, useTheme } from '../lib/router';

/* ═══════════════════════════════════════════════════════════════════════════
   The student front door. A student lands here, types the six-character code
   from the board, and goes straight into the live round. There is no teacher
   entrance on this page — the console stays on #/admin only.
   ═══════════════════════════════════════════════════════════════════════════ */

export function HubPage() {
  const [six, setSix] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [theme, toggleTheme] = useTheme();
  const complete = filled(six) === 6;

  const enter = useCallback(
    async (code: string) => {
      if (busy) return;
      if (filled(code) !== 6) {
        setError('أدخل الكود كاملاً — 6 خانات');
        return;
      }
      setBusy(true);
      setError('');
      const clean = code.replace(/[^A-Za-z0-9]/g, '').slice(0, 6);
      const formatted = withHyphen(clean);
      try {
        const found = await resolveCode(formatted);
        if (!found) throw new Error('الكود غير صحيح أو انتهت صلاحيته');
        if (!found.isOpen) throw new Error('الباب مغلق حالياً — انتظر أن يفتحه المعلّم');
        save('lastCode', formatted);
        save('sessionId', found.sessionId);
        save('sessionTitle', found.title);
        navigate('/play');
      } catch (e) {
        setError(e instanceof Error ? e.message : 'تعذّر الدخول');
        setBusy(false);
      }
    },
    [busy],
  );

  return (
    <div className="hub">
      <header className="hub-head">
        <a className="hub-brand" href="#/">
          <BrandMark size={40} />
          <span className="hub-brand__text">
            <b>اختبارات لايف</b>
            <small>منصة الاختبار اللحظي</small>
          </span>
        </a>

        <nav className="hub-nav" aria-label="التنقل">
          <a href="#/" aria-current="page">الرئيسية</a>
          <a href="#/join">دخول بالكود</a>
          <a href="challenge.html">تحدي الطقس</a>
        </nav>

        <div className="hub-head__actions">
          <button
            type="button"
            className="hub-icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
        </div>
      </header>

      <main className="hub-main">
        <section className="hub-hero">
          <div className="hub-copy">
            <p className="hub-eyebrow">
              <span className="hub-pill">للطلاب</span>
              اختبارات مباشرة من جهازك — بلا تطبيق وبلا حساب
            </p>
            <h1>
              جاوب.{' '}
              <span className="hub-gradient">تنافس.</span>{' '}
              وتعلّم لحظة بلحظة.
            </h1>
            <p className="hub-lede">
              اكتب رمز الاختبار الذي يعطيك إياه معلّمك، اختر اسمك وإيموجيك، وابدأ.
              النقاط تُحسب على الخادم، والترتيب يتحدّث أمامك، وبعد كل سؤال يظهر شرح عربي
              يوضّح لماذا الإجابة صحيحة.
            </p>

            <div className="hub-chips" aria-label="مزايا سريعة">
              <span><Icon name="bolt" size={14} /> نقاط بحسب السرعة</span>
              <span><Icon name="users" size={14} /> ترتيب مباشر</span>
              <span><Icon name="book" size={14} /> شرح عربي لكل سؤال</span>
              <span><Icon name="shield" size={14} /> بلا أوراق</span>
            </div>

            <div className="join-panel" id="join-panel">
              <div className="join-panel__head">
                <div>
                  <span className="join-panel__label">لديك رمز جلسة؟</span>
                  <h2>ادخل إلى الاختبار</h2>
                </div>
                <span className="join-panel__live"><i /> LIVE</span>
              </div>

              <CodeInput
                value={six}
                onChange={(v) => {
                  setSix(v);
                  setError('');
                }}
                onComplete={() => void enter(six)}
                invalid={Boolean(error)}
                disabled={busy}
              />

              {error ? (
                <div className="err" role="alert">
                  <Icon name="alert" size={17} />
                  {error}
                </div>
              ) : (
                <p className="join-panel__hint">
                  <Icon name="key" size={13} /> ستة رموز يشاركها المعلّم على الشاشة
                </p>
              )}

              <button
                className="btn block glow"
                onClick={() => void enter(six)}
                disabled={busy || !complete}
              >
                {busy ? (
                  <Icon name="refresh" size={19} className="spin" />
                ) : (
                  <Icon name="door" size={19} />
                )}
                {busy ? 'جارٍ التحقق…' : complete ? 'دخول الاختبار' : 'أكمل الكود'}
              </button>

              <div className="join-panel__foot">
                <span>الكود يتغيّر كل 24 ساعة</span>
                <a className="link-btn" href="challenge.html">
                  <Icon name="sparkle" size={14} />
                  جرّب تحدي الطقس الفردي
                </a>
              </div>
            </div>
          </div>

          <div className="hub-visual" aria-hidden="true">
            <span className="hub-visual__halo" />
            <span className="hub-visual__orbit hub-visual__orbit--a" />
            <span className="hub-visual__orbit hub-visual__orbit--b" />
            <span className="hub-visual__orbit hub-visual__orbit--c" />

            <div className="stage">
              <div className="stage__top">
                <span className="stage__live"><i /> جولة مباشرة</span>
                <span className="stage__timer">
                  <svg viewBox="0 0 40 40">
                    <circle cx="20" cy="20" r="16" className="stage__timer-track" />
                    <circle cx="20" cy="20" r="16" className="stage__timer-fill" pathLength={100} />
                  </svg>
                  <b>18</b>
                </span>
              </div>

              <p className="stage__q" dir="ltr">
                Today is <span className="m">______</span> than yesterday.
              </p>

              <div className="stage__options" dir="ltr">
                <span><i>A</i> cold</span>
                <span className="is-on"><i>B</i> colder <b><Icon name="check" size={13} /></b></span>
                <span><i>C</i> coldest</span>
                <span><i>D</i> more cold</span>
              </div>

              <div className="stage__bars">
                <span style={{ '--v': '42%', '--d': '0s' } as CSSProperties} />
                <span className="hot" style={{ '--v': '78%', '--d': '.15s' } as CSSProperties} />
                <span style={{ '--v': '30%', '--d': '.3s' } as CSSProperties} />
                <span style={{ '--v': '18%', '--d': '.45s' } as CSSProperties} />
              </div>

              <div className="stage__foot">
                <span><Icon name="users" size={14} /> 24 طالباً</span>
                <span><Icon name="bolt" size={14} /> متوسط 10 من 10</span>
              </div>
            </div>

            <div className="float-card float-card--a">
              <span className="float-card__ava">🦊</span>
              <div>
                <b>سارة انضمّت</b>
                <small>غرفة الانتظار</small>
              </div>
              <span className="float-card__dot" />
            </div>

            <div className="float-card float-card--b">
              <span className="float-card__bolt"><Icon name="bolt" size={17} /></span>
              <div>
                <b>+ 946 نقطة</b>
                <small>إجابة صحيحة وسريعة</small>
              </div>
            </div>

            <div className="float-card float-card--c">
              <span className="float-card__crown"><Icon name="crown" size={17} /></span>
              <div>
                <b>المركز الأول</b>
                <small>لوحة الترتيب</small>
              </div>
            </div>

            <svg className="hub-visual__curve" viewBox="0 0 420 300">
              <path d="M18 262 C 96 250, 120 168, 178 150 S 292 140, 336 66 S 386 34, 402 24" />
              <circle cx="402" cy="24" r="5" />
            </svg>
          </div>
        </section>

        <section className="hub-features" aria-label="كيف تعمل المنصة">
          <article>
            <span className="hub-feature__ico ico-indigo"><Icon name="key" size={21} /></span>
            <h3>رمز واحد للدخول</h3>
            <p>يعرض معلّمك رمزاً من 6 خانات. اكتبه، اختر اسمك وإيموجيك، وادخل في ثوانٍ.</p>
          </article>
          <article>
            <span className="hub-feature__ico ico-gold"><Icon name="bolt" size={21} /></span>
            <h3>عدالة بلا انتظار</h3>
            <p>كل إجابة تُقاس على الخادم. النقاط تكافئ الصواب والسرعة، وأول إجابة فقط تُحتسب.</p>
          </article>
          <article>
            <span className="hub-feature__ico ico-teal"><Icon name="trophy" size={21} /></span>
            <h3>حماس مباشر</h3>
            <p>شاشة انتظار حيّة، مؤقّت لكل سؤال، احتفال بالإجابة الصحيحة، وترتيب يتحدّث فوراً.</p>
          </article>
          <article>
            <span className="hub-feature__ico ico-rose"><Icon name="book" size={21} /></span>
            <h3>تتعلّم من كل سؤال</h3>
            <p>بعد كل جولة يظهر شرح عربي واضح مع قاعدة القواعد، فتتعلّم حتى من إجابتك الخاطئة.</p>
          </article>
        </section>

        <section className="hub-steps">
          <div className="hub-steps__copy">
            <span className="hub-section-kicker">أربع خطوات فقط</span>
            <h2>من الرمز إلى النتيجة… خلال دقائق</h2>
            <p>لا تنصيب، لا حساب، ولا أوراق. جهازك يحب أن يكون معك في الحصة.</p>
            <div className="hub-steps__actions">
              <a className="btn" href="#/join">
                <Icon name="door" size={17} />
                ادخل بالكود
              </a>
              <a className="btn alt" href="challenge.html">
                <Icon name="sparkle" size={17} />
                تحدّي الطقس الفردي
              </a>
            </div>
          </div>
          <ol className="hub-steps__list">
            <li><span>1</span><div><b>خُذ الرمز</b><small>ستة رموز يكتبها معلّمك على الشاشة.</small></div></li>
            <li><span>2</span><div><b>اكتبه هنا</b><small>لا تحتاج حساباً ولا كلمة مرور.</small></div></li>
            <li><span>3</span><div><b>اختر اسمك وإيموجيك</b><small>لدخول غرفة الانتظار مع صفّك.</small></div></li>
            <li><span>4</span><div><b>أجب وشاهد ترتيبك</b><small>شرح عربي ونقاط وترتيب بعد كل سؤال.</small></div></li>
          </ol>
        </section>
      </main>

      <footer className="hub-foot">
        <span><BrandMark size={22} /> اختبارات لايف — منصة الاختبار اللحظي</span>
        <a className="hub-foot__challenge" href="challenge.html">
          <Icon name="sparkle" size={13} />
          تحدّي الطقس — English Grammar
        </a>
        <span>صُنعت للفصول التي تحب التنافس</span>
      </footer>
    </div>
  );
}
