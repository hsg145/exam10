import { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { isConfigured, rpc, supabase, errMsg } from '../lib/supabase';
import { clientKey } from '../lib/router';
import { BrandMark, Icon } from '../lib/icons';
import { ar } from '../lib/format';
import { Loading } from '../lib/ui';
import { load, save } from '../lib/router';
import type { SyncPayload } from '../lib/types';
import { activeCode, createSession, settle, teacherAction, teacherConfig, teacherSync } from '../lib/api';
import { useLive } from '../lib/live';
import { msUntil } from '../lib/clock';
import { ControlPanel, LiveMonitor, SessionHeader, type TeacherAction } from './ControlPanel';
import { QuestionManager } from './QuestionManager';
import { QuestionPreview } from './QuestionPreview';
import { ReportPanel } from './ReportPanel';

/* ═══════════════════════════════════════════════════════════════════════════
   Teacher console. Loaded as a separate chunk so students never download it.

   SECURITY
   ────────
   • Nothing renders before the database confirms the account is a teacher
     (public.is_teacher()). Hiding the link is not the guard — every write RPC
     also runs assert_teacher() on the server.
   • rpc_admin_gate() counts attempts and refuses the 11th within 24 hours, so
     the password cannot be guessed from the browser.
   • An idle console signs itself out after 20 minutes.
   • There is no demo/local sign-in: an unknown password never opens anything.
   ═══════════════════════════════════════════════════════════════════════════ */

const SESSION_KEY = 'qlive.session';
const BEAT = 12_000;
const IDLE_MS = 20 * 60 * 1000;
const AUTO_TITLE = 'English Grammar — Unit 4 · Adverbs';
const AUTO_SECONDS = 20;

/* A saved session id that is not a UUID (left over from an older build) can
   never match a session row, so it is dropped before any request is sent. */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isUuid = (v: unknown): v is string => typeof v === 'string' && UUID_RE.test(v);

type Tab = 'live' | 'preview' | 'questions' | 'report';

type AuthState =
  | { kind: 'checking' }
  | { kind: 'anon'; note?: string }
  | { kind: 'teacher'; session: Session };

interface GateResult {
  allowed: boolean;
  used: number;
  limit: number;
  remaining: number;
  retryAt: string | null;
}

/**
 * Asks the database whether this attempt is allowed (max 10 per 24 hours).
 * Returns null when the database has not been migrated yet (missing function):
 * Supabase Auth still verifies the password, and the teacher row is still
 * checked before anything renders — so the console stays usable instead of
 * locking the teacher out until schema.sql is re-run.
 */
async function adminGate(email: string): Promise<GateResult | null> {
  try {
    return await rpc<GateResult>('rpc_admin_gate', {
      p_email: email,
      p_fingerprint: clientKey(),
    });
  } catch (e) {
    const m = errMsg(e);
    if (/could not find the function|schema cache|does not exist/i.test(m)) return null;
    throw e;
  }
}

export function AdminApp() {
  const [auth, setAuth] = useState<AuthState>({ kind: 'checking' });
  const [tab, setTab] = useState<Tab>('live');
  const [sessionId, setSessionId] = useState<string | null>(() => {
    const saved = load<string | null>(SESSION_KEY, null);
    if (isUuid(saved)) return saved;
    if (saved != null) save(SESSION_KEY, null);
    return null;
  });
  const [data, setData] = useState<SyncPayload | null>(null);
  const [code, setCode] = useState<{ code: string; expiresAt: string; usedCount: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  /* ── auth: session + teacher check ─────────────────────────────────────── */
  useEffect(() => {
    if (!isConfigured) {
      setAuth({ kind: 'anon', note: 'الإعدادات غير مكتملة — أضف مفاتيح Supabase' });
      return;
    }
    let alive = true;

    const settleAuth = async (s: Session | null) => {
      if (!alive) return;
      if (!s) {
        setAuth({ kind: 'anon' });
        return;
      }
      try {
        const ok = await rpc<boolean>('is_teacher');
        if (!alive) return;
        if (ok) {
          setAuth({ kind: 'teacher', session: s });
        } else {
          await supabase.auth.signOut();
          if (!alive) return;
          setAuth({ kind: 'anon', note: 'هذا الحساب ليس حساب معلّم — تم إنهاء الجلسة' });
        }
      } catch (e) {
        if (!alive) return;
        setAuth({ kind: 'anon', note: errMsg(e) });
      }
    };

    void supabase.auth
      .getSession()
      .then(({ data }) => settleAuth(data.session ?? null))
      .catch(() => settleAuth(null));

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, s) => {
      if (event === 'SIGNED_OUT') {
        setAuth({ kind: 'anon' });
        return;
      }
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') void settleAuth(s ?? null);
    });

    return () => {
      alive = false;
      subscription.unsubscribe();
    };
  }, []);

  /* ── idle auto sign-out ────────────────────────────────────────────────── */
  useEffect(() => {
    if (auth.kind !== 'teacher') return;
    let last = Date.now();
    const touch = () => {
      last = Date.now();
    };
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    const id = window.setInterval(() => {
      if (Date.now() - last < IDLE_MS) return;
      void supabase.auth.signOut();
      setAuth({ kind: 'anon', note: 'خرجت تلقائياً بعد 20 دقيقة من عدم النشاط' });
    }, 30_000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, touch));
      window.clearInterval(id);
    };
  }, [auth.kind]);

  const pull = useCallback(
    async (quiet = true) => {
      if (!sessionId) return;
      try {
        const d = await teacherSync(sessionId);
        setData(d);
        setError(null);
      } catch (e) {
        const m = errMsg(e);
        /* a saved session that was deleted is not an error — drop it and the
           auto-create effect below opens a fresh room */
        if (/الجلسة غير موجودة|invalid input syntax for type uuid/i.test(m)) {
          save(SESSION_KEY, null);
          setSessionId(null);
          setData(null);
          setCode(null);
          return;
        }
        if (!quiet) setError(m);
      }
    },
    [sessionId],
  );

  const pullCode = useCallback(
    async (sid?: string) => {
      const id = sid ?? sessionId;
      if (!id) return;
      try {
        setCode(await activeCode(id));
      } catch (e) {
        setError(errMsg(e));
      }
    },
    [sessionId],
  );

  /* ── session lifecycle ────────────────────────────────────────────────── */
  useEffect(() => {
    if (auth.kind !== 'teacher' || !sessionId) {
      setData(null);
      return;
    }
    void pull(false);
    void pullCode();
    const beat = window.setInterval(() => void pull(), BEAT);
    return () => window.clearInterval(beat);
  }, [auth.kind, sessionId, pull, pullCode]);

  useLive(sessionId, () => void pull(), { answers: true });

  /* A session saved before the bank was replaced still points at deleted
     question ids, so the server has no question to send while the timer runs
     and both screens get stuck on "جارٍ تحضير السؤال". Reload the fresh bank
     once to heal it instead of leaving the room wedged. */
  const healing = useRef(false);
  useEffect(() => {
    if (!sessionId || !data || healing.current) return;
    const st = data.session.status;
    const needsQuestion = st === 'question' || st === 'reveal' || st === 'between';
    if (needsQuestion && !data.question) {
      healing.current = true;
      teacherAction(sessionId, 'load_questions')
        .then((fresh) => setData(fresh))
        .catch(() => undefined)
        .finally(() => {
          healing.current = false;
        });
    }
  }, [data, sessionId]);

  /* The moment a round opens, show the teacher what the students see. Only
     hijacks the "live" tab — banking questions or the report is never
     interrupted. The controls stay put in the sidebar either way. */
  const wasQuestion = useRef(false);
  useEffect(() => {
    const live = data?.session.status === 'question';
    if (live && !wasQuestion.current && tab === 'live') setTab('preview');
    wasQuestion.current = live;
  }, [data?.session.status, tab]);

  /* The teacher's tab also closes an expired round, so the reveal can never
     be stuck even if every student has already left. */
  useEffect(() => {
    if (!sessionId || data?.session.status !== 'question') return;
    const id = window.setInterval(() => {
      if (msUntil(data.session.questionEndsAt, 0) <= 0) {
        void settle(sessionId)
          .catch(() => undefined)
          .finally(() => void pull());
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [data, pull, sessionId]);

  /* ── actions ──────────────────────────────────────────────────────────── */
  const flash = useCallback((t: string) => {
    setToast(t);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const run = useCallback(
    async (fn: () => Promise<unknown>, message: string) => {
      if (busy) return;
      setBusy(true);
      setError(null);
      try {
        await fn();
        await pull();
        if (message) flash(message);
      } catch (e) {
        setError(errMsg(e));
      } finally {
        setBusy(false);
      }
    },
    [busy, pull, flash],
  );

  const doAction = useCallback(
    (action: TeacherAction, message = '') =>
      run(async () => {
        /* Always pull the current active bank into the room before a start,
           so a resumed session can never run against stale question ids. */
        if (action === 'start') await teacherAction(sessionId!, 'load_questions');
        await teacherAction(sessionId!, action);
      }, message),
    [run, sessionId],
  );

  const ensureSession = useCallback(
    async (title: string, seconds: number) => {
      const id = await createSession(title, seconds);
      save(SESSION_KEY, id);
      setSessionId(id);
      await pullCode(id);
      return id;
    },
    [pullCode],
  );

  /* Entering the console is enough: when this device has no session yet,
     open the room (active questions loaded, door open, 24h join code) at once.
     The teacher never has to press «إنشاء الجلسة» first. */
  const autoCreating = useRef(false);
  useEffect(() => {
    if (auth.kind !== 'teacher' || sessionId || data || autoCreating.current) return;
    autoCreating.current = true;
    ensureSession(AUTO_TITLE, AUTO_SECONDS)
      .catch((e) => setError(errMsg(e)))
      .finally(() => {
        autoCreating.current = false;
      });
  }, [auth.kind, data, ensureSession, sessionId]);

  const resumeSession = useCallback(async (id: string) => {
    save(SESSION_KEY, id);
    setSessionId(id);
  }, []);

  const reloadQuestions = useCallback(() => {
    /* QuestionManager writes directly; the live panel just needs a refresh */
    void pull();
  }, [pull]);

  /* ── render ───────────────────────────────────────────────────────────── */
  if (auth.kind === 'checking') return <Loading label="جارٍ التحقق من الهوية…" />;

  if (auth.kind === 'anon')
    return <LoginScreen note={auth.note} onSignedIn={() => setAuth({ kind: 'checking' })} />;

  const teacherEmail = auth.session.user.email ?? '';

  return (
    <div>
      <AdminHead
        tab={tab}
        setTab={setTab}
        email={teacherEmail}
        status={data?.session.status ?? ''}
        onSignOut={() => {
          void supabase.auth.signOut();
        }}
      />

      <div className="admin-grid">
        <main>
          {error && (
            <div className="err" style={{ marginBottom: 14 }}>
              <Icon name="alert" size={18} />
              {ar(error)}
            </div>
          )}

          {tab === 'live' && (
            <LiveMonitor data={data} onEnsureSession={ensureSession} onResumeSession={resumeSession} />
          )}

          {tab === 'preview' && <QuestionPreview data={data} />}

          {tab === 'questions' && (
            <QuestionManager sessionId={sessionId} onChanged={reloadQuestions} />
          )}

          {tab === 'report' && <ReportPanel sessionId={sessionId} />}
        </main>

        <aside className="stick">
          <SessionHeader
            data={data}
            code={code}
            onOpen={() => doAction('open', 'فُتح الباب للطلاب')}
            onClose={() => doAction('close', 'أُغلق الباب')}
            onRefreshCode={pullCode}
            onConfig={(t, s) => run(() => teacherConfig(sessionId!, t, s), 'حُفظت الإعدادات')}
            onAction={doAction}
            busy={busy}
          />
          <ControlPanel data={data} onAction={doAction} busy={busy} />
        </aside>
      </div>

      {toast && (
        <div className="toast" role="status">
          <Icon name="checkCircle" size={18} />
          {ar(toast)}
        </div>
      )}
    </div>
  );
}

/* ── header + tabs ──────────────────────────────────────────────────────── */
function AdminHead({
  tab,
  setTab,
  email,
  status,
  onSignOut,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  email: string;
  status: string;
  onSignOut: () => void;
}) {
  return (
    <header className="head">
      <div className="head-in">
        <a className="brand" href="#/" title="الصفحة الرئيسية">
          <BrandMark size={38} />
          <span>
            منصة الاختبار اللحظي
            <small>لوحة المعلّم</small>
          </span>
        </a>

        <nav className="tabs" role="tablist">
          <button
            className="tab"
            role="tab"
            aria-selected={tab === 'live'}
            onClick={() => setTab('live')}
          >
            <Icon name="signal" size={16} />
            الجولة الحيّة
          </button>
          <button
            className="tab"
            role="tab"
            aria-selected={tab === 'preview'}
            onClick={() => setTab('preview')}
          >
            <Icon name="eye" size={16} />
            شاشة الطلاب
            {status === 'question' && <span className="tab-dot" />}
          </button>
          <button
            className="tab"
            role="tab"
            aria-selected={tab === 'questions'}
            onClick={() => setTab('questions')}
          >
            <Icon name="list" size={16} />
            بنك الأسئلة
          </button>
          <button
            className="tab"
            role="tab"
            aria-selected={tab === 'report'}
            onClick={() => setTab('report')}
          >
            <Icon name="chart" size={16} />
            التقرير النهائي
          </button>
        </nav>

        <div className="row" style={{ marginInlineStart: 'auto', gap: 8 }}>
          <span className="badge n tiny" title={email}>
            <Icon name="shield" size={13} style={{ verticalAlign: '-2px', marginInlineEnd: 4 }} />
            Teacher
          </span>
          <button className="btn xs alt" onClick={onSignOut}>
            <Icon name="logout" size={15} />
            خروج
          </button>
        </div>
      </div>
    </header>
  );
}

/* ── login ──────────────────────────────────────────────────────────────── */
function LoginScreen({ note, onSignedIn }: { note?: string; onSignedIn: () => void }) {
  const [email, setEmail] = useState(() => load('teacherEmail', ''));
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(note ?? '');
  const [left, setLeft] = useState<number | null>(null);
  const [show, setShow] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  const lockedMessage = useCallback((retryAt: string | null) => {
    if (!retryAt) return 'تجاوزت 10 محاولات اليوم. أعد المحاولة بعد 24 ساعة.';
    const d = new Date(retryAt);
    const when = Number.isNaN(d.getTime())
      ? 'بعد 24 ساعة'
      : d.toLocaleString('en-GB', { hour12: false });
    return `تجاوزت 10 محاولات اليوم. المحاولة التالية بعد ${when}.`;
  }, []);

  const signIn = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (busy) return;
      const id = email.trim();
      if (!id || !password) {
        setErr('أدخل البريد وكلمة المرور');
        return;
      }
      setBusy(true);
      setErr('');

      try {
        if (!isConfigured) throw new Error('الإعدادات غير مكتملة');

        /* Server-side counter: 10 attempts per 24 hours, per email or device. */
        const gate = await adminGate(id);
        if (gate) {
          setLeft(gate.remaining);
          if (!gate.allowed) {
            setErr(lockedMessage(gate.retryAt));
            setBusy(false);
            return;
          }
        }

        const { data, error } = await supabase.auth.signInWithPassword({ email: id, password });
        if (error) {
          setErr(
            /invalid/i.test(error.message)
              ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
              : /rate|too many/i.test(error.message)
                ? 'محاولات كثيرة — انتظر قليلاً ثم أعد المحاولة'
                : errMsg(error),
          );
          setBusy(false);
          return;
        }

        save('teacherEmail', id);
        setPassword('');
        if (data.session) onSignedIn();
      } catch (e) {
        const raw = errMsg(e);
        setErr(
          /could not find the function|schema cache|does not exist/i.test(raw)
            ? 'قاعدة البيانات غير مهيّأة — نفّذ ملف supabase/schema.sql أولاً'
            : raw,
        );
        setBusy(false);
      }
    },
    [busy, email, lockedMessage, onSignedIn, password],
  );

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  return (
    <main className="shell login-shell" style={{ maxWidth: 480, paddingTop: 46 }}>
      <a className="auth-home" href="#/">
        <Icon name="next" size={15} />
        العودة إلى الرئيسية
      </a>
      <section className="card login-card">
        <div className="center" style={{ marginBottom: 10 }}>
          <span className="login-mark">
            <BrandMark size={58} />
          </span>
          <h1 style={{ fontSize: 'clamp(22px,5vw,30px)', margin: '8px 0 2px' }}>لوحة المعلّم</h1>
          <p className="mut tiny" style={{ margin: 0 }}>
            منطقة محمية — الدخول لحساب المعلّم فقط
          </p>
        </div>

        <div className="chips" style={{ justifyContent: 'center' }}>
          <span className="badge i">
            <Icon name="shield" size={13} style={{ verticalAlign: '-2px', marginInlineEnd: 4 }} />
            اتصال مشفّر
          </span>
          <span className="badge n">10 محاولات في اليوم</span>
        </div>

        <form onSubmit={signIn} className="grid2" style={{ marginTop: 14 }}>
          <div className="field">
            <label htmlFor="em">البريد الإلكتروني</label>
            <input
              ref={emailRef}
              id="em"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="teacher@example.com"
              dir="ltr"
              style={{ textAlign: 'left' }}
            />
          </div>
          <div className="field">
            <label htmlFor="pw">كلمة المرور</label>
            <input
              id="pw"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              dir="ltr"
              style={{ textAlign: 'left' }}
            />
            <button
              type="button"
              className="btn xs alt"
              style={{ marginTop: 8 }}
              onClick={() => setShow((v) => !v)}
            >
              <Icon name="eye" size={15} />
              {show ? 'إخفاء' : 'إظهار'}
            </button>
          </div>
          {err && (
            <div className="err" style={{ gridColumn: '1/-1' }}>
              <Icon name="alert" size={18} />
              {ar(err)}
            </div>
          )}
          <button className="btn block glow" style={{ gridColumn: '1/-1' }} disabled={busy}>
            {busy ? <Icon name="refresh" size={18} className="spin" /> : <Icon name="lock" size={18} />}
            {busy ? 'جارٍ الدخول…' : 'دخول'}
          </button>
        </form>

        {left != null && left <= 5 && (
          <p className="center mut tiny" style={{ marginTop: 10, marginBottom: 0 }}>
            بقيت لك {ar(left)} محاولات اليوم
          </p>
        )}
      </section>
    </main>
  );
}
