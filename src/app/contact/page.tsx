"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.ok) {
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again or call us at 321-321-5676.");
      }
    } catch {
      setError("Something went wrong. Please try again or call us at 321-321-5676.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Get in Touch</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Contact Magicia Coffee Company
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Have a question, want to collaborate, or ready to book? We&apos;d love to hear from you. Reach out anytime!
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-8">
                Let&apos;s Connect
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-cream">
                  <div className="w-12 h-12 bg-cream rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-darkest mb-1">Phone</h3>
                    <a href={BUSINESS_INFO.phoneLink} className="text-plum hover:text-purple transition-colors text-lg">
                      {BUSINESS_INFO.phone}
                    </a>
                    <p className="text-darkest/50 text-sm mt-1">Call or text anytime</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-cream">
                  <div className="w-12 h-12 bg-cream rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-darkest mb-1">Email</h3>
                    <a href={BUSINESS_INFO.emailLink} className="text-plum hover:text-purple transition-colors">
                      {BUSINESS_INFO.email}
                    </a>
                    <p className="text-darkest/50 text-sm mt-1">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-cream">
                  <div className="w-12 h-12 bg-cream rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-purple" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-darkest mb-1">Instagram</h3>
                    <a href={BUSINESS_INFO.instagram} target="_blank" rel="noopener noreferrer" className="text-plum hover:text-purple transition-colors">
                      @magicia_coffee
                    </a>
                    <p className="text-darkest/50 text-sm mt-1">Follow for pop-up locations & updates</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-cream">
                  <div className="w-12 h-12 bg-cream rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-darkest mb-1">Service Area</h3>
                    <p className="text-darkest/70">Brevard County, Florida</p>
                    <p className="text-darkest/50 text-sm mt-1">Serving the entire Space Coast</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-purple/5 rounded-2xl border border-purple/10">
                <p className="text-darkest/70 text-sm">
                  <strong className="text-darkest">Looking for a quote?</strong> For event catering inquiries with details about your event date, guest count, and preferences, please use our{" "}
                  <Link href="/request-quote" className="text-plum hover:text-purple font-semibold underline">
                    Request a Quote form
                  </Link>{" "}
                  for the fastest response.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              {submitted ? (
                <div className="bg-white rounded-2xl p-12 shadow-sm border border-cream text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h2 className="text-2xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
                    Message Sent!
                  </h2>
                  <p className="text-darkest/70 mb-6">
                    Thank you for reaching out! We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setError(null); setFormData({ name: "", email: "", phone: "", subject: "", message: "", website: "" }); }}
                    className="text-plum hover:text-purple font-semibold transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-cream">
                  <h2 className="text-2xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                    Send Us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
                    />
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-darkest mb-2">Name *</label>
                      <input
                        type="text" id="name" required
                        value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-darkest mb-2">Email *</label>
                      <input
                        type="email" id="email" required
                        value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-darkest mb-2">Phone</label>
                      <input
                        type="tel" id="phone"
                        value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40"
                        placeholder="(321) 555-0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-darkest mb-2">Subject *</label>
                      <select
                        id="subject" required
                        value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Question</option>
                        <option value="pop-up">Pop-Up Location Inquiry</option>
                        <option value="partnership">Partnership / Collaboration</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-darkest mb-2">Message *</label>
                      <textarea
                        id="message" required rows={5}
                        value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40 resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                        {error}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-purple hover:bg-deep-purple text-cream py-4 rounded-full font-semibold transition-colors shadow-md text-lg disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <span className="inline-flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        "Send Message"
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
