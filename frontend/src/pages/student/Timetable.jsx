import { Fragment } from 'react';
import { CalendarOff, Coffee, Info, UserRound } from 'lucide-react';
import { timetableMeta, days, subjects, periods, reference } from '../../data/timetable.js';

const tints = {
  pink: 'border-pink-200 bg-pink-50 text-pink-900',
  orange: 'border-orange-200 bg-orange-50 text-orange-900',
  blue: 'border-blue-200 bg-blue-50 text-blue-900',
  green: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  slate: 'border-slate-200 bg-slate-100 text-slate-700',
  indigo: 'border-indigo-200 bg-indigo-50 text-indigo-900',
  violet: 'border-violet-200 bg-violet-50 text-violet-900',
  sky: 'border-sky-200 bg-sky-50 text-sky-900',
  amber: 'border-amber-200 bg-amber-50 text-amber-900',
  teal: 'border-teal-200 bg-teal-50 text-teal-900',
  plain: 'border-slate-200 bg-white text-slate-600',
};

function Slot({ id }) {
  if (!id) {
    return (
      <div
        aria-hidden
        className="min-h-[84px] rounded-xl border border-dashed border-slate-200 bg-white/60"
      />
    );
  }

  const s = subjects[id];
  const title = [s.name || s.short, s.code, s.faculty].filter(Boolean).join(' · ');

  return (
    <div
      title={title}
      className={`flex min-h-[84px] flex-col justify-center rounded-xl border px-2.5 py-2 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-26px_rgba(15,23,42,0.7)] ${
        tints[s.tint] || tints.plain
      }`}
    >
      <span className="text-[12px] font-extrabold leading-tight">{s.short}</span>
      {s.code && (
        <span className="mt-0.5 truncate text-[10px] font-semibold opacity-75">{s.code}</span>
      )}
      {s.faculty && (
        <span className="truncate text-[10px] leading-tight opacity-75">{s.faculty}</span>
      )}
    </div>
  );
}

export default function Timetable() {
  return (
    <div className="space-y-5">
      {/* header */}
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-5 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-6">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)]" />
          <div className="absolute -bottom-28 left-1/4 h-56 w-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.20),transparent_70%)]" />
        </div>

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <span className="eyebrow">Class timetable</span>
            <h2 className="mt-1.5 text-lg font-extrabold leading-tight tracking-tight text-navy sm:text-xl">
              {timetableMeta.course}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{timetableMeta.school}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="badge-info">{timetableMeta.year}</span>
              <span className="badge-warn">WEF {timetableMeta.wef}</span>
              <span className="badge-success">
                <CalendarOff size={12} /> Sat &amp; Sun holiday
              </span>
            </div>
          </div>

          <div className="shrink-0 rounded-xl bg-[#F8FAFF] px-3.5 py-3 ring-1 ring-slate-100">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
              <UserRound size={12} /> Class co-ordinator
            </div>
            <div className="mt-1 text-sm font-semibold text-navy">{timetableMeta.coordinator}</div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              {timetableMeta.floor} · Div B
            </div>
          </div>
        </div>
      </section>

      {/* week grid */}
      <section className="card">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="panel-title">Weekly schedule</h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Monday – Friday
          </span>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="min-w-[880px]">
            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: '112px repeat(5, minmax(150px, 1fr))' }}
            >
              <div className="flex items-center rounded-xl bg-white px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 ring-1 ring-slate-100">
                Time
              </div>
              {days.map(d => (
                <div
                  key={d}
                  className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-3 py-2 ring-1 ring-slate-100"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-navy">
                    {d}
                  </span>
                </div>
              ))}

              {periods.map(p =>
                p.lunch ? (
                  <div
                    key={p.time}
                    className="col-span-6 flex items-center justify-center gap-2 rounded-xl border border-dashed border-amber-200 bg-amber-50/70 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-700"
                  >
                    <Coffee size={13} /> Lunch break · {p.time}
                  </div>
                ) : (
                  <Fragment key={p.time}>
                    <div className="flex min-h-[84px] flex-col justify-center rounded-xl bg-[#F8FAFF] px-2.5 ring-1 ring-slate-100">
                      <span className="text-[11px] font-bold leading-tight text-navy">{p.time}</span>
                      <span className="mt-0.5 text-[10px] text-slate-400">50 min</span>
                    </div>
                    {p.cells.map((c, i) => <Slot key={`${p.time}-${i}`} id={c} />)}
                  </Fragment>
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#F8FAFF] px-3.5 py-2.5 text-[11px] text-slate-500 ring-1 ring-slate-100">
          <Info size={14} className="mt-0.5 shrink-0 text-slate-400" />
          <span>
            Dashed slots are free periods. Classes end at 4:00 pm; colloquium and seminar
            sessions are announced separately.
          </span>
        </div>
      </section>

      {/* faculty + subject codes */}
      <section className="card">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="panel-title">Faculty &amp; subject codes</h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Reference
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">
                <th className="py-2 pr-3">Code</th>
                <th className="pr-3">Faculty name</th>
                <th className="pr-3">Subject name</th>
                <th>Subject code</th>
              </tr>
            </thead>
            <tbody>
              {reference.map(r => (
                <tr key={`${r.key}-${r.code}-${r.faculty}`} className="border-b border-slate-50 last:border-0">
                  <td className="py-2 pr-3">
                    <span
                      className={`inline-flex min-w-[2.75rem] justify-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${
                        tints[r.tint] || tints.plain
                      }`}
                    >
                      {r.key}
                    </span>
                  </td>
                  <td className="pr-3 text-slate-600">{r.faculty}</td>
                  <td className="pr-3 font-medium text-navy">{r.subject}</td>
                  <td className="whitespace-nowrap font-semibold text-slate-500">{r.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
