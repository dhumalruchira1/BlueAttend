import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bluetooth,
  ShieldCheck,
  Zap,
  Users,
  BarChart3,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  Play,
  Smartphone,
  BadgeCheck,
  ChevronRight,
  Clock,
} from 'lucide-react';
import Logo from '../components/Logo.jsx';

const steps = [
  {
    icon: Bluetooth,
    tile: 'bg-blue-50 text-primary ring-blue-100',
    wrap: 'bg-white ring-blue-100',
    title: 'Start Session',
    desc: 'Faculty begins an attendance session.',
  },
  {
    icon: Smartphone,
    tile: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    wrap: 'bg-white ring-indigo-100',
    title: 'Mark via Bluetooth',
    desc: 'Students can mark attendance within range.',
  },
  {
    icon: ShieldCheck,
    tile: 'bg-emerald-50 text-success ring-emerald-100',
    wrap: 'bg-white ring-emerald-100',
    title: 'Get Confirmation',
    desc: 'Attendance is recorded instantly.',
  },
  {
    icon: BarChart3,
    tile: 'bg-violet-50 text-violet-600 ring-violet-100',
    wrap: 'bg-white ring-violet-100',
    title: 'View Reports',
    desc: 'Track attendance with easy insights.',
  },
];

const features = [
  {
    icon: Bluetooth,
    title: 'BLE Verified Sessions',
    desc: 'Short-lived, crypto-signed session tokens prove presence — impossible to proxy from home.',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    desc: 'Live socket updates mark students present the moment their device is verified.',
  },
  {
    icon: BarChart3,
    title: 'Rich Analytics',
    desc: 'Subject-wise dashboards for faculty, admins and students — with CSV exports.',
  },
  {
    icon: Users,
    title: 'Role-based Portals',
    desc: 'Separate, focused experiences for students, faculty and administrators.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by Default',
    desc: 'JWT auth, bcrypt hashing, audit logs and duplicate-attendance prevention.',
  },
  {
    icon: GraduationCap,
    title: 'Concern Workflow',
    desc: 'Students raise attendance concerns in a tap; faculty review with remarks.',
  },
];

const benefits = {
  students: [
    'Mark attendance in seconds — no roll call',
    'Subject-wise analytics and shortage alerts',
    'Raise concerns with a single tap',
    'See your live timetable in one place',
  ],
  faculty: [
    'Start a session with one click',
    'Watch attendance stream in live',
    'Approve or deny concerns with remarks',
    'Download attendance reports as CSV',
  ],
};

/* ---------------------------------- art ---------------------------------- */

function PersonBubble({ x, y, r, fill = '#3B82F6' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#ffffff" stroke="#DBEAFE" strokeWidth="2" />
      <circle cy={-r * 0.24} r={r * 0.27} fill={fill} />
      <path
        d={`M${-r * 0.44} ${r * 0.48} a ${r * 0.44} ${r * 0.44} 0 0 1 ${r * 0.88} 0 z`}
        fill={fill}
      />
    </g>
  );
}

function BluetoothMark({ x, y, size, stroke = '#ffffff', width = 1.7 }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m7 7 10 10-5 5V2l5 5L7 17" />
    </g>
  );
}

