'use client';
import { useState, useEffect } from 'react';

export default function AttendancePage() {
  const [status, setStatus] = useState('Present');
  const [data, setData] = useState([]);

  const markAttendance = async () => {
    const res = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) alert('Attendance marked successfully!');
  };

  useEffect(() => {
    fetch('/api/attendance')
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-4">Attendance</h1>

      <div className="flex gap-4 mb-6">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option>Present</option>
          <option>Absent</option>
          <option>Leave</option>
        </select>
        <button
          onClick={markAttendance}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Mark Attendance
        </button>
      </div>

      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Employee</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((a) => (
            <tr key={a.id} className="border-t">
              <td className="p-2 border">{new Date(a.date).toLocaleDateString()}</td>
              <td className="p-2 border">{a.user?.name}</td>
              <td className="p-2 border">{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
