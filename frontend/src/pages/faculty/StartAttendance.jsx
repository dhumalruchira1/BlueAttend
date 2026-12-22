import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle, Clock, DoorOpen, Loader2, Radio, Ruler, ShieldCheck, Sparkles, Square, Users,
} from 'lucide-react';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

export default function StartAttendance() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [form, setForm] = useState({
    subjectId: '', departmentId: '', semester: 5, division: 'A', room: 'CS-101', durationMinutes: 5, rangeMeters: 10,
  });
  const [session, setSession] = useState(null);
  const [busy, setBusy] = useState(false);
  const [stopping, setStopping] = useState(false);
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState(false);

  const load = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const [s, d] = await Promise.all([
        api.get('/admin/subjects'),
        api.get('/admin/departments'),
      ]);
      setSubjects(s.data.subjects || []);
      setDepartments(d.data.departments || []);
    } catch (e) {
      setLoadError(
        e?.response?.data?.message || 'Could not load subjects and departments. The server may be waking up.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const mySubjects = useMemo(
    () => subjects.filter((s) => !s.faculty || String(s.faculty._id) === String(user._id)),
    [subjects, user._id]
  );

  const start = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      const r = await api.post('/attendance/sessions', form);
      setSession(r.data);
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed to start session');
    } finally {
      setBusy(false);
    }
  };

  const stop = async () => {
    setStopping(true);
    try {
      await api.patch(`/attendance/sessions/${session.session._id}/end`);
      setSession(null);
    } catch (e) {
      setErr(e.response?.data?.message || 'Could not stop the session.');
    } finally {
      setStopping(false);
    }
  };

  const copyToken = async () => {
    try {
      await navigator.clipboard.writeText(session.token);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard may be blocked */ }
  };

  if (session) {
    const s = session.session;
    return (
      <div className="space-y-6">
        <section className="relative overflow-hidden rounded-[1.75rem] border border-emerald-100 bg-gradient-to-br from-white via-[#F6FFF9] to-[#ECFDF5] p-6 shadow-[0_26px_60px_-45px_rgba(16,185,129,0.8)] ring-1 ring-emerald-50 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-success text-white shadow-[0_18px_36px_-20px_rgba(16,185,129,1)]">
                <Radio size={24} />
                <span className="absolute inset-0 animate-ping rounded-2xl bg-success/40" />
              </span>
              <div>
                <span className="eyebrow text-emerald-600">Session is live</span>
                <h2 className="mt-1 text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                  Students can mark attendance now
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Broadcast the token from your BLE beacon. The session stops on its own after{' '}
                  {s.durationMinutes || form.durationMinutes} minutes. Students must stay within{' '}
                  {s.rangeMeters || form.rangeMeters} m.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => nav('/faculty/live')} className="btn-outline">
                <Users size={15} /> Live view
              </button>
              <button onClick={stop} disabled={stopping} className="btn-danger">
                {stopping ? <Loader2 className="animate-spin" size={15} /> : <Square size={14} />}
                Stop session
              </button>
            </div>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="card lg:col-span-2">
            <h3 className="panel-title mb-4">
              <span className="icon-tile h-8 w-8 rounded-lg"><ShieldCheck size={15} /></span>
              Session details
            </h3>
            <dl className="space-y-2.5">
              {[
                { icon: Radio, label: 'Session ID', value: s.sessionId, mono: true },
                { icon: DoorOpen, label: 'Room', value: s.room || '—' },
                { icon: Clock, label: 'Duration', value: `${s.durationMinutes || 5} minutes` },
                { icon: Ruler, label: 'Range', value: `Within ${s.rangeMeters || form.rangeMeters} m` },
                {
                  icon: Users,
                  label: 'Class',
                  value: `Semester ${s.semester || form.semester} · Division ${s.division || form.division}`,
                },
              ].map(({ icon: Icon, label, value, mono }) => (
                <div key={label} className="card-row">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-slate-400 ring-1 ring-slate-200">
                      <Icon size={14} />
                    </span>
                    <dt className="text-xs font-medium text-slate-500">{label}</dt>
                  </div>
                  <dd className={`truncate text-sm font-semibold text-navy ${mono ? 'font-mono' : ''}`}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card">
            <h3 className="panel-title mb-3">
              <span className="icon-tile h-8 w-8 rounded-lg"><Sparkles size={15} /></span>
              Verification token
            </h3>
            <p className="break-all rounded-xl bg-[#F8FAFF] p-3 font-mono text-xs leading-relaxed text-slate-600 ring-1 ring-slate-100">
              {session.token}
            </p>
            <button onClick={copyToken} className="btn-outline mt-3 w-full justify-center">
              {copied ? 'Copied' : 'Copy token'}
            </button>
            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-amber-700">
              <AlertTriangle size={13} className="mt-0.5 shrink-0" />
              Only a trusted BLE beacon should advertise this token. Do not share it.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-6 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-8">
        <div className="relative max-w-2xl">
          <span className="eyebrow">Start attendance</span>
          <h2 className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2rem]">
            Open a session for your class
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Choose the subject and class. BlueAttend creates a session ID and a verification token for your beacon.
          </p>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-12">
        <form onSubmit={start} className="card space-y-4 lg:col-span-7">
          <div className="flex items-start gap-3">
            <span className="icon-tile"><Radio size={18} /></span>
            <div>
              <h3 className="panel-title">Session setup</h3>
              <p className="mt-1 text-xs text-slate-500">All fields are required except the duration.</p>
            </div>
          </div>

          {loadError && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
              <span className="flex items-center gap-2"><AlertTriangle size={15} /> {loadError}</span>
              <button type="button" onClick={load} className="btn-outline">Retry</button>
            </div>
          )}
          {err && (
            <p className="rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
              {err}
            </p>
          )}

          <div>
            <label htmlFor="start-subject" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
              Subject
            </label>
            <select
              id="start-subject"
              className="input"
              value={form.subjectId}
              onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
              required
              disabled={loading}
            >
              <option value="">{loading ? 'Loading subjects…' : 'Select subject'}</option>
              {mySubjects.map((s) => (
                <option key={s._id} value={s._id}>{s.name}{s.code ? ` · ${s.code}` : ''}</option>
              ))}
            </select>
            {!loading && mySubjects.length === 0 && (
              <p className="mt-1.5 text-[11px] text-slate-500">
                No subject is assigned to you yet. Ask the administrator to assign one.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="start-dept" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
              Department
            </label>
            <select
              id="start-dept"
              className="input"
              value={form.departmentId}
              onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
              required
              disabled={loading}
            >
              <option value="">Select department</option>
              {departments.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="start-sem" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                Semester
              </label>
              <select
                id="start-sem"
                className="input"
                value={form.semester}
                onChange={(e) => setForm({ ...form, semester: Number(e.target.value) })}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>Semester {n}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="start-div" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                Division
              </label>
              <select
                id="start-div"
                className="input"
                value={form.division}
                onChange={(e) => setForm({ ...form, division: e.target.value })}
              >
                <option>A</option>
                <option>B</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="start-room" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                Room
              </label>
              <input
                id="start-room"
                className="input"
                placeholder="CS-101"
                value={form.room}
                onChange={(e) => setForm({ ...form, room: e.target.value })}
                required
              />
            </div>
            <div>
              <label htmlFor="start-duration" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                Duration (minutes)
              </label>
              <input
                id="start-duration"
                type="number"
                min={1}
                max={30}
                className="input"
                value={form.durationMinutes}
                onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })}
                required
              />
            </div>
            <div>
              <label htmlFor="start-range" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                Range
              </label>
              <select
                id="start-range"
                className="input"
                value={form.rangeMeters}
                onChange={(e) => setForm({ ...form, rangeMeters: Number(e.target.value) })}
              >
                {[3, 5, 10, 20, 50].map((n) => (
                  <option key={n} value={n}>Within {n} m</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500">
            Students see this range on their live session card. They must stay inside it to mark attendance.
          </p>

          <button
            disabled={busy || loading || !form.subjectId || !form.departmentId}
            className="btn-primary w-full justify-center"
          >
            {busy ? <Loader2 className="animate-spin" size={16} /> : <Radio size={15} />}
            Start session
          </button>
        </form>

        <aside className="card h-full lg:col-span-5">
          <h3 className="panel-title mb-4">
            <span className="icon-tile h-8 w-8 rounded-lg"><Sparkles size={15} /></span>
            How it works
          </h3>
          <ol className="space-y-3">
            {[
              'You start a session. BlueAttend makes a session ID and a token.',
              'Your BLE beacon advertises the token near the classroom.',
              'A student phone verifies the token and marks itself present.',
              'You watch the list grow on the Live Attendance page.',
            ].map((text, i) => (
              <li key={text} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-lightblue text-[11px] font-extrabold text-primary ring-1 ring-blue-100">
                  {i + 1}
                </span>
                <span className="text-xs leading-relaxed text-slate-600">{text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-xl bg-[#F8FAFF] px-3.5 py-3 text-[11px] leading-relaxed text-slate-500 ring-1 ring-slate-100">
            A browser cannot send BLE signals. Use a supported beacon, or the planned Android
            companion app, to advertise the token.
          </p>
        </aside>
      </div>
    </div>
  );
}