function Clipboard({ x, y, rotate = 8 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="0" y="0" width="118" height="148" rx="14" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
      <rect x="36" y="-9" width="46" height="22" rx="7" fill="#2563EB" />
      <rect x="43" y="-4" width="32" height="4" rx="2" fill="#93C5FD" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(14 ${30 + i * 34})`}>
          <rect x="0" y="0" width="20" height="20" rx="6" fill="#DBEAFE" />
          <path d="M5 10.5l4 4 6-7" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="30" y="3" width="60" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="30" y="12" width="38" height="5" rx="2.5" fill="#E2E8F0" />
        </g>
      ))}
    </g>
  );
}

function GradCap({ x, y }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-10)`}>
      <path d="M0 20 36 4l36 16-36 16z" fill="#1E3A8A" />
      <path d="M0 20 36 36l36-16v6L36 42 0 26z" fill="#1E40AF" opacity="0.95" />
      <path d="M19 30v12c0 7 34 7 34 0V30" fill="#1E40AF" />
      <path d="M70 24v26" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="70" cy="52" r="5" fill="#FBBF24" />
      <path d="M36 4 12 14" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_52%_46%,rgba(96,165,250,0.38),rgba(147,197,253,0.14)_46%,transparent_72%)]"
      />
      <svg
        viewBox="0 0 640 600"
        className="relative h-auto w-full"
        role="img"
        aria-label="Illustration of a laptop broadcasting a Bluetooth attendance session, with student profiles, an attendance-marked confirmation and a checklist."
      >
        <defs>
          <linearGradient id="ba-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="45%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="ba-deck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="ba-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
          </linearGradient>
          <filter id="ba-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* atmosphere */}
        <circle cx="330" cy="290" r="248" fill="url(#ba-glow)" opacity="0.7" />
        <circle cx="330" cy="290" r="205" fill="none" stroke="#BFDBFE" strokeWidth="1.5" opacity="0.55" />
        <circle cx="330" cy="290" r="252" fill="none" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="3 12" opacity="0.9" />
        <ellipse cx="330" cy="452" rx="196" ry="26" fill="#93C5FD" opacity="0.5" filter="url(#ba-blur)" />

        {/* wifi arcs */}
        <g className="animate-float" stroke="#3B82F6" strokeWidth="9" strokeLinecap="round" fill="none">
          <path d="M179 77a82 82 0 0 1 142 0" opacity="0.35" />
          <path d="M201 90a56 56 0 0 1 98 0" opacity="0.6" />
          <path d="M224 103a30 30 0 0 1 52 0" opacity="0.9" />
        </g>
        <circle cx="250" cy="113" r="7" fill="#2563EB" />

        {/* laptop */}
        <rect x="196" y="132" width="288" height="214" rx="17" fill="#0F172A" />
        <rect x="206" y="142" width="268" height="190" rx="10" fill="url(#ba-screen)" />
        <path d="M206 142h268v190H206z" fill="#ffffff" opacity="0.06" />
        <path d="M206 142h150L206 292z" fill="#ffffff" opacity="0.08" />
        <circle cx="340" cy="137" r="2" fill="#475569" />
        <BluetoothMark x={299} y={196} size={82} width={1.5} />

        <path d="M196 346h288l52 38H144z" fill="url(#ba-deck)" />
        <path d="M144 384h392l-9 13H153z" fill="#94A3B8" />
        <path d="M308 384h64l-7 8h-50z" fill="#CBD5E1" />

        {/* student bubbles */}
        <g className="animate-float" style={{ animationDelay: '0.4s' }}>
          <PersonBubble x={96} y={200} r={34} fill="#60A5FA" />
        </g>
        <g className="animate-float-slow" style={{ animationDelay: '1.1s' }}>
          <PersonBubble x={70} y={302} r={25} fill="#3B82F6" />
        </g>
        <g className="animate-float" style={{ animationDelay: '0.9s' }}>
          <PersonBubble x={556} y={258} r={29} fill="#818CF8" />
        </g>

        {/* graduation cap + clipboard */}
        <g className="animate-float-slow">
          <GradCap x={488} y={74} />
        </g>
        <g className="animate-float" style={{ animationDelay: '0.7s' }}>
          <Clipboard x={470} y={378} />
        </g>

        {/* sparkles */}
        <circle cx="596" cy="352" r="5" fill="#60A5FA" />
        <circle cx="36" cy="420" r="6" fill="#93C5FD" />
        <circle cx="420" cy="86" r="4" fill="#BFDBFE" />
        <circle cx="152" cy="470" r="4" fill="#60A5FA" opacity="0.7" />
      </svg>

      {/* floating confirmation card */}
      <div className="absolute left-[54%] top-[52%] flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_18px_45px_-18px_rgba(15,23,42,0.35)] ring-1 ring-slate-100 backdrop-blur animate-float-slow">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-success text-white shadow-lg shadow-emerald-200">
          <CheckCircle2 size={22} strokeWidth={2.6} />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-navy">Attendance</p>
          <p className="text-sm font-bold text-navy">Marked!</p>
        </div>
      </div>

      {/* live session chip */}
      <div className="absolute left-[-2%] top-[68%] hidden items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-navy shadow-lg shadow-blue-900/5 ring-1 ring-slate-100 backdrop-blur sm:flex">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
        </span>
        Session live · CS-101
      </div>
    </div>
  );
}

/* --------------------------------- page ---------------------------------- */

