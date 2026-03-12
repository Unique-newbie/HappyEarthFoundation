'use client';

import { useEffect, useState } from 'react';

interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  availability: string;
  status: string;
  createdAt: string;
}

export default function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/volunteers')
      .then((r) => r.json())
      .then((data) => { setVolunteers(data.volunteers || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Volunteer Applications</h1>
        <p className="text-gray-500 text-sm mt-1">{volunteers.length} applications</p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500 animate-pulse">Loading...</div>
        ) : volunteers.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-gray-400 text-lg mb-2">No applications yet</p>
            <p className="text-gray-600 text-sm">Volunteer applications submitted through the website will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Name</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Contact</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Skills</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {volunteers.map((vol) => (
                  <tr key={vol.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-white text-sm font-medium">{vol.name}</p>
                      <p className="text-gray-500 text-xs">{new Date(vol.createdAt).toLocaleDateString()}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-gray-300 text-sm">{vol.email}</p>
                      <p className="text-gray-500 text-xs">{vol.phone}</p>
                    </td>
                    <td className="px-5 py-4 text-gray-400 text-sm">{vol.location}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1">
                        {vol.skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="px-2 py-0.5 text-[10px] bg-gray-800 text-gray-400 rounded-full">{skill}</span>
                        ))}
                        {vol.skills.length > 3 && <span className="text-gray-500 text-xs">+{vol.skills.length - 3}</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                        vol.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                        vol.status === 'rejected' ? 'bg-red-500/10 text-red-400' :
                        'bg-amber-500/10 text-amber-400'
                      }`}>
                        {vol.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1.5 text-xs font-medium text-emerald-400 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/10 transition-colors">Approve</button>
                        <button className="px-3 py-1.5 text-xs font-medium text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors">Reject</button>
                      </div>
                    </td>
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
