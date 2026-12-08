import { useState } from 'react';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { BadgeCheck, CheckCircle2, IdCard, Loader2, Mail, Phone, Save, ShieldCheck, UserRound } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '' });
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const initials = (user.name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const deptName = typeof user.department === 'object' ? user.department?.name : null;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.patch(`/users/${user._id}`, form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not save your changes.');
    } finally {
      setBusy(false);
    }
  };

  const facts = [
    { icon: Mail, label: 'Email', value: user.email || '—' },
    { icon: IdCard, label: 'Employee ID', value: user.employeeId || '—' },
    { icon: ShieldCheck, label: 'Department', value: deptName || '—' },
    {
      icon: BadgeCheck,
      label: 'Account status',
      value: user.isActive === false ? 'Inactive' : 'Active',
    },
  ];

  return (
    <div className="space-y-6">
      {/* identity banner */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-[#1e3a8a]/40 bg-gradient-to-br from-[#0F172A] via-[#142650] to-[#1D4ED8] p-5 text-white shadow-[0_30px_70px_-45px_rgba(15,23,42,0.9)] sm:p-7">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-28 left-1/4 h-56 w-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.35),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-[74px] w-[74px] shrink-0 place-items-center rounded-2xl bg-white/12 text-2xl font-extrabold tracking-tight ring-1 ring-white/25 backdrop-blur">
              {initials || 'BA'}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-200/80">Faculty profile</p>
              <h2 className="mt-1 truncate text-xl font-extrabold tracking-tight sm:text-2xl">{user.name}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-white/15 px-2.5 py-1 capitalize ring-1 ring-white/20">
                  {user.role}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-blue-100 ring-1 ring-white/15">
                  {user.employeeId || user.email}
                </span>
                {deptName && (
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-blue-100 ring-1 ring-white/15">
                    {deptName}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 text-xs text-blue-100 ring-1 ring-white/15">
            <ShieldCheck size={15} className="text-blue-200" />
            <span>Identity verified by your institution</span>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* edit form */}
        <section className="lg:col-span-7">
          <div className="card">
            <div className="mb-5 flex items-start gap-3">
              <span className="icon-tile"><UserRound size={18} /></span>
              <div>
                <h3 className="panel-title">Edit profile</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Your name is shown on attendance sessions and student concerns.
                </p>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label htmlFor="profile-name" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  Full name
                </label>
                <div className="relative">
                  <UserRound size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="profile-name"
                    className="input pl-9"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-phone" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  Phone number
                </label>
                <div className="relative">
                  <Phone size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="profile-phone"
                    className="input pl-9"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 90000 00000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-email" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  Institute email
                </label>
                <div className="relative">
                  <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="profile-email"
                    className="input cursor-not-allowed bg-slate-50 pl-9 text-slate-500"
                    value={user.email}
                    readOnly
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Email is managed by your institute administrator.
                </p>
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
                  {error}
                </p>
              )}

              <div className="flex items-center gap-3">
                <button disabled={busy} className="btn-primary">
                  {busy ? <Loader2 className="animate-spin" size={15} /> : <Save size={15} />}
                  Save changes
                </button>
                {saved && (
                  <span className="badge-success">
                    <CheckCircle2 size={12} /> Saved
                  </span>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* account details */}
        <section className="lg:col-span-5">
          <div className="card h-full">
            <h3 className="panel-title mb-4">Account details</h3>
            <dl className="space-y-2.5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="card-row">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-slate-400 ring-1 ring-slate-200">
                      <Icon size={14} />
                    </span>
                    <dt className="text-xs font-medium text-slate-500">{label}</dt>
                  </div>
                  <dd className="truncate text-sm font-semibold text-navy">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-xl bg-[#F8FAFF] px-3.5 py-3 text-[11px] leading-relaxed text-slate-500 ring-1 ring-slate-100">
              Employee ID, department and assigned subjects are set by the administrator. Contact your
              department office if any of them are wrong.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
