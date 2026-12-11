import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Download, FileBarChart, Loader2, RefreshCw } from 'lucide-react';
import api from '../../services/api.js';

export default function FacultyReports() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const r = await api.get('/admin/attendance');
      setRecords(r.data.records || []);
    } catch (e) {
      setError(
        e?.response?.data?.message || 'Could not load attendance records. The server may be waking up.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const counts = useMemo(() => {
    const present = records.filter((r) => r.status === 'present').length;
    return { total: records.length, present, absent: records.length - present };
  }, [records]);

  const downloadCSV = () => {
    const rows = [['Student', 'Roll', 'Subject', 'Date', 'Status', 'Method']];
    records.forEach((r) =>
      rows.push([r.student?.name, r.student?.rollNumber, r.subject?.name, r.date, r.status, r.method])
    );
    const csv = rows.map((r) => r.map((v) => `"${v ?? ''}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `attendance-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-6 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-8">
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">Reports</span>
            <h2 className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2rem]">
              Attendance you recorded
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every manual and beacon record from your classes. Export the list to a CSV file for
              your records.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-3">
            {[
              { label: 'Records', value: counts.total },
              { label: 'Present', value: counts.present },
              { label: 'Absent', value: counts.absent },
            ].map((t) => (
              <div
                key={t.label}
                className="w-[6.5rem] rounded-2xl border border-slate-100 bg-white p-3.5 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.7)]"
              >
                <div className="text-xl font-extrabold leading-none tracking-tight text-navy">{t.value}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  {t.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="panel-title">
            <span className="icon-tile h-8 w-8 rounded-lg"><FileBarChart size={15} /></span>
            Attendance records
          </h3>
          <div className="flex gap-2">
            <button onClick={load} className="btn-outline">
              <RefreshCw size={14} /> Refresh
            </button>
            <button onClick={downloadCSV} disabled={!records.length} className="btn-primary">
              <Download size={15} /> Export CSV
            </button>
          </div>
        </div>

        {error && (
          <p className="mb-3 flex items-center gap-2 rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
            <AlertTriangle size={15} /> {error}
          </p>
        )}

        {loading ? (
          <div className="grid place-items-center py-12 text-slate-400">
            <Loader2 className="animate-spin" size={22} />
          </div>
        ) : records.length === 0 ? (
          <p className="rounded-xl bg-[#F8FAFF] px-4 py-10 text-center text-sm text-slate-500 ring-1 ring-slate-100">
            No records yet. Mark attendance on the Manual Attendance page, or run a live session.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  <th className="py-2.5 pr-3">Student</th>
                  <th className="pr-3">Roll No</th>
                  <th className="pr-3">Subject</th>
                  <th className="pr-3">Date</th>
                  <th className="pr-3">Method</th>
                  <th className="text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r._id} className="border-b border-slate-50 last:border-0">
                    <td className="py-3 pr-3 font-semibold text-navy">{r.student?.name || '—'}</td>
                    <td className="pr-3 text-slate-500">{r.student?.rollNumber || '—'}</td>
                    <td className="pr-3 text-slate-600">{r.subject?.name || '—'}</td>
                    <td className="pr-3 text-slate-500">{r.date || '—'}</td>
                    <td className="pr-3 capitalize text-slate-500">{r.method || '—'}</td>
                    <td className="text-right">
                      <span className={r.status === 'present' ? 'badge-success' : 'badge-danger'}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
