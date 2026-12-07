import { useEffect, useState } from 'react';
import api from '../../services/api.js';
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageSquareText,
  MessageSquareWarning,
  Send,
  XCircle,
} from 'lucide-react';

const STATUS = {
  pending: { label: 'Pending', cls: 'badge-warn', Icon: Clock3 },
  approved: { label: 'Approved', cls: 'badge-success', Icon: CheckCircle2 },
  rejected: { label: 'Rejected', cls: 'badge-danger', Icon: XCircle },
};

const prettyDate = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase() || 'ST';

export default function FacultyConcerns() {
  const [concerns, setConcerns] = useState([]);
  const [remarks, setRemarks] = useState({});

  const load = () => api.get('/concerns/faculty').then(r => setConcerns(r.data.concerns));
  useEffect(load, []);

  const resolve = async (id, action) => {
    await api.patch(`/concerns/${id}/resolve`, { action, remarks: remarks[id] || '' });
    load();
  };

  const pending = concerns.filter(c => c.status === 'pending');
  const resolved = concerns.filter(c => c.status !== 'pending');

  const tiles = [
    { key: 'pending', label: 'Pending', value: pending.length, tone: 'text-warn' },
    { key: 'approved', label: 'Approved', value: concerns.filter(c => c.status === 'approved').length, tone: 'text-success' },
    { key: 'rejected', label: 'Rejected', value: concerns.filter(c => c.status === 'rejected').length, tone: 'text-danger' },
  ];

  return (
    <div className="space-y-6">
      {/* header strip */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-5 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-6">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)]" />
          <div className="absolute -bottom-24 left-1/3 h-52 w-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.20),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3.5">
            <span className="icon-tile"><MessageSquareWarning size={18} /></span>
            <div className="min-w-0">
              <p className="eyebrow">Concern inbox</p>
              <h2 className="mt-1.5 text-lg font-extrabold tracking-tight text-navy sm:text-xl">
                Review attendance concerns
              </h2>
              <p className="mt-1 max-w-xl text-sm text-slate-600">
                Approving a concern marks the student present for that class and notifies them straight away.
              </p>
            </div>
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

      {/* pending queue */}
      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="panel-title">
            <span className="icon-tile h-8 w-8 rounded-lg"><Clock3 size={15} /></span>
            Waiting for review
          </h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {pending.length} {pending.length === 1 ? 'request' : 'requests'}
          </span>
        </div>

        {pending.length === 0 ? (
          <div className="card flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFF] py-12 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-success ring-1 ring-emerald-100">
              <CheckCircle2 size={18} />
            </span>
            <p className="mt-3 text-sm font-semibold text-navy">You're all caught up</p>
            <p className="mt-1 max-w-sm text-xs text-slate-500">
              New concerns from your subjects land here the moment a student raises them.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map(c => (
              <article
                key={c._id}
                className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 pl-5 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] transition duration-300 hover:border-blue-100 hover:shadow-[0_20px_40px_-30px_rgba(37,99,235,0.6)] sm:p-5 sm:pl-6"
              >
                <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-warn" />

                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-3">
                      <span className="avatar h-10 w-10 text-xs">{initials(c.student?.name)}</span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-navy">{c.student?.name || 'Student'}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {c.student?.rollNumber || c.student?.email || '—'}
                        </p>
                      </div>
                      <span className="badge-warn ml-auto shrink-0 lg:hidden">Pending</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8FAFF] px-2.5 py-1 ring-1 ring-slate-100">
                        <MessageSquareText size={12} className="text-primary" />
                        {c.subject?.name || 'Subject'}
                        {c.subject?.code ? ` · ${c.subject.code}` : ''}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8FAFF] px-2.5 py-1 ring-1 ring-slate-100">
                        <CalendarDays size={12} className="text-primary" />
                        {prettyDate(c.attendanceDate)}
                      </span>
                    </div>

                    <p className="mt-3 rounded-xl border-l-2 border-blue-200 bg-[#F8FAFF] px-3.5 py-3 text-sm leading-relaxed text-slate-600">
                      {c.reason}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-slate-100 bg-[#F8FAFF] p-3.5 lg:w-80">
                    <div className="mb-1.5 flex items-baseline justify-between">
                      <label
                        htmlFor={`remarks-${c._id}`}
                        className="text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400"
                      >
                        Remarks
                      </label>
                      <span className="text-[11px] text-slate-400">optional</span>
                    </div>
                    <input
                      id={`remarks-${c._id}`}
                      className="input bg-white"
                      placeholder="Why this was approved or rejected"
                      value={remarks[c._id] || ''}
                      onChange={(e) => setRemarks({ ...remarks, [c._id]: e.target.value })}
                    />

                    <div className="mt-2.5 flex gap-2">
                      <button
                        onClick={() => resolve(c._id, 'approve')}
                        className="btn-primary flex-1 justify-center"
                      >
                        <CheckCircle2 size={15} /> Approve
                      </button>
                      <button
                        onClick={() => resolve(c._id, 'reject')}
                        className="btn-danger flex-1 justify-center"
                      >
                        <XCircle size={15} /> Reject
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* resolved history */}
      <div className="card">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="panel-title">
            <span className="icon-tile h-8 w-8 rounded-lg"><Send size={15} /></span>
            Resolved history
          </h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {resolved.length} {resolved.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        {resolved.length === 0 ? (
          <p className="rounded-xl bg-[#F8FAFF] px-4 py-6 text-center text-sm text-slate-500">
            Approved and rejected concerns will be listed here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">
                  <th className="py-2 pr-3 font-bold">Student</th>
                  <th className="pr-3 font-bold">Subject</th>
                  <th className="pr-3 font-bold">Class date</th>
                  <th className="pr-3 font-bold">Status</th>
                  <th className="font-bold">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {resolved.map(c => {
                  const meta = STATUS[c.status] || STATUS.approved;
                  return (
                    <tr key={c._id} className="border-b border-slate-50 align-top last:border-0">
                      <td className="py-3 pr-3">
                        <span className="font-medium text-navy">{c.student?.name || '—'}</span>
                        {c.student?.rollNumber && (
                          <span className="ml-1.5 text-[11px] text-slate-400">{c.student.rollNumber}</span>
                        )}
                      </td>
                      <td className="pr-3 text-slate-600">
                        {c.subject?.name || '—'}
                        {c.subject?.code && <span className="ml-1.5 text-[11px] text-slate-400">{c.subject.code}</span>}
                      </td>
                      <td className="whitespace-nowrap pr-3 text-slate-600">{prettyDate(c.attendanceDate)}</td>
                      <td className="pr-3">
                        <span className={meta.cls}>
                          <meta.Icon size={12} /> {meta.label}
                        </span>
                      </td>
                      <td className="max-w-[16rem] text-xs text-slate-500">
                        {c.facultyRemarks || '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
