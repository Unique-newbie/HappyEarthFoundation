'use client';

import { useEffect, useState } from 'react';

interface Donation {
  id: string;
  name: string;
  email: string;
  amount: number;
  method: string;
  status: string;
  createdAt: string;
}

export default function AdminDonations() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/donations')
      .then((r) => r.json())
      .then((data) => {
        setDonations(data.donations || []);
        setTotalAmount(data.totalAmount || 0);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Donations</h1>
          <p className="text-gray-500 text-sm mt-1">{donations.length} donations · Total: ₹{totalAmount.toLocaleString()}</p>
        </div>
        <button className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-500 transition-colors">
          Export CSV
        </button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500 animate-pulse">Loading...</div>
        ) : donations.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-gray-400 text-lg mb-2">No donations yet</p>
            <p className="text-gray-600 text-sm">Donations made through the donate page will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Donor</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Method</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-white text-sm font-medium">{d.name}</p>
                      <p className="text-gray-500 text-xs">{d.email}</p>
                    </td>
                    <td className="px-5 py-4 text-emerald-400 font-semibold text-sm">₹{d.amount.toLocaleString()}</td>
                    <td className="px-5 py-4 text-gray-400 text-sm">{d.method}</td>
                    <td className="px-5 py-4 text-gray-400 text-sm">{new Date(d.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-400">
                        {d.status}
                      </span>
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
