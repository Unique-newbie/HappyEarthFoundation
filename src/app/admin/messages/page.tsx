'use client';

import { useEffect, useState } from 'react';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    fetch('/api/contact')
      .then((r) => r.json())
      .then((data) => { setMessages(data.messages || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
        <p className="text-gray-500 text-sm mt-1">{messages.length} messages</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Message List */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          {loading ? (
            <div className="p-10 text-center text-gray-500 animate-pulse">Loading...</div>
          ) : messages.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-gray-400 text-lg mb-2">No messages yet</p>
              <p className="text-gray-600 text-sm">Messages from the contact form will appear here.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-800/50">
              {messages.map((m) => (
                <button key={m.id} onClick={() => setSelectedMessage(m)}
                  className={`w-full text-left p-4 hover:bg-gray-800/50 transition-colors ${
                    selectedMessage?.id === m.id ? 'bg-gray-800/80' : ''
                  }`}>
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-white text-sm font-medium truncate">{m.name}</p>
                      <p className="text-gray-400 text-xs truncate">{m.subject}</p>
                      <p className="text-gray-500 text-xs mt-1 truncate">{m.message}</p>
                    </div>
                    {!m.read && (
                      <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0 mt-1.5 ml-2" />
                    )}
                  </div>
                  <p className="text-gray-600 text-[10px] mt-2">{new Date(m.createdAt).toLocaleString()}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3 bg-gray-900 border border-gray-800 rounded-xl p-6">
          {selectedMessage ? (
            <div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">{selectedMessage.subject}</h2>
                  <p className="text-gray-400 text-sm mt-1">From: {selectedMessage.name} ({selectedMessage.email})</p>
                  <p className="text-gray-600 text-xs mt-1">{new Date(selectedMessage.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 text-xs font-medium text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/10 transition-colors">Reply</button>
                  <button className="px-3 py-1.5 text-xs font-medium text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors">Delete</button>
                </div>
              </div>
              <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap bg-gray-800/30 p-4 rounded-lg">
                {selectedMessage.message}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-600 text-sm min-h-[300px]">
              Select a message to read
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
