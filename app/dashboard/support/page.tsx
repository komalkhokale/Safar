'use client';

import { useState } from 'react';

const FAQ = [
  {
    q: 'How do I cancel my booking?',
    a: 'Go to My Bookings, select the booking, then click Cancel. Refunds usually arrive in 5-7 days.',
  },
  {
    q: 'How do I get a refund?',
    a: 'Refunds are processed automatically after cancellation. Check Wallet for the latest status.',
  },
  {
    q: 'Can I change my travel date?',
    a: 'Yes, for most bookings. Open My Bookings and choose Reschedule.',
  },
  {
    q: 'How do I add co-passengers?',
    a: 'Use Add or Edit Traveller from the sidebar to save passenger details.',
  },
];

export default function SupportPage() {
  const [form, setForm] = useState({ subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSent(true);
    setForm({ subject: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-7">
        <h1 className="text-2xl font-semibold text-gray-900">Support</h1>
        <p className="text-sm text-gray-500 mt-1">We&apos;re here to help, 9am to 9pm every day</p>
      </div>


      <div className="grid grid-cols-2 gap-4 mb-8">
        <a href="tel:+918001234567" className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-green-200 transition-colors group">
          <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-100 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-900">Call Us</p>
            <p className="text-xs text-gray-400">1800-123-4567</p>
          </div>
        </a>
        <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-900">Live Chat</p>
            <p className="text-xs text-gray-400">Avg. wait: 2 min</p>
          </div>

            {/* Contact options */}
            <div className="grid grid-cols-2 gap-4 mb-8">
                <a href="tel:+918001234567" className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors group">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-900">Call Us</p>
                        <p className="text-xs text-gray-400">1800-123-4567</p>
                    </div>
                </a>
                <div className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-900">Live Chat</p>
                        <p className="text-xs text-gray-400">Avg. wait: 2 min</p>
                    </div>
                </div>
            </div>

            {/* FAQ */}
            <div className="mb-8">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Frequently Asked</h2>
                <div className="space-y-2">
                    {FAQ.map((item, i) => (
                        <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                            <button
                                onClick={() => setOpen(open === i ? null : i)}
                                className="w-full flex items-center justify-between px-4 py-3 text-left"
                            >
                                <span className="text-sm text-gray-800">{item.q}</span>
                                <span className="text-gray-400 ml-2">{open === i ? '−' : '+'}</span>
                            </button>
                            {open === i && (
                                <div className="px-4 pb-3 text-xs text-gray-500 leading-relaxed border-t border-gray-50">
                                    {item.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Ticket form */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h2 className="text-sm font-semibold text-gray-900 mb-4">Raise a Ticket</h2>
                {sent && (
                    <div className="mb-4 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg text-xs border border-blue-200">
                        ✓ Ticket submitted! We&apos;ll get back to you within 24 hours.
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Subject</label>
                        <input
                            value={form.subject}
                            onChange={e => setForm({ ...form, subject: e.target.value })}
                            placeholder="Brief description of your issue"
                            required
                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1.5">Message</label>
                        <textarea
                            value={form.message}
                            onChange={e => setForm({ ...form, message: e.target.value })}
                            placeholder="Describe your issue in detail..."
                            rows={4}
                            required
                            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Submit Ticket
                    </button>
                </form>
            </div>

        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Frequently Asked</h2>
        <div className="space-y-2">
          {FAQ.map((item, index) => (
            <div key={item.q} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between px-4 py-3 text-left"
              >
                <span className="text-sm text-gray-800">{item.q}</span>
                <span className="text-gray-400 ml-2">{open === index ? '-' : '+'}</span>
              </button>
              {open === index && (
                <div className="px-4 pb-3 text-xs text-gray-500 leading-relaxed border-t border-gray-50">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">Raise a Ticket</h2>
        {sent && (
          <div className="mb-4 px-4 py-3 bg-green-50 text-green-700 rounded-lg text-xs border border-green-200">
            Ticket submitted! We&apos;ll get back to you within 24 hours.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Subject</label>
            <input
              value={form.subject}
              onChange={(event) => setForm({ ...form, subject: event.target.value })}
              placeholder="Brief description of your issue"
              required
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Message</label>
            <textarea
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              placeholder="Describe your issue in detail..."
              rows={4}
              required
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            Submit Ticket
          </button>
        </form>
      </div>
    </div>
  );
}
