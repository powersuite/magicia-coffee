import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Wedding Coffee Catering | Mobile Coffee Bar for Weddings",
  description:
    "Elegant mobile coffee bar catering for weddings in Brevard County, FL. Handcrafted espresso drinks for your ceremony, reception, bridal brunch, or rehearsal dinner. Book Magicia Coffee Company for your special day on the Space Coast.",
  alternates: { canonical: "/services/weddings" },
};

const faqs = [
  {
    question: "What wedding events can you cater?",
    answer: "We can provide coffee service for any wedding-related event including the wedding day morning prep, bridal brunches, rehearsal dinners, the reception, cocktail hour, and day-after brunches. We're flexible and happy to work with your wedding timeline.",
  },
  {
    question: "Can you match our wedding theme or colors?",
    answer: "Absolutely! We work with you to customize our setup and menu to complement your wedding aesthetic. From custom signage and menu boards to themed drink names, we make sure our coffee cart enhances your wedding's unique style.",
  },
  {
    question: "How long does the coffee service last at a wedding?",
    answer: "Service duration is completely customizable based on your needs. Most wedding receptions book 2-4 hours of service, but we can provide shorter or longer service windows depending on your schedule. Morning-of services and bridal brunches typically run 1-2 hours.",
  },
  {
    question: "Do you provide decaf options?",
    answer: "Yes! We always have decaf espresso available for guests who prefer it. We can also serve non-coffee options like hot chocolate, steamed milk, and fresh lemonade for guests who don't drink coffee.",
  },
];

export default function WeddingsPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Weddings", url: "/services/weddings" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(faqs)) }} />

      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Wedding Coffee Catering</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            A Coffee Experience as Beautiful as Your Wedding
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Make your special day even more memorable with an elegant mobile coffee bar. Handcrafted espresso drinks your guests will love, served with warmth and style.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                The Perfect Brew for Your Perfect Day
              </h2>
              <div className="space-y-4 text-darkest/70 leading-relaxed">
                <p>Your wedding day is one of the most important days of your life, and every detail matters. A Magicia Coffee cart adds an elegant, interactive element that your guests will adore — from the morning getting-ready prep to the last dance at the reception.</p>
                <p>Imagine your wedding party sipping perfectly crafted lattes while getting ready, or your reception guests enjoying custom cappuccinos between dances. That&apos;s the magic we bring to every wedding we serve across Brevard County.</p>
                <p>We work closely with you and your wedding planner to ensure our setup, timing, and menu perfectly complement your wedding&apos;s vision and flow.</p>
              </div>
              <div className="mt-8">
                <Link href="/request-quote" className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md inline-block">
                  Get a Wedding Quote
                </Link>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-darkest text-lg mb-4">Wedding Services We Offer:</h3>
              <div className="space-y-3">
                {[
                  "Morning-of prep coffee service",
                  "Bridal brunch & luncheon",
                  "Rehearsal dinner coffee bar",
                  "Ceremony intermission refreshments",
                  "Cocktail hour espresso service",
                  "Reception coffee & dessert bar",
                  "Day-after brunch service",
                  "Custom drink menu creation",
                  "Themed signage & menu boards",
                  "Coordination with your wedding planner",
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
          <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-12 text-center">Wedding Coffee Catering FAQ</h2>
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
            Planning Your Wedding? Let&apos;s Talk Coffee!
          </h2>
          <p className="text-rose mb-6">Request a free quote for wedding coffee catering and let&apos;s make your day extra special.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-cream text-purple hover:bg-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">Request a Free Quote</Link>
            <a href={BUSINESS_INFO.phoneLink} className="border-2 border-cream text-cream hover:bg-cream hover:text-purple px-8 py-3 rounded-full font-semibold transition-colors">Call {BUSINESS_INFO.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
