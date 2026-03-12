'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { HiOutlineUserGroup, HiOutlineHeart, HiOutlineAcademicCap, HiOutlineGlobe } from 'react-icons/hi';

const skillOptions = ['Teaching', 'Medical/Healthcare', 'Event Management', 'Photography', 'Social Media', 'Logistics', 'Counseling', 'Technical/IT', 'Art & Craft', 'Driving', 'Cooking', 'Other'];

const benefits = [
  { icon: <HiOutlineHeart size={28} />, title: 'Make Real Impact', desc: 'Work directly with communities and see the change you create firsthand.' },
  { icon: <HiOutlineAcademicCap size={28} />, title: 'Gain Experience', desc: 'Develop new skills in leadership, project management, and community work.' },
  { icon: <HiOutlineUserGroup size={28} />, title: 'Join a Community', desc: 'Connect with 1,200+ like-minded volunteers from across the country.' },
  { icon: <HiOutlineGlobe size={28} />, title: 'Global Recognition', desc: 'Receive certificates, recommendations, and be featured in our impact reports.' },
];

export default function VolunteerPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', skills: [] as string[], availability: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skill: string) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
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
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-4xl">🤝</div>
          <h1 className="text-3xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Application Received!</h1>
          <p className="text-[var(--color-text-secondary)] mb-2">Thank you for your interest in volunteering with Happy Earth Foundation.</p>
          <p className="text-[var(--color-text-muted)] text-sm mb-8">Our team will review your application and contact you at {form.email} within 3-5 business days.</p>
          <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', location: '', skills: [], availability: '', message: '' }); }}
            className="px-8 py-3 bg-[var(--color-primary)] text-white rounded-full font-semibold hover:bg-[var(--color-primary-light)] transition-all">
            Submit Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)] via-[var(--color-primary)] to-[var(--color-primary-dark)]" />
        <div className="absolute inset-0 bg-[url('/images/about/about.png')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
            className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/20 flex items-center justify-center">
            <HiOutlineUserGroup className="text-white" size={32} />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Become a Volunteer
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg text-white/80 max-w-2xl mx-auto">
            Share your time, skills, and passion to create lasting change in communities across India.
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-[var(--color-bg)]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="section-title">Why <span className="gradient-text">Volunteer</span> With Us?</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[var(--color-bg-card)] p-6 rounded-2xl border border-[var(--color-border)] text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">{b.icon}</div>
                <h3 className="font-bold text-[var(--color-text)] mb-2">{b.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="section-title">Register as a <span className="gradient-text">Volunteer</span></h2>
            <p className="section-subtitle">Fill in the form below and our team will get back to you shortly.</p>
          </motion.div>

          <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-[var(--color-bg-card)] p-8 sm:p-10 rounded-2xl border border-[var(--color-border)] shadow-sm space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Full Name *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Email *</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="your@email.com" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Phone *</label>
                <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Location *</label>
                <input type="text" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="City, State" />
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text)] mb-3">Skills & Expertise</label>
              <div className="flex flex-wrap gap-2">
                {skillOptions.map((skill) => (
                  <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
                      form.skills.includes(skill)
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]'
                    }`}>
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Availability</label>
              <select value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors">
                <option value="">Select availability</option>
                <option value="weekdays">Weekdays</option>
                <option value="weekends">Weekends Only</option>
                <option value="fulltime">Full Time</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-[var(--color-text)] mb-1.5">Why do you want to volunteer?</label>
              <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none"
                placeholder="Tell us about your motivation..." />
            </div>

            <button type="submit"
              className="w-full py-4 bg-[var(--color-primary)] text-white rounded-xl font-bold text-lg hover:bg-[var(--color-primary-light)] transition-all duration-200 hover:shadow-xl hover:shadow-[var(--color-primary)]/25">
              Submit Application
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
