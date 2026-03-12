'use client';

import { useEffect, useState } from 'react';
import { HiOutlineSpeakerphone, HiOutlineUserGroup, HiOutlineCurrencyRupee, HiOutlineMail, HiOutlineTrendingUp, HiOutlineNewspaper } from 'react-icons/hi';
import Link from 'next/link';

interface StatsData {
  totalCampaigns: number;
  totalVolunteers: number;
  totalDonations: number;
  totalDonationAmount: number;
  totalMessages: number;
  totalSubscribers: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<StatsData>({
    totalCampaigns: 6,
    totalVolunteers: 0,
    totalDonations: 0,
    totalDonationAmount: 0,
    totalMessages: 0,
    totalSubscribers: 0,
  });
  const [recentActivity, setRecentActivity] = useState<Array<{ type: string; title: string; time: string }>>([]);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [volRes, donRes, msgRes, subRes] = await Promise.all([
          fetch('/api/volunteers'),
          fetch('/api/donations'),
          fetch('/api/contact'),
          fetch('/api/newsletter'),
        ]);
        const [volData, donData, msgData, subData] = await Promise.all([
          volRes.json(), donRes.json(), msgRes.json(), subRes.json(),
        ]);

        setStats({
          totalCampaigns: 6,
          totalVolunteers: volData.total || 0,
          totalDonations: donData.total || 0,
          totalDonationAmount: donData.totalAmount || 0,
          totalMessages: msgData.total || 0,
          totalSubscribers: subData.total || 0,
        });

        // Build recent activity
        const activities: Array<{ type: string; title: string; time: string }> = [];
        if (volData.volunteers?.length > 0) {
          volData.volunteers.slice(-3).forEach((v: { name: string; createdAt: string }) => {
            activities.push({ type: 'volunteer', title: `${v.name} applied as volunteer`, time: v.createdAt });
          });
        }
        if (donData.donations?.length > 0) {
          donData.donations.slice(-3).forEach((d: { name: string; amount: number; createdAt: string }) => {
            activities.push({ type: 'donation', title: `${d.name} donated ₹${d.amount}`, time: d.createdAt });
          });
        }
        if (msgData.messages?.length > 0) {
          msgData.messages.slice(-3).forEach((m: { name: string; createdAt: string }) => {
            activities.push({ type: 'message', title: `Message from ${m.name}`, time: m.createdAt });
          });
        }
        activities.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
        setRecentActivity(activities.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    }
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Active Campaigns', value: stats.totalCampaigns, icon: <HiOutlineSpeakerphone size={22} />, color: 'emerald', href: '/admin/campaigns' },
    { label: 'Volunteers', value: stats.totalVolunteers, icon: <HiOutlineUserGroup size={22} />, color: 'blue', href: '/admin/volunteers' },
    { label: 'Donations', value: stats.totalDonations, icon: <HiOutlineCurrencyRupee size={22} />, color: 'amber', href: '/admin/donations' },
    { label: 'Total Raised', value: `₹${stats.totalDonationAmount.toLocaleString()}`, icon: <HiOutlineTrendingUp size={22} />, color: 'purple', href: '/admin/donations' },
    { label: 'Messages', value: stats.totalMessages, icon: <HiOutlineMail size={22} />, color: 'rose', href: '/admin/messages' },
    { label: 'Subscribers', value: stats.totalSubscribers, icon: <HiOutlineNewspaper size={22} />, color: 'teal', href: '/admin/newsletter' },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
    rose: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20' },
    teal: { bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/20' },
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of your organization&apos;s activity.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map((card) => {
          const colors = colorMap[card.color];
          return (
            <Link key={card.label} href={card.href}
              className={`bg-gray-900 border ${colors.border} rounded-xl p-5 hover:bg-gray-800/80 transition-colors group`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${colors.bg} ${colors.text} flex items-center justify-center`}>
                  {card.icon}
                </div>
              </div>
              <p className="text-2xl font-bold text-white">{card.value}</p>
              <p className="text-gray-500 text-sm mt-1">{card.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-lg font-bold text-white mb-4">Recent Activity</h2>
          {recentActivity.length === 0 ? (
            <p className="text-gray-500 text-sm py-4 text-center">No recent activity. Submit forms on the frontend to see data here.</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-800/50 last:border-0">
                  <div className={`w-2 h-2 rounded-full ${
                    a.type === 'volunteer' ? 'bg-blue-400' : a.type === 'donation' ? 'bg-amber-400' : 'bg-rose-400'
                  }`} />
                  <p className="text-gray-300 text-sm flex-1">{a.title}</p>
                  <span className="text-gray-600 text-xs">{new Date(a.time).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add Campaign', href: '/admin/campaigns', icon: '📢' },
              { label: 'View Donations', href: '/admin/donations', icon: '💰' },
              { label: 'Check Messages', href: '/admin/messages', icon: '✉️' },
              { label: 'Visit Website', href: '/', icon: '🌍' },
            ].map((action) => (
              <Link key={action.label} href={action.href}
                className="p-4 bg-gray-800/50 border border-gray-700/50 rounded-lg hover:bg-gray-800 hover:border-gray-600 transition-all text-center">
                <span className="text-2xl block mb-2">{action.icon}</span>
                <span className="text-gray-300 text-xs font-medium">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
