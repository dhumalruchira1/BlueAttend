import { useEffect, useState } from 'react';
import api from '../../services/api.js';

const deptIdOf = (student) => {
  const d = student?.department;
  return typeof d === 'object' && d ? d._id : d;
};

export default function AttendanceRecords() {
  const [records, setRecords] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [dept, setDept] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/attendance')
      .then(r => setRecords(r.data.records || []))
      .finally(() => setLoading(false));
    api.get('/admin/departments').then(r => setDepartments(r.data.departments || []));
  }, []);

  const selected = departments.find(d => d._id === dept);
  const shown = dept
    ? records.filter(r => String(deptIdOf(r.student)) === dept)
    : records;

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-semibold text-navy">Attendance Records</h3>
            <p className="text-sm text-slate-500">
              Select a department to see its student attendance.
            </p>
          </div>
          <div className="w-full sm:w-64">
            <label className="text-xs font-semibold text-slate-600" htmlFor="dept-filter">Department</label>
            <select
              id="dept-filter"
              className="input mt-1"
              value={dept}
              onChange={(e) => setDept(e.target.value)}
            >
              <option value="">All departments</option>
              {departments.map(d => (
                <option key={d._id} value={d._id}>{d.name} ({d.code})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {!loading && departments.length === 0 && (
        <div className="card text-sm text-slate-500">No departments found.</div>
      )}

      <div className="card">
        <h3 className="font-semibold text-navy mb-4">
          {selected ? `${selected.name} Attendance` : 'All Attendance Records'} ({shown.length})
        </h3>
        {loading ? (
          <p className="text-sm text-slate-500">Loading…</p>
        ) : shown.length === 0 ? (
          <p className="text-sm text-slate-500">
            {dept ? 'No attendance records for this department yet.' : 'No attendance records yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100">
                  <th className="py-2">Student</th><th>Roll</th><th>Department</th><th>Subject</th><th>Date</th><th>Method</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(r => (
                  <tr key={r._id} className="border-b border-slate-50">
                    <td className="py-2">{r.student?.name}</td>
                    <td>{r.student?.rollNumber}</td>
                    <td>{r.student?.department?.code || '—'}</td>
                    <td>{r.subject?.name}</td>
                    <td>{r.date}</td>
                    <td className="capitalize">{r.method}</td>
                    <td><span className={r.status === 'present' ? 'badge-success' : 'badge-danger'}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
