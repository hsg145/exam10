import { Suspense, lazy, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useRoute, parseRoute, initTheme, load } from './lib/router';
import { Loading } from './lib/ui';
import { HubPage } from './platform/HubPage';
import { Atmosphere } from './platform/Atmosphere';
import { ThemeFab } from './platform/ThemeFab';
import { JoinPage } from './student/JoinPages';
import { PlayPage } from './student/PlayPage';

const AdminApp = lazy(() =>
  import('./admin/AdminApp').then((m) => ({ default: m.AdminApp })),
);

/* ═══════════════════════════════════════════════════════════════════════════
   Platform shell: hash routes, ambient art, and the floating theme switch.
   Student pages are eager (tiny); the whole teacher console is a lazy chunk.
   ═══════════════════════════════════════════════════════════════════════════ */

initTheme();

const TITLES: Record<string, string> = {
  '': 'اختبارات لايف — منصة الاختبار اللحظي',
  join: 'الانضمام إلى الاختبار',
  play: 'الجولة الحية',
  admin: 'لوحة المعلّم',
};

export function App() {
  const path = useRoute();
  const { head, arg } = parseRoute(path);

  useEffect(() => {
    document.title = TITLES[head] ?? 'اختبارات لايف';
  }, [head]);

  if (head === 'challenge') {
    window.location.replace('challenge.html');
    return <Loading label="جارٍ فتح تحدّي الطقس…" />;
  }

  let page: ReactNode;
  if (head === 'join' || head === 'j') {
    page = <JoinPage key={`join-${arg}`} initialCode={arg} />;
  } else if (head === 'play') {
    page = (
      <PlayPage
        sessionId={load<string | null>('sessionId', null)}
        code={load<string>('lastCode', '')}
      />
    );
  } else if (head === 'admin') {
    page = (
      <Suspense fallback={<Loading label="جارٍ فتح لوحة المعلّم…" />}>
        <AdminApp />
      </Suspense>
    );
  } else {
    page = <HubPage />;
  }

  const bare = head === 'admin' || head === 'play';

  return (
    <div className={`app app--${head || 'home'}${bare ? ' app--bare' : ''}`}>
      <Atmosphere />
      <div className="app__page" key={path}>
        {page}
      </div>
      <ThemeFab />
    </div>
  );
}
