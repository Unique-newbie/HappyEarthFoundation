'use client';

import { allCampaigns } from '@/data/placeholder';
import Image from 'next/image';
import Link from 'next/link';

export default function AdminCampaigns() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Campaigns</h1>
          <p className="text-gray-500 text-sm mt-1">{allCampaigns.length} campaigns total</p>
        </div>
        <button className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-500 transition-colors">
          + New Campaign
        </button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Campaign</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allCampaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={campaign.image} alt={campaign.title} fill className="object-cover" sizes="40px" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{campaign.title}</p>
                        <p className="text-gray-500 text-xs truncate max-w-[200px]">{campaign.summary}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      campaign.category === 'Environment' ? 'bg-emerald-500/10 text-emerald-400' :
                      campaign.category === 'Education' ? 'bg-blue-500/10 text-blue-400' :
                      campaign.category === 'Healthcare' ? 'bg-rose-500/10 text-rose-400' :
                      'bg-amber-500/10 text-amber-400'
                    }`}>
                      {campaign.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-400 text-sm">{campaign.location}</td>
                  <td className="px-5 py-4 text-gray-400 text-sm">
                    {new Date(campaign.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/campaigns/${campaign.slug}`}
                        className="px-3 py-1.5 text-xs font-medium text-gray-400 border border-gray-700 rounded-lg hover:text-white hover:border-gray-500 transition-colors">
                        View
                      </Link>
                      <button className="px-3 py-1.5 text-xs font-medium text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/10 transition-colors">
                        Edit
                      </button>
                      <button className="px-3 py-1.5 text-xs font-medium text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
