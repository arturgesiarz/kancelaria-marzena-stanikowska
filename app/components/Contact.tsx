"use client";

import { useState } from "react";
import { contact } from "@/app/lib/siteConfig";
import { content } from "@/app/lib/content";

const { contact: c } = content;

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    subject: c.form.subjects[0],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder – integrate with backend/email service
    setSent(true);
  };

  return (
    <section id="kontakt" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold-500 text-sm font-semibold tracking-widest uppercase mb-3">
            {c.tagline}
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-navy-900 mb-4">
            {c.heading}
          </h2>
          <p className="text-navy-900 max-w-xl mx-auto leading-relaxed">
            {c.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left – contact info */}
          <div className="lg:col-span-2 bg-navy-900 rounded-2xl p-8 text-white flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-bold mb-6">{c.infoHeading}</h3>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#8ca3bc] text-xs mb-1">{c.labels.phone}</p>
                    <a href={contact.phoneHref} className="text-white font-semibold hover:text-gold-500 transition-colors">
                      {contact.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#8ca3bc] text-xs mb-1">{c.labels.email}</p>
                    <a href={contact.emailHref} className="text-white font-semibold hover:text-gold-500 transition-colors">
                      {contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[#8ca3bc] text-xs mb-1">{c.labels.address}</p>
                    <a
                      href={contact.address.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-semibold leading-relaxed hover:text-gold-500 transition-colors"
                    >
                      {contact.address.street}<br />
                      {contact.address.city}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/10">
              <p className="text-[#8ca3bc] text-xs mb-3">{c.labels.hours}</p>
              <p className="text-white text-sm">{contact.hours.weekdays}</p>
              <p className="text-white text-sm">{contact.hours.saturday}</p>
            </div>
          </div>

          {/* Right – form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
                <div className="w-16 h-16 rounded-full bg-gold-500/15 flex items-center justify-center">
                  <svg className="w-8 h-8 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-navy-900">{c.form.successHeading}</h3>
                <p className="text-[#4a5568]">{c.form.successText}</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 text-sm text-gold-500 font-semibold hover:underline cursor-pointer"
                >
                  {c.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                      {c.form.firstName}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      placeholder="Jan"
                      className="w-full border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 placeholder:text-[#a0a0a0] focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                      {c.form.lastName}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      placeholder="Kowalski"
                      className="w-full border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 placeholder:text-[#a0a0a0] focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    {c.form.phone}
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+48 000 000 000"
                    className="w-full border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 placeholder:text-[#a0a0a0] focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-2">
                    {c.form.subjectLabel}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {c.form.subjects.map((s) => (
                      <label key={s} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="radio"
                          name="subject"
                          value={s}
                          checked={form.subject === s}
                          onChange={() => setForm({ ...form, subject: s })}
                          className="accent-gold-500 w-4 h-4 cursor-pointer"
                        />
                        <span className={`text-sm font-medium transition-colors ${form.subject === s ? "text-gold-500" : "text-[#4a5568] group-hover:text-navy-900"}`}>
                          {s}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    {c.form.message}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Opisz krótko swoją sprawę..."
                    className="w-full border border-[#ddd8cc] rounded-lg px-4 py-3 text-sm text-navy-900 placeholder:text-[#a0a0a0] focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/200 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="self-end bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 py-3.5 rounded-lg transition-colors duration-200 text-sm cursor-pointer"
                >
                  {c.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
