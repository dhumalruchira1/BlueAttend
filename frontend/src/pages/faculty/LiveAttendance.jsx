import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Radio, RefreshCw, Users } from 'lucide-react';
import api from '../../services/api.js';
import { useSocket } from '../../context/SocketContext.jsx';
import { formatTime } from '../../utils/format.js';

export default function LiveAttendance() {
  const { socket } = useSocket();
  const [session, setSession] = useState(null);
  const [records, setRecords] = useState([]);
  const [activeSessions, setActiveSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedLoading, setFeedLoading] = useState(false);
  const [error, setError] = useState('');

  const loadSessions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const r = await api.get('/attendance/sessions/active');
      const list = r.data.sessions || [];
      setActiveSessions(list);
      if (list.length) await pick(list[0]);
      else setSession(null);
    } catch (e) {
      setError(e?.response?.data?.message || 'Could not load active sessions.');
    } finally {
      setLoading(false);
    }
    // pick is defined below and stable enough for this one-shot load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = async (s) => {
    setSession(s);
    setFeedLoading(true);
    try {
      const r = await api.get(`/attendance/sessions/${s.sessionId}/live`);
      setRecords(r.data.records || []);
    } catch (e) {
      setRecords([]);
      setError(e?.response?.data?.message || 'Could not load the live list.');
    } finally {
      setFeedLoading(false);
    }
  };

  useEffect(() => { loadSessions(); }, [loadSessions]);

  useEffect(() => {
    if (!socket || !session) return;
    socket.emit('join-session', session.sessionId);
    const onNew = (data) => {
      setRecords((prev) => [
        {
          _id: `${Date.now()}-${data.rollNumber || data.name}`,
          student: { name: data.name, rollNumber: data.rollNumber },
          status: 'present',
          verification: { verifiedAt: new Date() },
        },
        ...prev,
      ]);
    };
    socket.on('attendance:new', onNew);
    return () => {
      socket.off('attendance:new', onNew);
      socket.emit('leave-session', session.sessionId);
    };
  }, [socket, session]);

  const recent = useMemo(
    () => [...records].sort((a, b) => {
      const at = new Date(a.verification?.verifiedAt || 0).getTime();
      const bt = new Date(b.verification?.verifiedAt || 0).getTime();
      return bt - at;
    }),
    [records]
  );

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white/85 p-6 shadow-[0_24px_60px_-45px_rgba(37,99,235,0.7)] ring-1 ring-slate-100 sm:p-8">
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">Live attendance</span>
            <h2 className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2rem]">
              Watch the class arrive
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              The list updates as students verify the beacon token. No page reload is needed.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3">
            <div className="w-[8.5rem] rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.7)]">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-success ring-1 ring-emerald-100">
                <CheckCircle2 size={16} />
              </span>
              <div className="mt-3 text-2xl font-extrabold leading-none tracking-tight text-navy">
                {records.length}
              </div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Present</div>
            </div>
            <div className="w-[8.5rem] rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.7)]">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-lightblue text-primary ring-1 ring-blue-100">
                <Radio size={16} />
              </span>
              <div className="mt-3 text-2xl font-extrabold leading-none tracking-tight text-navy">
                {activeSessions.length}
              </div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Sessions</div>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="panel-title">
            <span className="icon-tile h-8 w-8 rounded-lg"><Radio size={15} /></span>
            Active sessions
          </h3>
          <button onClick={loadSessions} className="btn-outline">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>

        {error && (
          <p className="mb-3 flex items-center gap-2 rounded-xl bg-red-50 px-3.5 py-3 text-sm font-medium text-red-900 ring-1 ring-red-100">
            <AlertTriangle size={15} /> {error}
          </p>
        )}

        {loading ? (
          <div className="grid place-items-center py-8 text-slate-400">
            <Loader2 className="animate-spin" size={22} />
          </div>
        ) : activeSessions.length === 0 ? (
          <p className="rounded-xl bg-[#F8FAFF] px-4 py-6 text-center text-sm text-slate-500 ring-1 ring-slate-100">
            No active sessions. Start one from Start Attendance.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {activeSessions.map((s) => {
              const active = session?._id === s._id;
              return (
                <button
                  key={s._id}
                  onClick={() => pick(s)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold ring-1 transition ${
                    active
                      ? 'bg-primary text-white ring-primary shadow-[0_12px_26px_-18px_rgba(37,99,235,1)]'
                      : 'bg-white text-slate-600 ring-slate-200 hover:text-primary hover:ring-primary/40'
                  }`}
                >
                  {s.subject?.name || 'Subject'} · {s.room || 'Room'}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {session && (
        <section className="card">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="panel-title">
              <span className="icon-tile h-8 w-8 rounded-lg"><Users size={15} /></span>
              Live feed
            </h3>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#F8FAFF] px-2.5 py-1 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200">
                {session.subject?.name} · {session.room || '—'}
              </span>
              <span className="hidden items-center gap-2 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200 sm:inline-flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                Live
              </span>
            </div>
          </div>

          {feedLoading ? (
            <div className="grid place-items-center py-10 text-slate-400">
              <Loader2 className="animate-spin" size={22} />
            </div>
          ) : recent.length === 0 ? (
            <p className="rounded-xl bg-[#F8FAFF] px-4 py-8 text-center text-sm text-slate-500 ring-1 ring-slate-100">
              Waiting for students. New arrivals appear here automatically.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-[11px] font-bold uppercase tracking-[0.11em] text-slate-400">
                    <th className="py-2.5 pr-3">Student</th>
                    <th className="pr-3">Roll No</th>
                    <th className="pr-3">Time</th>
                    <th className="text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r._id} className="border-b border-slate-50 last:border-0">
                      <td className="py-3 pr-3 font-semibold text-navy">{r.student?.name || '—'}</td>
                      <td className="pr-3 text-slate-500">{r.student?.rollNumber || '—'}</td>
                      <td className="pr-3 text-slate-500">
                        {r.verification?.verifiedAt ? formatTime(r.verification.verifiedAt) : '—'}
                      </td>
                      <td className="text-right">
                        <span className="badge-success capitalize">{r.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
