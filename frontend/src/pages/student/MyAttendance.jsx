import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowRight, CheckCircle2, AlertTriangle, CalendarClock, LayoutGrid } from 'lucide-react';
import api from '../../services/api.js';
import { formatDate } from '../../utils/format.js';

const TARGET = 75;
const MAX_SEGMENTS = 16;

function ClassSegments({ present, total, pct }) {
  const label = `${present} of ${total} classes attended`;

  if (!total) {
    return <div className="h-2 rounded-full bg-slate-100" aria-hidden />;
  }

  const tone = pct >= TARGET ? 'bg-success' : 'bg-warn';

  if (total <= MAX_SEGMENTS) {
    return (
      <div className="flex gap-1" role="img" aria-label={label}>
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-2 flex-1 rounded-[3px] ${i < present ? tone : 'bg-slate-200'}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-200" role="img" aria-label={label}>
      <div className={`h-full rounded-full ${tone}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function MyAttendance() {
  const [records, setRecords] = useState([]);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    api.get('/attendance/my-history').then(r => setRecords(r.data.records));
    api.get('/attendance/my-subject-wise').then(r => setSubjects(r.data.subjects));
  }, []);

  const totalClasses = records.length;
  const attended = records.filter(r => r.status === 'present').length;
  const missed = totalClasses - attended;
  const percent = totalClasses ? Math.round((attended / totalClasses) * 100) : 0;
  const toTarget = Math.max(0, Math.ceil((TARGET / 100) * totalClasses) - attended);

  const rows = subjects.map(s => {
    const total = s.total || 0;
    const present = s.present || 0;
    const pct = total ? Math.round((present / total) * 100) : 0;
    return {
      id: s._id,
      name: s.subject?.name || 'Subject',
      code: s.subject?.code || '',
      present,
      total,
      pct,
      need: Math.max(0, Math.ceil((TARGET / 100) * total) - present),
    };
  });

  const atRisk = rows
    .filter(r => r.total > 0 && r.pct < TARGET)
    .sort((a, b) => b.need - a.need || a.pct - b.pct);
  const worst = atRisk[0];

  const monthly = records.reduce((acc, r) => {
    const m = r.date.slice(0, 7);
    if (!acc[m]) acc[m] = { month: m, present: 0, absent: 0 };
    if (r.status === 'present') acc[m].present += 1; else acc[m].absent += 1;
    return acc;
  }, {});
  const chartData = Object.values(monthly)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(m => ({
      ...m,
      label: new Date(`${m.month}-01`).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    }));

  const R = 42;
  const C = 2 * Math.PI * R;

  const kpis = [
    { label: 'Classes held', value: totalClasses, tone: 'text-navy' },
    { label: 'Attended', value: attended, tone: 'text-success' },
    { label: 'Missed', value: missed, tone: 'text-danger' },
    { label: `To ${TARGET}%`, value: toTarget, tone: 'text-navy' },
  ];

  return (
    <div className="space-y-6">
      {/* hero: ring + KPI tiles + shortfall strip */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-5 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-6">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)]" />
          <div className="absolute -bottom-24 left-1/4 h-56 w-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.20),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-7">
          <div className="relative mx-auto grid h-[150px] w-[150px] shrink-0 place-items-center sm:mx-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="attendance-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r={R} fill="none" stroke="#EFF6FF" strokeWidth="9" />
              <circle
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke="url(#attendance-ring)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C - (C * percent) / 100}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute text-center">
              <div className="text-[1.85rem] font-extrabold leading-none tracking-tight text-navy">
                {percent}%
              </div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Overall
              </div>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-extrabold tracking-tight text-navy sm:text-xl">
              {totalClasses === 0
                ? 'No classes recorded yet'
                : `${attended} of ${totalClasses} ${totalClasses === 1 ? 'class' : 'classes'} attended this semester`}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              You need {TARGET}% in every subject to sit the semester exam.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {kpis.map(k => (
                <div key={k.label} className="rounded-xl bg-[#F8FAFF] px-3.5 py-3 ring-1 ring-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-[0.11em] text-slate-400">
                    {k.label}
                  </div>
                  <div className={`mt-1 text-xl font-extrabold leading-none tracking-tight ${k.tone}`}>
                    {k.value}
                  </div>
                </div>
              ))}
            </div>

            {totalClasses === 0 ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F8FAFF] px-3.5 py-3 text-sm text-slate-600 ring-1 ring-slate-100">
                <CalendarClock size={16} className="mt-0.5 shrink-0 text-slate-400" />
                <span>Nothing marked yet — tap your first session from Mark attendance.</span>
              </div>
            ) : worst ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50 px-3.5 py-3 text-sm font-medium text-amber-900 ring-1 ring-amber-100">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-warn" />
                <span>
                  {worst.code ? `${worst.code} ` : ''}{worst.name} is at {worst.pct}% —{' '}
                  {worst.need} {worst.need === 1 ? 'class' : 'classes'} short of the {TARGET}% requirement.
                  {atRisk.length > 1 && (
                    <span className="font-normal text-amber-800">
                      {' '}Plus {atRisk.length - 1} more below target.
                    </span>
                  )}
                </span>
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-emerald-50 px-3.5 py-3 text-sm font-medium text-emerald-900 ring-1 ring-emerald-100">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success" />
                <span>Every subject is above the {TARGET}% requirement — keep it up.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* subject grid */}
      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="panel-title">
            <span className="icon-tile h-8 w-8 rounded-lg"><LayoutGrid size={15} /></span>
            Subject-wise attendance
          </h3>
          <Link
            to="/student/timetable"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-blue-700"
          >
            Timetable <ArrowRight size={13} />
          </Link>
        </div>

        {rows.length === 0 ? (
          <div className="card text-center text-sm text-slate-500">No subject data yet.</div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map(r => (
              <div
                key={r.id}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_20px_40px_-30px_rgba(37,99,235,0.6)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">{r.name}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{r.code || 'No code'}</p>
                  </div>
                  <span className={r.total === 0 ? 'badge-info' : r.pct >= TARGET ? 'badge-success' : 'badge-warn'}>
                    {r.total === 0 ? 'No data' : `${r.pct}%`}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="text-xs text-slate-500">
                    {r.present} of {r.total} {r.total === 1 ? 'class' : 'classes'}
                  </span>
                  {r.need > 0 ? (
                    <span className="text-[11px] font-semibold text-warn">{r.need} short</span>
                  ) : (
                    <span className="text-[11px] font-semibold text-success">On track</span>
                  )}
                </div>

                <div className="mt-2">
                  <ClassSegments present={r.present} total={r.total} pct={r.pct} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* monthly trend */}
      <div className="card">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="panel-title">Monthly trend</h3>
          <div className="flex items-center gap-4 text-[11px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-success" /> Present
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-danger" /> Absent
            </span>
          </div>
        </div>

        {chartData.length === 0 ? (
          <p className="rounded-xl bg-[#F8FAFF] px-4 py-10 text-center text-sm text-slate-500">
            Nothing to chart yet.
          </p>
        ) : (
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={chartData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
                <XAxis
                  dataKey="label"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#94A3B8' }}
                />
                <YAxis
                  fontSize={12}
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  width={28}
                  tick={{ fill: '#94A3B8' }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 12px 30px -18px rgba(15,23,42,0.45)',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="present" name="Present" fill="#16A34A" radius={[6, 6, 2, 2]} maxBarSize={38} />
                <Bar dataKey="absent" name="Absent" fill="#DC2626" radius={[6, 6, 2, 2]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* full history */}
      <div className="card">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="panel-title">Full history</h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {records.length} {records.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">
                <th className="py-2 pr-3 font-bold">Date</th>
                <th className="pr-3 font-bold">Subject</th>
                <th className="pr-3 font-bold">Method</th>
                <th className="font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map(r => (
                <tr key={r._id} className="border-b border-slate-50 last:border-0">
                  <td className="whitespace-nowrap py-2.5 pr-3 text-slate-600">{formatDate(r.date)}</td>
                  <td className="pr-3">
                    <span className="font-medium text-navy">{r.subject?.name || '—'}</span>
                    {r.subject?.code && (
                      <span className="ml-1.5 text-[11px] text-slate-400">{r.subject.code}</span>
                    )}
                  </td>
                  <td className="pr-3 capitalize text-slate-600">{r.method}</td>
                  <td>
                    <span className={r.status === 'present' ? 'badge-success' : 'badge-danger'}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {records.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500">No records yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
