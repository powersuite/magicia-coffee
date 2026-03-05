import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Corporate Event Coffee Catering | Brevard County, FL",
  description:
    "Professional mobile coffee cart catering for corporate events in Brevard County, FL. Perfect for trade shows, grand openings, real estate open houses, employee appreciation, and business meetings. Book Magicia Coffee Company today.",
  alternates: { canonical: "/services/corporate-events" },
};

const faqs = [
  {
    question: "How does corporate coffee cart catering work?",
    answer: "We bring our fully mobile coffee cart to your venue and set up a complete espresso bar. Our professional barista serves handcrafted drinks to your guests for the duration of your event. We handle everything — setup, service, and cleanup. You just tell us where and when.",
  },
  {
    question: "How many guests can you serve at a corporate event?",
    answer: "We can comfortably serve events ranging from small office gatherings of 10-20 people to large trade shows and conferences with hundreds of attendees. We'll work with you to ensure the right setup and timing for your specific guest count.",
  },
  {
    question: "Can you set up inside an office or building?",
    answer: "Yes! Our mobile coffee cart is designed to work both indoors and outdoors. We just need access to a standard electrical outlet and a flat surface for our cart. We can set up in lobbies, conference areas, break rooms, outdoor patios, and event venues.",
  },
  {
    question: "How far in advance should I book for a corporate event?",
    answer: "We recommend booking at least 2-4 weeks in advance for corporate events, though we can sometimes accommodate shorter timelines. For large events, trade shows, or peak season dates, booking 4-6 weeks ahead is ideal.",
  },
];

export default function CorporateEventsPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Corporate Events", url: "/services/corporate-events" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />

      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Corporate Coffee Catering</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Coffee Cart Catering for Corporate Events
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Impress clients, energize your team, and elevate your next corporate event with a professional mobile coffee cart from Magicia Coffee Company in Brevard County, Florida.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                Elevate Your Business Events with Premium Coffee
              </h2>
              <div className="space-y-4 text-darkest/70 leading-relaxed">
                <p>Nothing brings people together quite like great coffee. Our mobile coffee cart turns ordinary corporate events into memorable experiences that your clients, partners, and team members will talk about long after the last latte.</p>
                <p>Whether you&apos;re hosting a major trade show, welcoming guests to a grand opening, impressing buyers at a real estate open house, or showing your employees some appreciation — Magicia Coffee Company delivers a polished, professional coffee service that reflects your brand&apos;s commitment to quality.</p>
              </div>
              <div className="mt-8">
                <Link href="/request-quote" className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md inline-block">
                  Get a Corporate Event Quote
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-darkest text-lg mb-4">Popular Corporate Event Types:</h3>
              <div className="space-y-3">
                {[
                  "Trade Shows & Conferences",
                  "Grand Openings & Ribbon Cuttings",
                  "Real Estate Open Houses & Broker Events",
                  "Employee Appreciation Days",
                  "Client Meetings & VIP Receptions",
                  "Business Networking Events",
                  "Office Holiday Parties",
                  "Product Launch Events",
                  "Team Building Events",
                  "Company Milestone Celebrations",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-cream">
                    <svg className="w-5 h-5 text-plum shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-darkest/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-12 text-center">
            Corporate Event Catering FAQ
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-cream-light rounded-2xl p-8 border border-cream">
                <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">{faq.question}</h3>
                <p className="text-darkest/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-purple py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-4">
            Ready to Impress at Your Next Corporate Event?
          </h2>
          <p className="text-rose mb-6">Get a free, no-obligation quote for your corporate coffee catering needs.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-cream text-purple hover:bg-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">
              Request a Free Quote
            </Link>
            <a href={BUSINESS_INFO.phoneLink} className="border-2 border-cream text-cream hover:bg-cream hover:text-purple px-8 py-3 rounded-full font-semibold transition-colors">
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