export default function Landing() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduce) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7FAFF] text-navy">
      {/* ---------------------------------- nav --------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-7">
          <Logo />
          <nav className="hidden items-center gap-9 text-[0.95rem] font-medium text-slate-600 lg:flex">
            <a href="#how" className="transition hover:text-primary">How it works</a>
            <a href="#features" className="transition hover:text-primary">Features</a>
            <a href="#benefits" className="transition hover:text-primary">Benefits</a>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-navy ring-1 ring-slate-200 transition hover:bg-slate-50 hover:ring-slate-300"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.9)] transition hover:bg-blue-700"
            >
              Get Started
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* --------------------------------- hero --------------------------------- */}
      <section className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-52 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.30),rgba(59,130,246,0)_66%)]" />
          <div className="absolute -left-56 top-16 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(147,197,253,0.35),rgba(147,197,253,0)_68%)]" />
          <div className="absolute bottom-0 left-1/3 h-[360px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(191,219,254,0.45),rgba(191,219,254,0)_70%)]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-10 pt-14 sm:px-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-14 lg:pt-20">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-2 pr-3 text-xs font-semibold text-navy shadow-[0_6px_20px_-12px_rgba(15,23,42,0.4)] ring-1 ring-slate-100 sm:text-sm">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-lightblue text-primary">
                <Bluetooth size={13} strokeWidth={2.6} />
              </span>
              BLE Verified Attendance
              <span className="ml-0.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-50 text-success ring-1 ring-emerald-100">
                <ShieldCheck size={12} strokeWidth={2.6} />
              </span>
            </div>

            <h1 className="mt-5 text-[2.7rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-navy sm:text-6xl xl:text-[4.6rem]">
              Attendance Made
              <br />
              <span className="relative inline-block text-primary">
                Smarter.
                <svg
                  aria-hidden
                  viewBox="0 0 320 22"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[0.3em] w-full"
                >
                  <path
                    d="M4 15C72 6 158 4 316 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    opacity="0.45"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.06rem] leading-relaxed text-slate-600 sm:text-lg">
              BlueAttend uses secure Bluetooth Low Energy sessions to verify presence in the
              classroom — no more roll calls, no more proxy attendance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-[0.9rem] bg-primary px-6 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_16px_32px_-14px_rgba(37,99,235,0.95)] transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Get Started
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#how"
                className="group inline-flex items-center gap-3 rounded-[0.9rem] px-5 py-3 text-[0.95rem] font-semibold text-navy ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:bg-white hover:ring-primary/40"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white shadow-inner transition group-hover:scale-105">
                  <Play size={13} className="ml-0.5 fill-current" />
                </span>
                Watch Demo
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={18} className="text-success" /> Secure Sessions
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap size={18} className="text-primary" /> Real-time Updates
              </span>
              <span className="inline-flex items-center gap-2">
                <Users size={18} className="text-primary" /> Trusted by Colleges
              </span>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: '140ms' }}>
            <HeroIllustration />
          </div>
        </div>

        {/* --------------------------- how it works card -------------------------- */}
        <div id="how" className="relative mx-auto max-w-7xl px-5 pb-4 sm:px-7">
          <div
            data-reveal
            className="rounded-[2rem] border border-white bg-white/90 px-6 py-8 shadow-[0_30px_70px_-40px_rgba(37,99,235,0.55)] backdrop-blur-sm sm:px-10 sm:py-10"
          >
            <div className="text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-[1.75rem]">
                How It Works?
              </h2>
              <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className="mx-auto mt-2 h-2 w-24 text-primary">
                <path d="M3 8C32 3 78 3 117 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
              </svg>
            </div>

            <div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((s, i) => (
                <div key={s.title} className="relative text-center">
                  <div
                    className={`mx-auto grid h-[68px] w-[68px] place-items-center rounded-full ring-[6px] ${s.tile} shadow-[0_12px_26px_-16px_rgba(37,99,235,0.9)]`}
                  >
                    <s.icon size={26} strokeWidth={2.1} />
                  </div>
                  <h3 className="mt-4 text-[1.05rem] font-bold text-navy">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-[15rem] text-sm leading-relaxed text-slate-500">
                    {s.desc}
                  </p>
                  {i < steps.length - 1 && (
                    <ChevronRight
                      aria-hidden
                      size={22}
                      className="absolute -right-4 top-6 hidden text-blue-200 lg:block"
                      strokeWidth={3}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------- features ------------------------------ */}
      <section id="features" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-7">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-lightblue px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              Features
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-[2.5rem]">
              Everything a modern campus needs
            </h2>
            <p className="mt-3 text-slate-600">
              One platform for sessions, verification, analytics and attendance concerns.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={f.title}
                data-reveal
                style={{ transitionDelay: `${(i % 3) * 90}ms` }}
                className="group relative rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_28px_50px_-30px_rgba(37,99,235,0.55)]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 text-primary ring-1 ring-blue-100 transition group-hover:from-primary group-hover:to-blue-700 group-hover:text-white">
                  <f.icon size={22} strokeWidth={2.1} />
                </div>
                <h3 className="mt-5 text-[1.05rem] font-bold text-navy">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------- benefits ----------------------------- */}
      <section id="benefits" className="relative overflow-hidden py-20 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-1/2 h-[520px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(219,234,254,0.65),rgba(219,234,254,0)_72%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-7">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary ring-1 ring-blue-100">
              Benefits
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-[2.5rem]">
              Built for the whole classroom
            </h2>
            <p className="mt-3 text-slate-600">
              Less admin, fewer disputes, and attendance records you can trust.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              { title: 'For Students', items: benefits.students, icon: GraduationCap, accent: 'text-primary bg-blue-50 ring-blue-100' },
              { title: 'For Faculty', items: benefits.faculty, icon: BadgeCheck, accent: 'text-success bg-emerald-50 ring-emerald-100' },
            ].map((panel, i) => (
              <div
                key={panel.title}
                data-reveal
                style={{ transitionDelay: `${i * 110}ms` }}
                className="rounded-3xl border border-white bg-white/85 p-7 shadow-[0_22px_60px_-40px_rgba(15,23,42,0.75)] ring-1 ring-slate-100 sm:p-9"
              >
                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ring-1 ${panel.accent}`}>
                    <panel.icon size={20} strokeWidth={2.1} />
                  </span>
                  <h3 className="text-xl font-bold text-navy">{panel.title}</h3>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {panel.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.95rem] text-slate-600">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-success ring-1 ring-emerald-100">
                        <CheckCircle2 size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { value: '< 5s', label: 'Average mark time', icon: Clock },
              { value: '100%', label: 'Proxy-proof verification', icon: ShieldCheck },
              { value: 'Live', label: 'Attendance dashboards', icon: BarChart3 },
            ].map((stat, i) => (
              <div
                key={stat.label}
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
                className="flex items-center gap-4 rounded-2xl border border-white bg-white/80 px-5 py-4 ring-1 ring-slate-100"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-lightblue text-primary">
                  <stat.icon size={18} />
                </span>
                <div>
                  <p className="text-xl font-extrabold leading-none text-navy">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------- cta --------------------------------- */}
      <section className="px-5 pb-16 sm:px-7">
        <div
          data-reveal
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-blue-600 to-blue-800 px-7 py-12 text-center shadow-[0_40px_80px_-50px_rgba(37,99,235,1)] sm:px-12 sm:py-14"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-white/10" />
            <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-white/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.22),transparent_55%)]" />
          </div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
              <Bluetooth size={13} /> Start your first session today
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-[2.5rem] sm:leading-tight">
              Ready to make attendance smarter?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-blue-100">
              Set up your department, invite faculty and run a verified BLE session in minutes.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[0.95rem] font-bold text-primary shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Get Started
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-[0.95rem] font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------- footer ------------------------------- */}
      <footer className="border-t border-slate-200/70 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-9 sm:px-7 md:flex-row">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <Logo />
            <p className="text-sm text-slate-500">Smart attendance. Verified presence.</p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm font-medium text-slate-600">
            <a href="#how" className="transition hover:text-primary">How it works</a>
            <a href="#features" className="transition hover:text-primary">Features</a>
            <a href="#benefits" className="transition hover:text-primary">Benefits</a>
            <Link to="/login" className="transition hover:text-primary">Login</Link>
          </nav>
        </div>
        <div className="border-t border-slate-200/70 py-5 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} BlueAttend — Smart Attendance. Verified Presence.
        </div>
      </footer>
    </div>
  );
}
