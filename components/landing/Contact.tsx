'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { isValidEmail, isValidPhone } from '@/lib/sanitize';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: '', email: '', phone: '', message: '' };

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (!isValidPhone(form.phone)) next.phone = 'Please enter a valid phone number or leave it blank.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please describe your roofing issue (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Server error');
      setStatus('success');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
    }
  }

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      // Clear error on change
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  return (
    <section id="contact" className="py-24 bg-white" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div>
            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest">Contact Us</span>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug"
            >
              Get in Touch.
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed">
              Family-owned excellence in tile and slate roofing across the Tri-state area.
            </p>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Whether it&apos;s a historic restoration or a new high-end installation, our team is ready to
              provide a comprehensive, no-obligation estimate.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href="tel:9375271907"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                  <Phone size={18} className="text-red-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">
                    Direct Line
                  </div>
                  <span className="text-gray-800 font-semibold group-hover:text-red-600 transition-colors">
                    (937) 527-1907
                  </span>
                </div>
              </a>

              <a
                href="mailto:info@tristateslateandtile.com"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                  <Mail size={18} className="text-red-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">
                    Email Inquiries
                  </div>
                  <span className="text-gray-800 font-semibold group-hover:text-red-600 transition-colors break-all">
                    info@tristateslateandtile.com
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-red-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">
                    Service Area
                  </div>
                  <span className="text-gray-800 font-semibold">
                    Cleveland, OH &amp; the Tri-State Area
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center h-full py-16 gap-4">
                <CheckCircle2 size={52} className="text-green-500" />
                <h3 className="text-2xl font-bold text-gray-900">Message Sent!</h3>
                <p className="text-gray-500 max-w-sm">
                  Thank you for reaching out. We&apos;ll get back to you within one business day.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-4 text-sm text-red-600 hover:underline font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-6">Request a Free Estimate</h3>

                {status === 'error' && (
                  <div className="mb-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
                    <AlertCircle size={16} />
                    Something went wrong. Please try again or call us directly.
                  </div>
                )}

                <div className="space-y-5">
                  {/* Name */}
                  <Field label="Full Name" error={errors.name} required>
                    <input
                      type="text"
                      id="name"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="John Smith"
                      autoComplete="name"
                      className={inputClass(!!errors.name)}
                    />
                  </Field>

                  {/* Email */}
                  <Field label="Email Address" error={errors.email} required>
                    <input
                      type="email"
                      id="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="john@example.com"
                      autoComplete="email"
                      className={inputClass(!!errors.email)}
                    />
                  </Field>

                  {/* Phone */}
                  <Field label="Phone Number" error={errors.phone} hint="Optional">
                    <input
                      type="tel"
                      id="phone"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
                      className={inputClass(!!errors.phone)}
                    />
                  </Field>

                  {/* Message */}
                  <Field label="Describe Your Issue" error={errors.message} required>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={handleChange('message')}
                      rows={4}
                      placeholder="Tell us about your roofing problem or project..."
                      className={inputClass(!!errors.message)}
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-bold py-3.5 rounded-lg transition-colors shadow-sm"
                  >
                    <Send size={16} />
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-2.5 rounded-lg border text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 transition-colors placeholder:text-gray-400 ${
    hasError
      ? 'border-red-400 focus:ring-red-200'
      : 'border-gray-200 focus:ring-red-100 focus:border-red-400'
  }`;
}

function Field({
  label,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
        {hint && <span className="text-gray-400 font-normal ml-1 text-xs">({hint})</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
