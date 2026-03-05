import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Private Event Coffee Catering | Showers, Parties & Celebrations",
  description:
    "Mobile coffee cart catering for private events in Brevard County, FL. Perfect for bridal showers, baby showers, birthday parties, holiday gatherings, and celebrations. Book Magicia Coffee Company on the Space Coast.",
  alternates: { canonical: "/services/private-events" },
};

const faqs = [
  {
    question: "What is the minimum number of guests for a private event?",
    answer: "We're happy to serve events of all sizes! There's no strict minimum guest count. Whether you're hosting an intimate gathering of 10 or a large celebration of 150+, we'll create the right package for your needs.",
  },
  {
    question: "Can you set up at my home for a private party?",
    answer: "Absolutely! Our mobile coffee cart is designed to go wherever your party is — homes, backyards, patios, private venues, community centers, and more. We just need a flat surface and access to a standard electrical outlet.",
  },
  {
    question: "Do you offer kid-friendly options?",
    answer: "Yes! We serve hot chocolate, steamed milk with optional flavoring, and fresh lemonade that kids love. We want everyone at your event to have something special to enjoy.",
  },
];

export default function PrivateEventsPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Private Events", url: "/services/private-events" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />

      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Private Event Catering</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Celebrate with Coffee — Private Event Catering
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Add a special touch to your next celebration with a mobile coffee cart. Perfect for showers, birthdays, holidays, and every reason to gather with the people you love.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                Make Your Celebration Unforgettable
              </h2>
              <div className="space-y-4 text-darkest/70 leading-relaxed">
                <p>Life&apos;s special moments deserve special touches. A Magicia Coffee cart transforms your private event into something your guests will talk about for weeks. Imagine handcrafted lattes, cozy cappuccinos, and the aroma of fresh espresso filling your celebration.</p>
                <p>Whether it&apos;s a cozy bridal shower at home, a big birthday bash, or a festive holiday gathering, we bring the full coffee shop experience right to you — complete with professional barista service, beautiful setup, and a customizable drink menu.</p>
              </div>
              <div className="mt-8">
                <Link href="/request-quote" className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md inline-block">
                  Get a Private Event Quote
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-darkest text-lg mb-4">Popular Private Events:</h3>
              <div className="space-y-3">
                {[
                  "Bridal Showers",
                  "Baby Showers",
                  "Birthday Parties",
                  "Anniversary Celebrations",
                  "Holiday Parties",
                  "Graduation Parties",
                  "Family Reunions",
                  "Engagement Parties",
                  "Retirement Celebrations",
                  "Housewarming Parties",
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

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-12 text-center">Private Event FAQ</h2>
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
          <h2 className="text-2xl sm:text-3xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-4">Have a Celebration Coming Up?</h2>
          <p className="text-rose mb-6">Let&apos;s make it extra special with a mobile coffee cart your guests will love.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-cream text-purple hover:bg-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">Request a Free Quote</Link>
            <a href={BUSINESS_INFO.phoneLink} className="border-2 border-cream text-cream hover:bg-cream hover:text-purple px-8 py-3 rounded-full font-semibold transition-colors">Call {BUSINESS_INFO.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
