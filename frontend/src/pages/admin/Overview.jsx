import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, GraduationCap, Building2, Radio, ArrowRight, Loader2, FileBarChart, BookOpen,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../services/api.js';
import StatCard from '../../components/StatCard.jsx';

export default function AdminOverview() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/analytics/admin').then(r => setData(r.data)); }, []);

  if (!data) {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-5 py-8 text-sm text-slate-500">
        <Loader2 className="animate-spin" size={16} /> Loading…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* hero */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-gradient-to-br from-primary via-blue-600 to-blue-800 p-6 text-white shadow-[0_30px_70px_-50px_rgba(37,99,235,1)] sm:p-8">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-16 -top-24 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-white/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.18),transparent_58%)]" />
        </div>

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100">
              Admin console
            </span>
            <h2 className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight sm:text-[2rem]">
              Your campus, in one place
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100 sm:text-[0.95rem]">
              Manage students, faculty, subjects and timetables — and keep an eye on how
              attendance is trending across departments.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/admin/students"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Manage students <ArrowRight size={15} />
              </Link>
              <Link
                to="/admin/reports"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
              >
                <FileBarChart size={15} /> Reports
              </Link>
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: 'Students', value: data.students },
              { label: 'Faculty', value: data.faculty },
              { label: 'Departments', value: data.departments },
            ].map((t) => (
              <div
                key={t.label}
                className="min-w-[5.5rem] rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/20 backdrop-blur-sm"
              >
                <div className="text-xl font-extrabold leading-none tracking-tight">{t.value}</div>
                <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-blue-100">
                  {t.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={GraduationCap} label="Students" value={data.students} tint="navy" />
        <StatCard icon={Users} label="Faculty" value={data.faculty} tint="blue" />
        <StatCard icon={Building2} label="Departments" value={data.departments} tint="green" />
        <StatCard icon={Radio} label="Sessions" value={data.sessions} tint="amber" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="card">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="panel-title">
              <span className="icon-tile h-8 w-8 rounded-lg"><BarChartMinimal /></span>
              Department sizes
            </h3>
            <span className="badge-info">students</span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.deptStats} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="admin-bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" vertical={false} stroke="#EEF2F7" />
                <XAxis
                  dataKey="code"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: '#94A3B8' }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                  tick={{ fontSize: 12, fill: '#94A3B8' }}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(37,99,235,0.06)' }}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 12px 30px -18px rgba(15,23,42,0.5)',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="count" fill="url(#admin-bar)" radius={[8, 8, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="panel-title mb-4">
            <span className="icon-tile h-8 w-8 rounded-lg"><BookOpen size={15} /></span>
            Manage
          </h3>
          <div className="space-y-2">
            {[
              { to: '/admin/students', label: 'Students', icon: GraduationCap },
              { to: '/admin/faculty', label: 'Faculty', icon: Users },
              { to: '/admin/subjects', label: 'Subjects', icon: BookOpen },
              { to: '/admin/timetable', label: 'Timetable', icon: Radio },
            ].map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-[#F8FAFF] px-3.5 py-2.5 transition hover:border-blue-100 hover:bg-white"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-lightblue text-primary">
                  <a.icon size={15} />
                </span>
                <span className="text-sm font-semibold text-navy">{a.label}</span>
                <ArrowRight size={14} className="ml-auto text-slate-300 transition group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BarChartMinimal() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 20V10M12 20V4M20 20v-6" />
    </svg>
  );
}
