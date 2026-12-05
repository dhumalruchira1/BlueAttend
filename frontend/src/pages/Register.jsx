import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from '../components/Logo.jsx';
import {
  User,
  Mail,
  Lock,
  GraduationCap,
  Hash,
  Building2,
  ArrowRight,
} from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', rollNumber: '', department: 'CS', semester: 5, division: 'A' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      const user = await register(form);
      nav(`/${user.role}`);
    } catch (e) {
      setErr(e.response?.data?.message || 'Registration failed');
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

        <div className="w-full max-w-[35rem]">
          <div className="animate-fade-up rounded-[1.75rem] border border-white bg-white p-6 shadow-[0_36px_80px_-52px_rgba(37,99,235,0.85)] ring-1 ring-slate-100 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-lightblue px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
              Get started
            </div>
            <h1 className="mt-5 text-[1.9rem] font-extrabold tracking-tight text-navy">Create your account</h1>
            <p className="mt-1 text-sm text-slate-500">A minute of setup, then attendance takes seconds.</p>

            <form onSubmit={submit} className="mt-7 space-y-4">
              {err && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-danger">
                  {err}
                </div>
              )}

              {/* role toggle */}
              <div>
                <p className="mb-1.5 text-xs font-semibold text-slate-600">I am a</p>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100/80 p-1.5">
                  {[
                    { value: 'student', label: 'Student', icon: GraduationCap },
                    { value: 'faculty', label: 'Faculty', icon: User },
                  ].map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setForm({ ...form, role: r.value })}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                        form.role === r.value
                          ? 'bg-white text-primary shadow-[0_8px_20px_-14px_rgba(15,23,42,0.7)] ring-1 ring-slate-200'
                          : 'text-slate-500 hover:text-navy'
                      }`}
                    >
                      <r.icon size={16} />
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-slate-600">Full name</label>
                  <div className="relative">
                    <User size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="name"
                      className="input pl-11"
                      placeholder="Riya Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="mb-1.5 block text-xs font-semibold text-slate-600">Email address</label>
                  <div className="relative">
                    <Mail size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="reg-email"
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
              </div>

              <div>
                <label htmlFor="reg-password" className="mb-1.5 block text-xs font-semibold text-slate-600">Password</label>
                <div className="relative">
                  <Lock size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="reg-password"
                    className="input pl-11"
                    type="password"
                    autoComplete="new-password"
                    placeholder="At least 6 characters"
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              {form.role === 'student' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="roll" className="mb-1.5 block text-xs font-semibold text-slate-600">Roll number</label>
                    <div className="relative">
                      <Hash size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="roll"
                        className="input pl-11"
                        placeholder="CS21A099"
                        value={form.rollNumber}
                        onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="semester" className="mb-1.5 block text-xs font-semibold text-slate-600">Semester</label>
                    <select
                      id="semester"
                      className="input"
                      value={form.semester}
                      onChange={(e) => setForm({ ...form, semester: Number(e.target.value) })}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>Semester {n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="division" className="mb-1.5 block text-xs font-semibold text-slate-600">Division</label>
                    <select
                      id="division"
                      className="input"
                      value={form.division}
                      onChange={(e) => setForm({ ...form, division: e.target.value })}
                    >
                      <option>A</option>
                      <option>B</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="department" className="mb-1.5 block text-xs font-semibold text-slate-600">Department code</label>
                <div className="relative">
                  <Building2 size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="department"
                    className="input pl-11"
                    placeholder="CS / IT"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                  />
                </div>
              </div>

              <button className="btn-primary w-full justify-center py-3 text-[0.95rem]" disabled={busy}>
                {busy ? 'Creating account…' : 'Create account'}
                {!busy && <ArrowRight size={17} />}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary hover:text-blue-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
