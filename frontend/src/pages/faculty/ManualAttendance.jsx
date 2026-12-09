import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, RefreshCw, Save } from 'lucide-react';
import api from '../../services/api.js';

const today = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export default function ManualAttendance() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjectId, setSubjectId] = useState('');
  const [date, setDate] = useState(today);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState('');
  const [saveError, setSaveError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const [s, u] = await Promise.all([
        api.get('/admin/subjects'),
        api.get('/users/students'),
      ]);
      setSubjects(s.data.subjects || []);
      setStudents(u.data.students || []);
    } catch (err) {
      setLoadError(
        err?.response?.data?.message ||
          'Could not load subjects and students. The server may be waking up.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const marked = useMemo(() => Object.keys(statuses).length, [statuses]);
  const presentCount = useMemo(
    () => Object.values(statuses).filter((s) => s === 'present').length,
    [statuses]
  );

  const setStatus = (studentId, status) =>
    setStatuses((prev) => ({ ...prev, [studentId]: status }));

  const markAll = (status) => {
    const next = {};
    students.forEach((s) => { next[s._id] = status; });
    setStatuses(next);
  };

  const saveAll = async () => {
    if (!subjectId || marked === 0) return;
    setBusy(true);
    setSaved('');
    setSaveError('');
    let done = 0;
    try {
      for (const [studentId, status] of Object.entries(statuses)) {
        await api.post('/attendance/manual', { studentId, subjectId, date, status });
        done += 1;
      }
      setSaved(`Saved ${done} ${done === 1 ? 'record' : 'records'}.`);
      setStatuses({});
    } catch (err) {
      setSaveError(
        `${err?.response?.data?.message || 'Save failed.'} ${done} of ${marked} records were saved.`
      );
    } finally {
      setBusy(false);
    }
  };

  const canSave = Boolean(subjectId) && marked > 0 && !busy;

  return (
    <div className="space-y-6">
      <section className="card">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="panel-title">Manual Attendance</h3>
            <p className="mt-1 text-xs text-slate-500">
              Pick a subject and date, then mark each student present or absent.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
            <span className="rounded-full bg-[#F8FAFF] px-2.5 py-1 ring-1 ring-slate-200">
              {marked} marked
            </span>
            <span className="badge-success">{presentCount} present</span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="manual-subject" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
              Subject
            </label>
            <select
              id="manual-subject"
              className="input"
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              disabled={loading}
            >
              <option value="">
                {loading ? 'Loading subjects…' : subjects.length ? 'Select subject' : 'No subjects found'}
              </option>
              {subjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}{s.code ? ` · ${s.code}` : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="manual-date" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
              Date
            </label>
            <input
              id="manual-date"
              type="date"
              className="input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        {loadError && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
            <span className="flex items-center gap-2">
              <AlertTriangle size={15} /> {loadError}
            </span>
            <button type="button" onClick={load} className="btn-outline">
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="panel-title">Students</h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => markAll('present')}
              disabled={loading || !students.length}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:text-primary hover:ring-primary/40 disabled:opacity-50"
            >
              Mark all present
            </button>
            <button
              type="button"
              onClick={() => setStatuses({})}
              disabled={!marked}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:text-danger hover:ring-red-200 disabled:opacity-50"
            >
              Clear
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid place-items-center py-12 text-slate-400">
            <Loader2 className="animate-spin" size={22} />
          </div>
        ) : students.length === 0 ? (
          <p className="rounded-xl bg-[#F8FAFF] px-3.5 py-6 text-center text-sm text-slate-500 ring-1 ring-slate-100">
            No students found. Add students from the admin panel first.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                  <th className="py-2.5 pr-3">Student</th>
                  <th className="pr-3">Roll No</th>
                  <th className="text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id} className="border-b border-slate-50 last:border-0">
                    <td className="py-3 pr-3 font-semibold text-navy">{s.name}</td>
                    <td className="pr-3 text-slate-500">{s.rollNumber || '—'}</td>
                    <td>
                      <div className="flex justify-end gap-2">
                        {['present', 'absent'].map((st) => {
                          const active = statuses[s._id] === st;
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setStatus(s._id, st)}
                              aria-pressed={active}
                              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ring-1 transition ${
                                active
                                  ? st === 'present'
                                    ? 'bg-success text-white ring-success'
                                    : 'bg-danger text-white ring-danger'
                                  : 'bg-white text-slate-600 ring-slate-200 hover:text-primary hover:ring-primary/40'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button onClick={saveAll} disabled={!canSave} className="btn-primary">
            {busy ? <Loader2 className="animate-spin" size={15} /> : <Save size={15} />}
            Save attendance
          </button>
          {!subjectId && (
            <span className="text-xs text-slate-500">Select a subject to save.</span>
          )}
          {subjectId && marked === 0 && (
            <span className="text-xs text-slate-500">Mark at least one student.</span>
          )}
          {saved && (
            <span className="badge-success">
              <CheckCircle2 size={12} /> {saved}
            </span>
          )}
          {saveError && (
            <span className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-900 ring-1 ring-red-100">
              {saveError}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
