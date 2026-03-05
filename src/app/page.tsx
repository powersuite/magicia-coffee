import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, BUSINESS_INFO, TESTIMONIALS, SERVICE_AREAS } from "@/lib/constants";
import { getFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Mobile Coffee Cart & Catering | Brevard County, FL`,
  description:
    "Magicia Coffee Company is Brevard County's premier mobile coffee cart and catering service. Handcrafted espresso, lattes, and cappuccinos for weddings, corporate events, private parties, and pop-ups across Florida's Space Coast.",
  alternates: { canonical: "/" },
};

const homeFaqs = [
  {
    question: "What areas does Magicia Coffee Company serve?",
    answer:
      "Magicia Coffee Company serves all of Brevard County, Florida, including Melbourne, Palm Bay, Cocoa Beach, Titusville, Merritt Island, Viera, Rockledge, Satellite Beach, West Melbourne, Cape Canaveral, Cocoa, and Indialantic. We are a fully mobile coffee cart service covering Florida's entire Space Coast region.",
  },
  {
    question: "What types of events does Magicia Coffee cater?",
    answer:
      "We cater a wide variety of events including weddings, corporate events, trade shows, real estate open houses, grand openings, bridal showers, baby showers, birthday parties, holiday parties, community pop-ups, farmers markets, and more. Our mobile coffee cart brings the full coffee shop experience to any venue or location.",
  },
  {
    question: "How do I book Magicia Coffee for my event?",
    answer:
      "Booking is easy! Simply fill out our free quote request form on our website, call us at 321-321-5676, or email valeigha@magiciacoffee.com. We'll discuss your event details, guest count, and preferences to create a custom coffee catering package perfect for your occasion.",
  },
  {
    question: "What drinks does Magicia Coffee serve?",
    answer:
      "Our menu includes a full range of handcrafted espresso drinks including lattes, cappuccinos, americanos, mochas, macchiatos, and flat whites. We also offer specialty flavored lattes (vanilla, caramel, hazelnut, and seasonal specials), hot chocolate, fresh lemonade, and steamed milk for non-coffee drinkers and kids.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(homeFaqs)) }}
      />

      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(130,77,105,0.3),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40 relative z-10">
          <div className="max-w-3xl">
            <p className="text-rose/90 text-sm sm:text-base font-semibold tracking-widest uppercase mb-4">
              Brevard County&apos;s Premier Mobile Coffee Cart
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-tight font-[family-name:var(--font-playfair)] mb-6">
              {SITE_TAGLINE}
            </h1>
            <p className="text-lg sm:text-xl text-rose/90 mb-8 max-w-2xl leading-relaxed">
              Handcrafted espresso, lattes, and specialty drinks brought directly to
              your event. From weddings to corporate gatherings, {SITE_NAME} makes
              every occasion extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/request-quote"
                className="bg-cream text-purple hover:bg-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl text-center"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/services"
                className="border-2 border-cream/80 text-cream hover:bg-cream/10 px-8 py-4 rounded-full text-lg font-semibold transition-all text-center"
              >
                Explore Our Services
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-cream/80 text-sm">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-rose" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Fully Mobile Setup
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-rose" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Professional Baristas
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-rose" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Custom Menus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-plum text-sm font-semibold tracking-widest uppercase mb-3">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              Coffee Catering for Every Occasion
            </h2>
            <p className="text-darkest/70 max-w-2xl mx-auto text-lg">
              From intimate gatherings to large-scale corporate events, our mobile
              coffee cart delivers a premium coffee experience wherever you need it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Corporate Events",
                description:
                  "Impress clients and energize your team with a professional coffee cart at trade shows, open houses, and office events.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
                href: "/services/corporate-events",
              },
              {
                title: "Weddings",
                description:
                  "Make your special day even more memorable with an elegant mobile coffee bar for you and your guests.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                href: "/services/weddings",
              },
              {
                title: "Private Events",
                description:
                  "Birthdays, showers, holiday parties, and more — our coffee cart adds a special touch to any celebration.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                ),
                href: "/services/private-events",
              },
              {
                title: "Pop-Ups",
                description:
                  "Catch us at local markets, community events, and partner businesses throughout Brevard County.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                href: "/services/pop-ups",
              },
            ].map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white rounded-2xl p-8 shadow-sm border border-cream card-hover"
              >
                <div className="w-14 h-14 bg-cream rounded-xl flex items-center justify-center text-plum mb-5 group-hover:bg-purple group-hover:text-cream transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">
                  {service.title}
                </h3>
                <p className="text-darkest/70 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="text-plum font-semibold text-sm group-hover:text-purple transition-colors">
                  Learn More →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-plum text-sm font-semibold tracking-widest uppercase mb-3">
                Why Magicia
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                More Than Just Coffee — It&apos;s an Experience
              </h2>
              <p className="text-darkest/70 text-lg leading-relaxed mb-8">
                At {SITE_NAME}, we believe every event deserves something special.
                Our mobile coffee cart brings the warmth, aroma, and craft of a
                premium coffee shop directly to your venue — creating memorable
                moments your guests will love.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Handcrafted Drinks", desc: "Every drink made to order by a skilled barista using premium espresso and quality ingredients." },
                  { title: "Fully Mobile Setup", desc: "We bring everything — cart, equipment, supplies, and barista. You just pick the spot." },
                  { title: "Customizable Menus", desc: "Tailor the drink menu to match your event theme, season, or guest preferences." },
                  { title: "Professional & Reliable", desc: "From first inquiry to last latte, we handle every detail with care and professionalism." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 bg-cream rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-darkest">{item.title}</h3>
                      <p className="text-darkest/70 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-cream to-rose/30 rounded-3xl p-12 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="text-6xl mb-4">☕</div>
                <p className="text-plum font-semibold font-[family-name:var(--font-playfair)] text-xl">Photo Coming Soon</p>
                <p className="text-darkest/50 text-sm mt-2">Image of Magicia Coffee Cart in action</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-plum text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-darkest/70 max-w-2xl mx-auto text-lg">
              Don&apos;t just take our word for it — hear from the people who have experienced the Magicia difference.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.slice(0, 6).map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-cream card-hover">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-darkest/80 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <p className="font-bold text-darkest text-sm">{testimonial.name}</p>
                  <p className="text-plum text-xs">{testimonial.role} &middot; {testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-plum text-sm font-semibold tracking-widest uppercase mb-3">Where We Serve</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              Proudly Serving Brevard County & the Space Coast
            </h2>
            <p className="text-darkest/70 max-w-2xl mx-auto text-lg">
              Our mobile coffee cart travels throughout Brevard County, Florida, bringing handcrafted coffee to communities across the Space Coast.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {SERVICE_AREAS.map((area) => (
              <Link key={area.slug} href={`/service-areas#${area.slug}`} className="bg-cream-light hover:bg-cream text-center py-4 px-3 rounded-xl transition-colors border border-cream hover:border-plum/20">
                <span className="text-darkest font-semibold text-sm">{area.name}</span>
                <span className="block text-plum text-xs mt-0.5">FL</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/service-areas" className="text-plum hover:text-purple font-semibold transition-colors">
              View All Service Areas →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section for AEO */}
      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-plum text-sm font-semibold tracking-widest uppercase mb-3">Frequently Asked Questions</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              Everything You Need to Know
            </h2>
          </div>
          <div className="space-y-6">
            {homeFaqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-cream">
                <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">{faq.question}</h3>
                <p className="text-darkest/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Ready to Book Your Coffee Experience?
          </h2>
          <p className="text-rose/90 text-lg mb-8 max-w-2xl mx-auto">
            Let us bring the magic to your next event. Request a free, no-obligation quote and let&apos;s start planning something special.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-cream text-purple hover:bg-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl">
              Request a Free Quote
            </Link>
            <a href={BUSINESS_INFO.phoneLink} className="border-2 border-cream text-cream hover:bg-cream/10 px-8 py-4 rounded-full text-lg font-semibold transition-all">
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
