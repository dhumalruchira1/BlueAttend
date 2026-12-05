import { useEffect, useState } from 'react';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import {
  AlertCircle,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Loader2,
  MessageSquareText,
  Send,
  XCircle,
} from 'lucide-react';

const STATUS = {
  pending: { label: 'Pending', cls: 'badge-warn', Icon: Clock3, rail: 'bg-warn', note: 'Waiting for faculty review' },
  approved: { label: 'Approved', cls: 'badge-success', Icon: CheckCircle2, rail: 'bg-success', note: 'Attendance corrected' },
  rejected: { label: 'Rejected', cls: 'badge-danger', Icon: XCircle, rail: 'bg-danger', note: 'Not accepted by faculty' },
};

const prettyDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export default function StudentConcerns() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [concerns, setConcerns] = useState([]);
  const [form, setForm] = useState({ subjectId: '', attendanceDate: '', reason: '' });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const load = () => api.get('/concerns/my').then(r => setConcerns(r.data.concerns));

  useEffect(() => {
    api.get('/admin/subjects').then(r => {
      const all = r.data.subjects || [];
      const deptId = user?.department?._id || user?.department;
      const mine = all.filter((s) => {
        const sDept = s.department?._id || s.department;
        return (!deptId || String(sDept) === String(deptId))
          && (!user?.semester || s.semester === user.semester);
      });
      setSubjects(mine.length ? mine : all);
    });
    load();
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.post('/concerns', form);
      setForm({ subjectId: '', attendanceDate: '', reason: '' });
      await load();
      setSent(true);
      setTimeout(() => setSent(false), 2500);
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not submit your concern. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const counts = concerns.reduce(
    (acc, c) => ({ ...acc, [c.status]: (acc[c.status] || 0) + 1 }),
    { pending: 0, approved: 0, rejected: 0 }
  );

  const tiles = [
    { key: 'pending', label: 'Pending', value: counts.pending, tone: 'text-warn' },
    { key: 'approved', label: 'Approved', value: counts.approved, tone: 'text-success' },
    { key: 'rejected', label: 'Rejected', value: counts.rejected, tone: 'text-danger' },
  ];

  return (
    <div className="space-y-6">
      {/* hero strip */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-5 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-6">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)]" />
          <div className="absolute -bottom-24 left-1/3 h-52 w-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.20),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="eyebrow">Attendance helpdesk</p>
            <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-navy sm:text-xl">
              Raise a concern, get marked present
            </h2>
            <p className="mt-1 max-w-xl text-sm text-slate-600">
              Were you present but marked absent? Tell your faculty which class it was and why — they can
              correct the record from their inbox.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-2.5">
            {tiles.map(t => (
              <div key={t.key} className="rounded-xl bg-[#F8FAFF] px-3.5 py-3 text-center ring-1 ring-slate-100">
                <div className={`text-xl font-extrabold leading-none tracking-tight ${t.tone}`}>{t.value}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  {t.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* form */}
        <section className="lg:col-span-7">
          <div className="card">
            <div className="mb-5 flex items-start gap-3">
              <span className="icon-tile"><MessageSquareText size={18} /></span>
              <div>
                <h3 className="panel-title">New concern</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Concerns go straight to the subject faculty and are kept on record.
                </p>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label htmlFor="concern-subject" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  Subject
                </label>
                <div className="relative">
                  <BookOpen size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    id="concern-subject"
                    className="input pl-9 pr-8"
                    value={form.subjectId}
                    onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
                    required
                  >
                    <option value="">Select subject</option>
                    {subjects.map(s => (
                      <option key={s._id} value={s._id}>
                        {s.name}{s.code ? ` · ${s.code}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
                {subjects.length === 0 && (
                  <p className="mt-1.5 text-[11px] text-slate-500">No subjects assigned to you yet.</p>
                )}
              </div>

              <div>
                <label htmlFor="concern-date" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  Class date
                </label>
                <div className="relative">
                  <CalendarDays size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="concern-date"
                    type="date"
                    className="input pl-9"
                    value={form.attendanceDate}
                    onChange={(e) => setForm({ ...form, attendanceDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-baseline justify-between">
                  <label htmlFor="concern-reason" className="text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                    Reason
                  </label>
                  <span className="text-[11px] text-slate-400">{form.reason.length}/400</span>
                </div>
                <textarea
                  id="concern-reason"
                  className="input min-h-[118px] resize-y"
                  maxLength={400}
                  placeholder="I was present in this class but the attendance was not marked…"
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  required
                />
              </div>

              {error && (
                <div className="flex items-start gap-2.5 rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-danger" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <button disabled={busy} className="btn-primary flex-1 justify-center">
                  {busy ? <Loader2 className="animate-spin" size={16} /> : <><Send size={15} /> Submit concern</>}
                </button>
                {sent && <span className="badge-success">Sent</span>}
              </div>
            </form>
          </div>
        </section>

        {/* list */}
        <section className="lg:col-span-5">
          <div className="card flex h-full flex-col">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="panel-title">My concerns</h3>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {concerns.length} {concerns.length === 1 ? 'total' : 'total'}
              </span>
            </div>

            {concerns.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-[#F8FAFF] px-6 py-10 text-center ring-1 ring-slate-100">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-primary ring-1 ring-blue-100">
                  <MessageSquareText size={18} />
                </span>
                <p className="mt-3 text-sm font-semibold text-navy">No concerns raised</p>
                <p className="mt-1 text-xs text-slate-500">
                  Anything you submit appears here with its review status.
                </p>
              </div>
            ) : (
              <ul className="-mr-1 max-h-[30rem] space-y-3 overflow-y-auto pr-1">
                {concerns.map(c => {
                  const meta = STATUS[c.status] || STATUS.pending;
                  return (
                    <li key={c._id} className="relative overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFF] p-3.5 pl-4">
                      <span aria-hidden className={`absolute inset-y-0 left-0 w-1 ${meta.rail}`} />
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-navy">{c.subject?.name || 'Subject'}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {c.subject?.code ? `${c.subject.code} · ` : ''}{prettyDate(c.attendanceDate)}
                          </p>
                        </div>
                        <span className={meta.cls}>
                          <meta.Icon size={12} /> {meta.label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.reason}</p>
                      {c.facultyRemarks ? (
                        <p className="mt-2 rounded-lg bg-white px-2.5 py-2 text-xs text-primary ring-1 ring-blue-100">
                          <span className="font-semibold">Faculty:</span> {c.facultyRemarks}
                        </p>
                      ) : (
                        <p className="mt-2 text-[11px] text-slate-400">{meta.note}</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
