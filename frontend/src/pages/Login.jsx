import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from '../components/Logo.jsx';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const DEMO = [
  { label: 'Student', email: 'aarav@blueattend.io', password: 'student123' },
  { label: 'Faculty', email: 'priya@blueattend.io', password: 'faculty123' },
  { label: 'Admin', email: 'admin@blueattend.io', password: 'admin123' },
];

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: 'aarav@blueattend.io', password: 'student123' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      const user = await login(form.email, form.password);
      nav(`/${user.role}`);
    } catch (e) {
      setErr(
        e.response
          ? e.response.data?.message || 'Login failed'
          : 'Cannot reach the BlueAttend API. Start the backend, then try again.'
      );
    } finally { setBusy(false); }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F4F8FF]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-44 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.20),rgba(59,130,246,0)_68%)]" />
        <div className="absolute -left-52 bottom-0 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle_at_center,rgba(147,197,253,0.34),rgba(147,197,253,0)_72%)]" />
      </div>

      <div className="relative flex min-h-screen flex-col items-center justify-center px-5 py-12 sm:px-8">
        <div className="mb-8 flex animate-fade-up justify-center">
          <Logo size="md" />
        </div>

        <div className="w-full max-w-[27rem]">
          <div className="animate-fade-up rounded-[1.75rem] border border-white bg-white p-6 shadow-[0_36px_80px_-52px_rgba(37,99,235,0.85)] ring-1 ring-slate-100 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-lightblue px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              Sign in
            </div>
            <h1 className="mt-5 text-[1.9rem] font-extrabold tracking-tight text-navy">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-500">Sign in to your BlueAttend account.</p>

            <form onSubmit={submit} className="mt-7 space-y-4">
              {err && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-danger">
                  {err}
                </div>
              )}

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Email address
                </label>
                <div className="relative">
                  <Mail size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="email"
                    className="input pl-11"
                    type="email"
                    autoComplete="email"
                    placeholder="you@college.edu"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Password
                </label>
                <div className="relative">
                  <Lock size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="password"
                    className="input pl-11 pr-11"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-primary"
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                className="btn-primary w-full justify-center py-3 text-[0.95rem]"
                disabled={busy}
              >
                {busy ? 'Signing in…' : 'Sign in'}
                {!busy && <ArrowRight size={17} />}
              </button>
            </form>

            <div className="mt-7 rounded-2xl border border-slate-100 bg-[#F8FAFF] p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Demo accounts
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {DEMO.map((d) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => { setForm({ email: d.email, password: d.password }); setErr(''); }}
                    className="rounded-lg bg-white px-2 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 transition hover:text-primary hover:ring-primary/40"
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
                Pick a role to fill the form, then sign in.
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            New here?{' '}
            <Link to="/register" className="font-semibold text-primary hover:text-blue-700">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
