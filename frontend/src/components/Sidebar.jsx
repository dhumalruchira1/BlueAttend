import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  LayoutDashboard, CalendarCheck, History, MessageSquareWarning,
  CalendarDays, User, Radio, ListChecks, Users, FileBarChart,
  Building2, BookOpen, Clock, ClipboardList, GraduationCap, LogOut
} from 'lucide-react';

const NAV = {
  student: [
    { to: '/student', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/student/mark', label: 'Mark Attendance', icon: CalendarCheck },
    { to: '/student/attendance', label: 'My Attendance', icon: History },
    { to: '/student/concerns', label: 'Raise Concern', icon: MessageSquareWarning },
    { to: '/student/timetable', label: 'Timetable', icon: CalendarDays },
    { to: '/student/profile', label: 'Profile', icon: User },
  ],
  faculty: [
    { to: '/faculty', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/faculty/start', label: 'Start Attendance', icon: Radio },
    { to: '/faculty/live', label: 'Live Attendance', icon: Users },
    { to: '/faculty/manual', label: 'Manual Attendance', icon: ListChecks },
    { to: '/faculty/concerns', label: 'Student Concerns', icon: MessageSquareWarning },
    { to: '/faculty/reports', label: 'Reports', icon: FileBarChart },
    { to: '/faculty/profile', label: 'Profile', icon: User },
  ],
  admin: [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/students', label: 'Students', icon: GraduationCap },
    { to: '/admin/faculty', label: 'Faculty', icon: Users },
    { to: '/admin/departments', label: 'Departments', icon: Building2 },
    { to: '/admin/subjects', label: 'Subjects', icon: BookOpen },
    { to: '/admin/timetable', label: 'Timetable', icon: Clock },
    { to: '/admin/attendance', label: 'Attendance Records', icon: ClipboardList },
    { to: '/admin/reports', label: 'Reports', icon: FileBarChart },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const items = NAV[user?.role] || [];
  const initials = (user?.name || 'U')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 flex-col border-r border-slate-100 bg-white lg:flex">
      <div className="px-5 pb-5 pt-6">
        <Logo />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-2">
        <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Menu
        </p>
        <div className="space-y-1">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-[0_12px_26px_-16px_rgba(37,99,235,1)]'
                    : 'text-slate-600 hover:bg-[#F8FAFF] hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg transition ${
                      isActive ? 'bg-white/15 text-white' : 'text-slate-400 group-hover:bg-blue-50 group-hover:text-primary'
                    }`}
                  >
                    <i.icon size={16} />
                  </span>
                  <span className="truncate">{i.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="border-t border-slate-100 p-3">
        <div className="rounded-2xl border border-slate-100 bg-[#F8FAFF] p-3">
          <div className="flex items-center gap-2.5">
            <span className="avatar">{initials}</span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-navy">{user?.name}</div>
              <div className="text-[11px] capitalize text-slate-500">{user?.role}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 transition hover:text-danger hover:ring-red-200"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
