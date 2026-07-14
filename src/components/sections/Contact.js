'use client';

import { useState } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from 'react-icons/fa';

const CONTACT_INFO = [
  {
    id: 'email',
    icon: '✉️',
    label: 'Email',
    value: 'rkrajat560@gmail.com',
    href: 'mailto:rkrajat560@gmail.com',
  },
  {
    id: 'location',
    icon: '📍',
    label: 'Location',
    value: 'KIIT University, Bhubaneswar, Odisha',
    href: null,
  },
  {
    id: 'phone',
    icon: '📞',
    label: 'Phone',
    value: '+91-8233032843',
    href: 'tel:+918233032843',
  },
];

const SOCIALS = [
  { id: 'github',   icon: <FaGithub />, label: 'GitHub',   href: 'https://github.com/rayrajat' },
  { id: 'linkedin', icon: <FaLinkedin />, label: 'LinkedIn',  href: 'https://www.linkedin.com/in/rajat-ray-5952b1389/' },
  { id: 'email',    icon: <FaEnvelope />, label: 'Email',     href: 'mailto:rkrajat560@gmail.com' },
];

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Replace with your real form submission logic (EmailJS, Formspree, API route, etc.)
    try {
      await new Promise((res) => setTimeout(res, 1200)); // simulate async
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 dark:bg-slate-950 bg-white dark:bg-gray-900"
      aria-labelledby="contact-heading"
    >
       {/* Background Glow */}
  <div className="absolute left-0 top-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />
  <div className="absolute right-0 bottom-20 w-96 h-96 bg-purple-500/10 blur-3xl rounded-full" />
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2
            id="contact-heading"
            className="text-4xl font-bold mb-4"
          >
            Get In Touch
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you!
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">

          {/* Left — Contact Form */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <form onSubmit={handleSubmit} noValidate>

              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Your email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mb-5">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Subject of your message"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Your message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-60 text-white font-medium transition-all duration-200"
              >
                {status === 'sending' ? 'Sending…' : status === 'sent' ? '✓ Message Sent!' : 'Send Message'}
              </button>

              {status === 'error' && (
                <p className="text-red-500 text-sm text-center mt-3">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>

          {/* Right — Info cards + socials */}
          <div className="flex flex-col gap-4">

            {/* Contact info cards */}
            {CONTACT_INFO.map(({ id, icon, label, value, href }) => (
              <div
                key={id}
                className="flex items-start gap-4 bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-lg shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-500 transition"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-500 dark:text-gray-400">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Socials card */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1">
                Connect with me
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Find me on these platforms
              </p>
              <div className="flex gap-3">
                {SOCIALS.map(({ id, icon, label, href }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-lg hover:border-blue-500 hover:text-blue-500 transition"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}