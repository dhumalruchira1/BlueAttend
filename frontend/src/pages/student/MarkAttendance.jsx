import { useEffect, useState } from 'react';
import { Bluetooth, AlertTriangle, CheckCircle2, Clock, Loader2, Radio, Ruler, ShieldAlert } from 'lucide-react';
import api from '../../services/api.js';
import { isBLESupported, scanForSessionToken } from '../../services/ble.js';
import { daysLeft } from '../../utils/format.js';

const BLOCKED_HINT =
  'Brave blocks Bluetooth by default. Use Chrome or Edge, or open brave://flags, search "Bluetooth", set Web Bluetooth API to Enabled and relaunch.';

const isBlockedError = (msg = '') =>
  /globally disabled|disallowed|blocked|not allowed/i.test(msg);

export default function MarkAttendance() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [blocked, setBlocked] = useState(false);
  const bleSupported = isBLESupported();
  const isBrave = typeof navigator !== 'undefined' && !!navigator.brave;
  const canUseBle = bleSupported && !blocked;

  const load = () => {
    setLoading(true);
    api.get('/attendance/sessions/active')
      .then(r => setSessions(r.data.sessions))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const markViaBLE = async (session) => {
    setStatus({ type: '', msg: '' });
    setBusy(session._id);
    try {
      const { token, rssi, deviceInfo } = await scanForSessionToken(session.sessionId);
      await api.post('/attendance/mark-bluetooth', {
        sessionId: session.sessionId, token, rssi, deviceInfo,
      });
      setStatus({ type: 'success', msg: `Attendance marked for ${session.subject.name}.` });
      load();
    } catch (e) {
      const msg = e.message || 'Could not verify session.';
      if (isBlockedError(msg)) {
        setBlocked(true);
        setStatus({ type: 'error', msg: `Bluetooth is blocked in this browser. ${BLOCKED_HINT}` });
      } else {
        setStatus({ type: 'error', msg });
      }
    } finally { setBusy(null); }
  };

  const box = blocked
    ? { cls: 'border-red-200 bg-red-50/50', icon: <ShieldAlert className="text-danger mt-0.5" size={20} />, title: 'Bluetooth is blocked in this browser', text: BLOCKED_HINT }
    : !bleSupported
      ? { cls: 'border-amber-200 bg-amber-50/50', icon: <AlertTriangle className="text-warn mt-0.5" size={20} />, title: 'Bluetooth not supported in this browser', text: 'Please use Chrome or Edge on a phone or computer, or raise a manual concern from the Concerns page.' }
      : isBrave
        ? { cls: 'border-amber-200 bg-amber-50/50', icon: <AlertTriangle className="text-warn mt-0.5" size={20} />, title: 'Brave may block Bluetooth', text: BLOCKED_HINT }
        : { cls: 'border-green-200 bg-green-50/40', icon: <CheckCircle2 className="text-success mt-0.5" size={20} />, title: 'Bluetooth available', text: 'You will be asked for permission to scan for the classroom beacon.' };

  return (
    <div className="space-y-6">
      <div className={`card flex items-start gap-3 ${box.cls}`}>
        {box.icon}
        <div>
          <div className="font-semibold text-navy">{box.title}</div>
          <p className="text-sm text-slate-600">{box.text}</p>
        </div>
      </div>

      {status.msg && (
        <div className={`p-3 rounded-lg text-sm ${status.type === 'success' ? 'bg-green-50 text-success' : 'bg-red-50 text-danger'}`}>
          {status.msg}
        </div>
      )}

      {loading ? <div className="text-center text-slate-500 py-10"><Loader2 className="animate-spin inline" /></div> : sessions.length === 0 ? (
        <div className="card text-center py-12">
          <Radio className="mx-auto text-slate-300" size={40} />
          <h3 className="mt-3 font-semibold text-navy">No active sessions</h3>
          <p className="text-sm text-slate-500">Your faculty hasn't started a session yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {sessions.map(s => (
            <div key={s._id} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge-info"><span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Live</span>
                    <span className="text-xs text-slate-500">{s.room}</span>
                  </div>
                  <h3 className="font-bold text-navy">{s.subject.name}</h3>
                  <p className="text-sm text-slate-500">{s.faculty.name}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary flex items-center gap-1"><Clock size={18} /> {daysLeft(s.expiresAt)}s</div>
                  <div className="text-xs text-slate-500">remaining</div>
                </div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-lightblue px-2.5 py-1 text-xs font-semibold text-primary ring-1 ring-blue-100">
                <Ruler size={13} /> Stay within {s.rangeMeters || 10} m of the classroom
              </div>
              <div className="mt-4 flex items-center gap-2">
                <button
                  disabled={!canUseBle || busy === s._id}
                  onClick={() => markViaBLE(s)}
                  className="btn-primary flex-1 justify-center disabled:opacity-50"
                >
                  {busy === s._id ? <><Loader2 className="animate-spin" size={16} /> Verifying…</> : <><Bluetooth size={16} /> Mark via Bluetooth</>}
                </button>
              </div>
              {!canUseBle && (
                <p className="mt-2 text-xs text-warn">
                  {blocked
                    ? 'Bluetooth is blocked here. Turn it on as above, or use the Concern page.'
                    : 'Bluetooth not available — use the concern fallback from the Concerns page.'}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
