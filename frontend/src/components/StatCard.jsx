export default function StatCard({ icon: Icon, label, value, tint = 'blue', hint }) {
  const tints = {
    blue: 'from-blue-50 to-blue-100 text-primary ring-blue-100',
    green: 'from-emerald-50 to-emerald-100 text-success ring-emerald-100',
    amber: 'from-amber-50 to-amber-100 text-warn ring-amber-100',
    red: 'from-red-50 to-red-100 text-danger ring-red-100',
    navy: 'from-slate-100 to-slate-200 text-navy ring-slate-200',
  };
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.6)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_26px_48px_-32px_rgba(37,99,235,0.55)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_70%)]"
      />
      <div className="relative flex items-start justify-between gap-2">
        <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ring-1 ${tints[tint]}`}>
          {Icon && <Icon size={20} strokeWidth={2.1} />}
        </div>
        {hint && <span className="text-[11px] font-medium text-slate-400">{hint}</span>}
      </div>
      <div className="relative mt-4 text-[1.7rem] font-extrabold leading-none tracking-tight text-navy">
        {value}
      </div>
      <div className="relative mt-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-slate-400">
        {label}
      </div>
    </div>
  );
}
