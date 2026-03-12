'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { donationPresets } from '@/data/placeholder';
import { HiOutlineHeart, HiOutlineShieldCheck, HiOutlineCreditCard, HiOutlineGlobe } from 'react-icons/hi';

export default function DonatePage() {
  const [amount, setAmount] = useState<number | string>(500);
  const [customAmount, setCustomAmount] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [donorInfo, setDonorInfo] = useState({ name: '', email: '', phone: '', pan: '' });
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [submitted, setSubmitted] = useState(false);

  const handlePresetClick = (val: number) => {
    setAmount(val);
    setIsCustom(false);
    setCustomAmount('');
  };

  const handleCustomChange = (val: string) => {
    setCustomAmount(val);
    setAmount(val);
    setIsCustom(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...donorInfo,
          amount: isCustom ? Number(customAmount) : amount,
          method: paymentMethod,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg mx-auto text-center p-10">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-green-500 text-4xl">💚</div>
          <h1 className="text-3xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Thank You!</h1>
          <p className="text-[var(--color-text-secondary)] mb-2">Your generous donation of <strong>₹{amount}</strong> has been received.</p>
          <p className="text-[var(--color-text-muted)] text-sm mb-8">A receipt has been sent to {donorInfo.email}. Your contribution will directly impact lives.</p>
          <button onClick={() => setSubmitted(false)} className="px-8 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-light)] transition-all">
            Make Another Donation
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-accent)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
            className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/20 flex items-center justify-center">
            <HiOutlineHeart className="text-white" size={32} />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Make a Donation
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg text-white/80 max-w-2xl mx-auto">
            Every contribution, no matter how small, creates a ripple of positive change in communities across India.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-12">
          {/* Donation Form */}
          <div className="lg:col-span-3">
            <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="bg-[var(--color-bg-card)] p-8 sm:p-10 rounded-2xl border border-[var(--color-border)] shadow-sm">

              {/* Amount Selection */}
              <h2 className="text-xl font-bold text-[var(--color-text)] mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
                Select Amount
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {donationPresets.map((preset) => (
                  <button key={preset} type="button" onClick={() => handlePresetClick(preset)}
                    className={`py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      amount === preset && !isCustom
                        ? 'bg-[var(--color-primary)] text-white shadow-md'
                        : 'bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                    }`}>
                    ₹{preset.toLocaleString()}
                  </button>
                ))}
              </div>
              <div className="mb-8">
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Custom Amount (₹)</label>
                <input type="number" min="1" value={customAmount}
                  onChange={(e) => handleCustomChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="Enter custom amount" />
              </div>

              {/* Donor Info */}
              <h2 className="text-xl font-bold text-[var(--color-text)] mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
                Your Information
              </h2>
              <div className="space-y-4 mb-8">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Full Name *</label>
                    <input type="text" required value={donorInfo.name} onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Email *</label>
                    <input type="email" required value={donorInfo.email} onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      placeholder="your@email.com" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Phone</label>
                    <input type="tel" value={donorInfo.phone} onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">PAN (for 80G receipt)</label>
                    <input type="text" value={donorInfo.pan} onChange={(e) => setDonorInfo({ ...donorInfo, pan: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                      placeholder="ABCDE1234F" />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <h2 className="text-xl font-bold text-[var(--color-text)] mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
                Payment Method
              </h2>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {['Credit Card', 'UPI', 'Net Banking'].map((method) => (
                  <button key={method} type="button" onClick={() => setPaymentMethod(method)}
                    className={`py-3 px-4 rounded-xl text-sm font-medium transition-all text-center ${
                      paymentMethod === method
                        ? 'bg-[var(--color-primary)] text-white shadow-md'
                        : 'bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                    }`}>
                    {method}
                  </button>
                ))}
              </div>

              <button type="submit"
                className="w-full py-4 bg-[var(--color-primary)] text-white rounded-xl font-bold text-lg hover:bg-[var(--color-primary-light)] transition-all duration-200 hover:shadow-xl hover:shadow-[var(--color-primary)]/25">
                Donate ₹{(isCustom ? customAmount : amount) || '0'}
              </button>
            </motion.form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-[var(--color-bg-card)] p-6 rounded-2xl border border-[var(--color-border)]">
              <h3 className="font-bold text-[var(--color-text)] mb-4">Why Donate?</h3>
              <ul className="space-y-3">
                {[
                  { icon: <HiOutlineHeart />, text: 'Direct impact on communities in need' },
                  { icon: <HiOutlineShieldCheck />, text: '100% transparent fund utilization' },
                  { icon: <HiOutlineCreditCard />, text: 'Tax benefits under Section 80G' },
                  { icon: <HiOutlineGlobe />, text: 'Support across 250+ villages' },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-primary)]">{item.icon}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] p-6 rounded-2xl text-white">
              <h3 className="font-bold mb-3">Your Impact</h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>🌱 ₹100 plants 5 trees</li>
                <li>📚 ₹500 educates a child for a month</li>
                <li>🏥 ₹1,000 provides a full health checkup</li>
                <li>📦 ₹5,000 feeds a family for a month</li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-[var(--color-bg-card)] p-6 rounded-2xl border border-[var(--color-border)]">
              <h3 className="font-bold text-[var(--color-text)] mb-2">Secure Payment</h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                All transactions are encrypted and processed securely. We never store your payment details.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
