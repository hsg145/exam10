/**
 * Creates (or resets) the single teacher account and registers it in
 * public.teachers.  Run once:
 *
 *     npm run create-teacher
 *
 * Reads TEACHER_EMAIL / TEACHER_PASSWORD / TEACHER_NAME and the secret key
 * from .env.local. The secret key is NEVER bundled into the site.
 *
 * Talks to the Supabase Auth admin API + PostgREST directly with fetch: the
 * newer sb_secret_… keys are accepted there, while supabase-js's auth client
 * still refuses them with "Invalid API key".
 */
import { readFileSync, existsSync } from 'node:fs';

function loadEnv(file = '.env.local') {
  if (!existsSync(file)) return {};
  const out = {};
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return out;
}

/* .env.local wins over ambient shell variables (this machine exports keys for
   another Supabase project, which would otherwise override the file). */
const env = { ...process.env, ...loadEnv() };
const url = (env.VITE_SUPABASE_URL ?? env.SUPABASE_URL ?? '').replace(/\/+$/, '');
const secret = (env.SUPABASE_SECRET_KEY ?? env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();
const email = (env.TEACHER_EMAIL ?? '').trim();
const password = env.TEACHER_PASSWORD ?? '';
const fullName = (env.TEACHER_NAME ?? 'المعلّم').trim();

if (!url || !secret) {
  console.error('✖  أضف VITE_SUPABASE_URL و SUPABASE_SECRET_KEY إلى .env.local');
  process.exit(1);
}
if (!email) {
  console.error('✖  عيّن TEACHER_EMAIL في .env.local');
  process.exit(1);
}

/* The console allows only 10 attempts per day, so the password must be long
   enough that guessing is hopeless: 14+ characters, mixed case, digits. */
const WEAK = ['password', '123456', 'qwerty', 'admin', 'iloveyou', 'letmein', 'welcome'];
const problems = [];
if (password.length < 14) problems.push('١٤ حرفاً على الأقل');
if (!/[a-z]/.test(password)) problems.push('حرف لاتيني صغير');
if (!/[A-Z]/.test(password)) problems.push('حرف لاتيني كبير');
if (!/[0-9]/.test(password)) problems.push('رقم واحد على الأقل');
if (!/[^A-Za-z0-9]/.test(password)) problems.push('رمز مثل !@#$%');
if (WEAK.some((w) => password.toLowerCase().includes(w))) problems.push('ألا تحتوي كلمة شائعة');

if (problems.length) {
  console.error(`✖  كلمة المرور ضعيفة. تحتاج: ${problems.join(' · ')}`);
  process.exit(1);
}

const headers = {
  apikey: secret,
  Authorization: `Bearer ${secret}`,
  'Content-Type': 'application/json',
};

async function call(path, init = {}) {
  const res = await fetch(`${url}${path}`, {
    ...init,
    headers: { ...headers, ...(init.headers ?? {}) },
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const msg = data?.msg ?? data?.message ?? data?.error_description ?? `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

async function findUser() {
  const data = await call('/auth/v1/admin/users?per_page=1000');
  const users = data?.users ?? [];
  return users.find((u) => u.email?.toLowerCase() === email.toLowerCase()) ?? null;
}

let user = await findUser();
if (user) {
  console.log('•  الحساب موجود مسبقاً — جارٍ تحديث كلمة المرور…');
  user = await call(`/auth/v1/admin/users/${user.id}`, {
    method: 'PUT',
    body: JSON.stringify({ password, email_confirm: true, user_metadata: { full_name: fullName } }),
  });
} else {
  user = await call('/auth/v1/admin/users', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    }),
  });
}

await call('/rest/v1/teachers?on_conflict=id', {
  method: 'POST',
  headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
  body: JSON.stringify({ id: user.id, email, full_name: fullName }),
});

console.log(`\n✔  تم إنشاء حساب المعلّم
   البريد    : ${email}
   الاسم     : ${fullName}
   المعرّف   : ${user.id}

   سجّل الدخول من  /#/admin
`);
