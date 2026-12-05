import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Logo from '../components/Logo.jsx';
import { Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function DashboardLayout() {
  const { user } = useAuth();
  const title =
    user?.role === 'student' ? 'Student Dashboard'
      : user?.role === 'faculty' ? 'Faculty Dashboard'
        : 'Admin Dashboard';
  const initials = (user?.name || 'U')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="relative flex min-h-screen bg-[#F7FAFF]">
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.12),transparent_62%)]" />

      <Sidebar />

      <div className="relative min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="shrink-0 lg:hidden">
                <Logo size="sm" to={`/${user?.role || ''}`} showText={false} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate text-base font-extrabold tracking-tight text-navy sm:text-lg">
                    {title}
                  </h1>
                  <span className="hidden badge-info capitalize sm:inline-flex">{user?.role}</span>
                </div>
                <p className="truncate text-xs text-slate-500">
                  Welcome back, {user?.name?.split(' ')[0]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200 md:inline-flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Live sync
              </span>

              <button
                aria-label="Notifications"
                className="relative grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-600 ring-1 ring-slate-200 transition hover:text-primary hover:ring-primary/40"
              >
                <Bell size={18} />
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-white" />
              </button>

              <div className="hidden items-center gap-2.5 rounded-xl bg-white py-1.5 pl-1.5 pr-3 ring-1 ring-slate-200 sm:flex">
                <span className="avatar h-8 w-8">{initials}</span>
                <div className="leading-tight">
                  <p className="max-w-[10rem] truncate text-xs font-bold text-navy">{user?.name}</p>
                  <p className="text-[11px] capitalize text-slate-500">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
