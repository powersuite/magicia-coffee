"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function RequestQuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    guestCount: "",
    eventLocation: "",
    city: "",
    venueType: "",
    duration: "",
    details: "",
    howHeard: "",
    website: "",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/quote", {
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

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Book Your Event</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Request a Free Coffee Catering Quote
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Tell us about your event and we&apos;ll create a custom coffee catering package just for you. No obligation — just great coffee planning!
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-white rounded-2xl p-12 shadow-sm border border-cream text-center max-w-2xl mx-auto">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
                Quote Request Received!
              </h2>
              <p className="text-darkest/70 mb-4 text-lg">
                Thank you for your interest in Magicia Coffee Company! We&apos;ve received your event details and will be in touch within 24 hours with a custom quote.
              </p>
              <p className="text-darkest/50 mb-8 text-sm">
                Need to reach us sooner? Call{" "}
                <a href={BUSINESS_INFO.phoneLink} className="text-plum font-semibold">{BUSINESS_INFO.phone}</a> or email{" "}
                <a href={BUSINESS_INFO.emailLink} className="text-plum font-semibold">{BUSINESS_INFO.email}</a>
              </p>
              <button
                onClick={() => { setSubmitted(false); setError(null); setFormData({ name: "", email: "", phone: "", eventType: "", eventDate: "", eventTime: "", guestCount: "", eventLocation: "", city: "", venueType: "", duration: "", details: "", howHeard: "", website: "" }); }}
                className="text-plum hover:text-purple font-semibold transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-cream">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-2">
                  Tell Us About Your Event
                </h2>
                <p className="text-darkest/60 text-sm">
                  Fields marked with * are required. The more details you provide, the more accurate your quote will be.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => handleChange("website", e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
                />
                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4 pb-2 border-b border-cream">
                    Your Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-darkest mb-2">Full Name *</label>
                      <input type="text" id="name" required value={formData.name} onChange={(e) => handleChange("name", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40" placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-darkest mb-2">Email *</label>
                      <input type="email" id="email" required value={formData.email} onChange={(e) => handleChange("email", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40" placeholder="your@email.com" />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="phone" className="block text-sm font-semibold text-darkest mb-2">Phone Number *</label>
                      <input type="tel" id="phone" required value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40" placeholder="(321) 555-0000" />
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div>
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4 pb-2 border-b border-cream">
                    Event Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="eventType" className="block text-sm font-semibold text-darkest mb-2">Event Type *</label>
                      <select id="eventType" required value={formData.eventType} onChange={(e) => handleChange("eventType", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest">
                        <option value="">Select event type</option>
                        <option value="wedding">Wedding</option>
                        <option value="bridal-shower">Bridal Shower</option>
                        <option value="baby-shower">Baby Shower</option>
                        <option value="corporate-event">Corporate Event</option>
                        <option value="trade-show">Trade Show / Conference</option>
                        <option value="open-house">Real Estate Open House</option>
                        <option value="grand-opening">Grand Opening</option>
                        <option value="birthday-party">Birthday Party</option>
                        <option value="holiday-party">Holiday Party</option>
                        <option value="community-event">Community Event</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="guestCount" className="block text-sm font-semibold text-darkest mb-2">Estimated Guest Count *</label>
                      <select id="guestCount" required value={formData.guestCount} onChange={(e) => handleChange("guestCount", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest">
                        <option value="">Select guest count</option>
                        <option value="1-25">1-25 guests</option>
                        <option value="26-50">26-50 guests</option>
                        <option value="51-100">51-100 guests</option>
                        <option value="101-200">101-200 guests</option>
                        <option value="200+">200+ guests</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eventDate" className="block text-sm font-semibold text-darkest mb-2">Event Date *</label>
                      <input type="date" id="eventDate" required value={formData.eventDate} onChange={(e) => handleChange("eventDate", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest" />
                    </div>
                    <div>
                      <label htmlFor="eventTime" className="block text-sm font-semibold text-darkest mb-2">Event Start Time</label>
                      <input type="time" id="eventTime" value={formData.eventTime} onChange={(e) => handleChange("eventTime", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest" />
                    </div>
                    <div>
                      <label htmlFor="duration" className="block text-sm font-semibold text-darkest mb-2">Service Duration</label>
                      <select id="duration" value={formData.duration} onChange={(e) => handleChange("duration", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest">
                        <option value="">Select duration</option>
                        <option value="1-hour">1 hour</option>
                        <option value="2-hours">2 hours</option>
                        <option value="3-hours">3 hours</option>
                        <option value="4-hours">4 hours</option>
                        <option value="5-plus">5+ hours</option>
                        <option value="not-sure">Not sure yet</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="venueType" className="block text-sm font-semibold text-darkest mb-2">Venue Type</label>
                      <select id="venueType" value={formData.venueType} onChange={(e) => handleChange("venueType", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest">
                        <option value="">Select venue type</option>
                        <option value="indoor">Indoor</option>
                        <option value="outdoor">Outdoor</option>
                        <option value="both">Both Indoor & Outdoor</option>
                        <option value="not-sure">Not sure yet</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4 pb-2 border-b border-cream">
                    Event Location
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="city" className="block text-sm font-semibold text-darkest mb-2">City *</label>
                      <select id="city" required value={formData.city} onChange={(e) => handleChange("city", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest">
                        <option value="">Select city</option>
                        <option value="melbourne">Melbourne</option>
                        <option value="palm-bay">Palm Bay</option>
                        <option value="cocoa-beach">Cocoa Beach</option>
                        <option value="titusville">Titusville</option>
                        <option value="merritt-island">Merritt Island</option>
                        <option value="viera">Viera</option>
                        <option value="rockledge">Rockledge</option>
                        <option value="satellite-beach">Satellite Beach</option>
                        <option value="west-melbourne">West Melbourne</option>
                        <option value="cape-canaveral">Cape Canaveral</option>
                        <option value="cocoa">Cocoa</option>
                        <option value="indialantic">Indialantic</option>
                        <option value="other">Other (please specify)</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eventLocation" className="block text-sm font-semibold text-darkest mb-2">Venue Name / Address</label>
                      <input type="text" id="eventLocation" value={formData.eventLocation} onChange={(e) => handleChange("eventLocation", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40" placeholder="Venue name or address (if known)" />
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div>
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4 pb-2 border-b border-cream">
                    Additional Information
                  </h3>
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="details" className="block text-sm font-semibold text-darkest mb-2">Tell Us More About Your Event</label>
                      <textarea id="details" rows={4} value={formData.details} onChange={(e) => handleChange("details", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest placeholder:text-darkest/40 resize-none" placeholder="Any specific requests, theme details, dietary needs, or questions you have..." />
                    </div>
                    <div>
                      <label htmlFor="howHeard" className="block text-sm font-semibold text-darkest mb-2">How Did You Hear About Us?</label>
                      <select id="howHeard" value={formData.howHeard} onChange={(e) => handleChange("howHeard", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-cream bg-cream-light text-darkest">
                        <option value="">Select one</option>
                        <option value="instagram">Instagram</option>
                        <option value="facebook">Facebook</option>
                        <option value="google">Google Search</option>
                        <option value="referral">Friend / Referral</option>
                        <option value="pop-up">Saw Us at a Pop-Up</option>
                        <option value="wedding-vendor">Wedding Vendor / Planner</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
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
                      Submitting...
                    </span>
                  ) : (
                    "Submit Quote Request"
                  )}
                </button>
                <p className="text-center text-darkest/50 text-sm">
                  Free, no-obligation quote. We&apos;ll respond within 24 hours.
                </p>
              </form>
            </div>
          )}

          {/* Quick Contact */}
          <div className="mt-12 text-center">
            <p className="text-darkest/70 mb-4">
              Prefer to talk directly? We&apos;d love to hear from you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={BUSINESS_INFO.phoneLink} className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md">
                Call {BUSINESS_INFO.phone}
              </a>
              <a href={BUSINESS_INFO.emailLink} className="border-2 border-purple text-purple hover:bg-purple hover:text-cream px-8 py-3 rounded-full font-semibold transition-colors">
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
