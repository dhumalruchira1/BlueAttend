import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Radio, CheckCircle2, XCircle, ArrowRight, Play, MessageSquareWarning } from 'lucide-react';
import api from '../../services/api.js';
import StatCard from '../../components/StatCard.jsx';

export default function FacultyOverview() {
  const [stats, setStats] = useState({ totalStudents: 0, classesTaken: 0, present: 0, absent: 0 });
  const [sessions, setSessions] = useState([]);
  const [concerns, setConcerns] = useState([]);

  useEffect(() => {
    api.get('/analytics/faculty').then(r => setStats(r.data));
    api.get('/attendance/sessions/active').then(r => setSessions(r.data.sessions));
    api.get('/concerns/faculty').then(r => setConcerns(r.data.concerns.filter(c => c.status === 'pending')));
  }, []);

  return (
    <div className="space-y-6">
      {/* hero */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-6 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-8">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)]" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.22),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">Faculty workspace</span>
            <h2 className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2rem]">
              Run a verified session in seconds
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              Start a BLE session, watch students arrive in real time and clear pending
              attendance concerns — all from one place.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link to="/faculty/start" className="btn-primary">
                <Play size={15} className="fill-current" /> Start attendance
              </Link>
              <Link to="/faculty/live" className="btn-outline">
                <Radio size={15} /> Live view
              </Link>
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3">
            {[
              { label: 'Live sessions', value: sessions.length, icon: Radio, tone: 'text-primary bg-lightblue ring-blue-100' },
              { label: 'Pending concerns', value: concerns.length, icon: MessageSquareWarning, tone: 'text-warn bg-amber-50 ring-amber-100' },
            ].map((t) => (
              <div
                key={t.label}
                className="w-[8.5rem] rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.7)]"
              >
                <span className={`grid h-9 w-9 place-items-center rounded-lg ring-1 ${t.tone}`}>
                  <t.icon size={16} />
                </span>
                <div className="mt-3 text-2xl font-extrabold leading-none tracking-tight text-navy">{t.value}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Students" value={stats.totalStudents} tint="navy" />
        <StatCard icon={Radio} label="Classes Taken" value={stats.classesTaken} tint="blue" />
        <StatCard icon={CheckCircle2} label="Present" value={stats.present} tint="green" />
        <StatCard icon={XCircle} label="Absent" value={stats.absent} tint="red" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="panel-title">
              <span className="icon-tile h-8 w-8 rounded-lg"><Radio size={15} /></span>
              Active sessions
            </h3>
            <Link to="/faculty/start" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-blue-700">
              Start new <ArrowRight size={13} />
            </Link>
          </div>

          {sessions.length === 0 ? (
            <p className="rounded-xl bg-[#F8FAFF] px-4 py-6 text-center text-sm text-slate-500">
              No active sessions.
            </p>
          ) : (
            <div className="space-y-2">
              {sessions.map(s => (
                <div key={s._id} className="card-row">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-navy">{s.subject.name}</div>
                    <div className="text-xs text-slate-500">{s.room}</div>
                  </div>
                  <Link
                    to="/faculty/live"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-lightblue px-2.5 py-1 text-xs font-semibold text-primary ring-1 ring-blue-100 transition hover:bg-primary hover:text-white"
                  >
                    Live <ArrowRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="panel-title">
              <span className="icon-tile h-8 w-8 rounded-lg"><MessageSquareWarning size={15} /></span>
              Pending concerns
            </h3>
            <Link to="/faculty/concerns" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-blue-700">
              View all <ArrowRight size={13} />
            </Link>
          </div>

          {concerns.length === 0 ? (
            <p className="rounded-xl bg-[#F8FAFF] px-4 py-6 text-center text-sm text-slate-500">
              All caught up!
            </p>
          ) : (
            <div className="space-y-2">
              {concerns.slice(0, 4).map(c => (
                <div key={c._id} className="card-row">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-navy">{c.student?.name}</div>
                    <div className="truncate text-xs text-slate-500">{c.subject?.name} · {c.attendanceDate}</div>
                  </div>
                  <span className="badge-warn shrink-0">pending</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
