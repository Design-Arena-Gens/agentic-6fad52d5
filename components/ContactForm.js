'use client';

import { useState } from 'react';

const initialState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  interests: '',
  message: ''
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('We have received your request. Our advisory desk will respond within 1 business day.');
    setForm(initialState);
  };

  return (
    <section className="card" style={{ display: 'grid', gap: '24px' }}>
      <p className="tag">Start the Conversation</p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
        <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <label style={{ display: 'grid', gap: '8px' }}>
            <span>Full Name</span>
            <input
              required
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Ravi Sharma"
            />
          </label>
          <label style={{ display: 'grid', gap: '8px' }}>
            <span>Company / Family Office</span>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Aarav Industries"
            />
          </label>
        </div>
        <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <label style={{ display: 'grid', gap: '8px' }}>
            <span>Email</span>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              style={inputStyle}
              placeholder="you@company.com"
            />
          </label>
          <label style={{ display: 'grid', gap: '8px' }}>
            <span>Phone</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              style={inputStyle}
              placeholder="+91 98xxxxxxx"
            />
          </label>
        </div>
        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Area of Interest</span>
          <select name="interests" value={form.interests} onChange={handleChange} style={inputStyle}>
            <option value="">Select one</option>
            <option value="corporate-finance">Corporate Finance</option>
            <option value="wealth-advisory">Wealth Advisory</option>
            <option value="investment-banking">Investment Banking Support</option>
            <option value="workshops">Workshops & Capability Building</option>
          </select>
        </label>
        <label style={{ display: 'grid', gap: '8px' }}>
          <span>Message</span>
          <textarea
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            style={{ ...inputStyle, resize: 'vertical' }}
            placeholder="Share context, timelines, and goals so we can prepare before the call."
          />
        </label>
        <button type="submit" className="button-primary" style={{ width: 'fit-content' }}>
          Submit Request
        </button>
        {status && <p style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{status}</p>}
      </form>

      <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div>
          <strong>Office Hours</strong>
          <p>Monday to Friday · 9:00 – 18:00 IST</p>
        </div>
        <div>
          <strong>Locations</strong>
          <p>New Delhi · Mumbai · Bengaluru</p>
        </div>
        <div>
          <strong>WhatsApp Advisory Desk</strong>
          <p>+91 90291 45678</p>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  padding: '14px 16px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid rgba(15, 23, 42, 0.12)',
  fontSize: '1rem'
};
