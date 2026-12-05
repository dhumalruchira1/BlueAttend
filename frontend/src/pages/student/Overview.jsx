import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, CheckCircle2, XCircle, Percent, Calendar, Bell,
  ArrowRight, CalendarCheck, MessageSquareWarning, CalendarDays, Bluetooth,
} from 'lucide-react';
import api from '../../services/api.js';
import StatCard from '../../components/StatCard.jsx';
import { formatDate } from '../../utils/format.js';

export default function StudentOverview() {
  const [stats, setStats] = useState({ total: 0, present: 0, absent: 0, percent: 0 });
  const [recent, setRecent] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.get('/analytics/student').then(r => setStats(r.data));
    api.get('/attendance/my-history').then(r => setRecent(r.data.records.slice(0, 5)));
    api.get('/notifications').then(r => setNotifications(r.data.notifications.slice(0, 4)));
  }, []);

  const pct = Math.max(0, Math.min(100, Math.round(Number(stats.percent) || 0)));
  const R = 42;
  const C = 2 * Math.PI * R;

  return (
    <div className="space-y-6">
      {/* hero */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-6 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-8">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)]" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.22),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">Student workspace</span>
            <h2 className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2rem]">
              Attendance at a glance
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              Mark your presence with a Bluetooth tap, keep an eye on subject-wise percentages
              and raise a concern whenever something looks off.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link to="/student/mark" className="btn-primary">
                <Bluetooth size={16} /> Mark attendance
                <ArrowRight size={15} />
              </Link>
              <Link to="/student/attendance" className="btn-outline">
                My attendance
              </Link>
            </div>
          </div>

          <div className="relative mx-auto grid h-[132px] w-[132px] shrink-0 place-items-center sm:mx-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="student-ring" x1="0" y1="0" x2="1" y2="1">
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
                stroke="url(#student-ring)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C - (C * pct) / 100}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute text-center">
              <div className="text-[1.6rem] font-extrabold leading-none tracking-tight text-navy">
                {pct}%
              </div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Attendance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Total Classes" value={stats.total} tint="navy" />
        <StatCard icon={CheckCircle2} label="Present" value={stats.present} tint="green" />
        <StatCard icon={XCircle} label="Absent" value={stats.absent} tint="red" />
        <StatCard icon={Percent} label="Attendance" value={`${stats.percent}%`} tint="blue" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="panel-title">
              <span className="icon-tile h-8 w-8 rounded-lg"><Calendar size={15} /></span>
              Recent attendance
            </h3>
            <Link to="/student/attendance" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-blue-700">
              View all <ArrowRight size={13} />
            </Link>
          </div>

          {recent.length === 0 ? (
            <p className="rounded-xl bg-[#F8FAFF] px-4 py-6 text-center text-sm text-slate-500">
              No records yet.
            </p>
          ) : (
            <div className="space-y-2">
              {recent.map(r => (
                <div key={r._id} className="card-row">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-navy">{r.subject?.name}</div>
                    <div className="text-xs text-slate-500">{formatDate(r.date)}</div>
                  </div>
                  <span className={r.status === 'present' ? 'badge-success' : 'badge-danger'}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="panel-title">
              <span className="icon-tile h-8 w-8 rounded-lg"><Bell size={15} /></span>
              Notifications
            </h3>
          </div>

          {notifications.length === 0 ? (
            <p className="rounded-xl bg-[#F8FAFF] px-4 py-6 text-center text-sm text-slate-500">
              No notifications.
            </p>
          ) : (
            <div className="space-y-2">
              {notifications.map(n => (
                <div key={n._id} className="rounded-xl border border-slate-100 bg-[#F8FAFF] px-3.5 py-3">
                  <div className="text-sm font-semibold text-navy">{n.title}</div>
                  <div className="mt-0.5 text-xs leading-relaxed text-slate-500">{n.message}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="panel-title mb-4">
          <span className="icon-tile h-8 w-8 rounded-lg"><ArrowRight size={15} /></span>
          Quick actions
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { to: '/student/mark', label: 'Mark attendance', desc: 'Verify via Bluetooth', icon: CalendarCheck },
            { to: '/student/concerns', label: 'Raise a concern', desc: 'Flag a missing record', icon: MessageSquareWarning },
            { to: '/student/timetable', label: 'View timetable', desc: 'See your week', icon: CalendarDays },
          ].map((a) => (
            <Link
              key={a.to}
              to={a.to}
              className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-[#F8FAFF] p-3.5 transition hover:-translate-y-0.5 hover:border-blue-100 hover:bg-white hover:shadow-[0_18px_36px_-26px_rgba(37,99,235,0.6)]"
            >
              <span className="icon-tile h-9 w-9 rounded-lg transition group-hover:from-primary group-hover:to-blue-700 group-hover:text-white">
                <a.icon size={16} />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-navy">{a.label}</div>
                <div className="truncate text-[11px] text-slate-500">{a.desc}</div>
              </div>
              <ArrowRight size={14} className="ml-auto shrink-0 text-slate-300 transition group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
