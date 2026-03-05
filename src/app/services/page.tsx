import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema, getCateringServiceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Coffee Catering Services | Mobile Coffee Cart for Events",
  description:
    "Magicia Coffee Company offers mobile coffee cart catering for corporate events, weddings, private parties, and pop-ups in Brevard County, FL. Handcrafted espresso drinks for any occasion on Florida's Space Coast.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "Corporate Event Coffee Catering",
    description:
      "Make a lasting impression at your next corporate event with a professional mobile coffee cart. Whether it's a trade show, grand opening, real estate open house, employee appreciation day, or client meeting — our coffee cart creates a welcoming atmosphere that keeps people engaged and energized.",
    features: [
      "Trade shows & conferences",
      "Grand openings & ribbon cuttings",
      "Real estate open houses",
      "Employee appreciation events",
      "Client meetings & networking events",
      "Holiday office parties",
    ],
    href: "/services/corporate-events",
    icon: "🏢",
  },
  {
    title: "Wedding Coffee Catering",
    description:
      "Add an elegant touch to your special day with a beautiful mobile coffee bar. From the morning-of preparations to the reception, our coffee cart serves handcrafted espresso drinks that your guests will remember. We work with you to create a custom menu that complements your wedding theme.",
    features: [
      "Wedding day morning coffee service",
      "Ceremony intermission refreshments",
      "Reception coffee bar",
      "Rehearsal dinners",
      "Bridal brunch coffee service",
      "Custom menu to match your theme",
    ],
    href: "/services/weddings",
    icon: "💍",
  },
  {
    title: "Private Event Coffee Catering",
    description:
      "Celebrate life's special moments with a personal touch. Our mobile coffee cart is perfect for intimate gatherings and celebrations of all kinds. From bridal showers to birthday parties, we bring the full coffee shop experience to your private event.",
    features: [
      "Bridal & baby showers",
      "Birthday celebrations",
      "Anniversary parties",
      "Holiday gatherings",
      "Graduation parties",
      "Family reunions",
    ],
    href: "/services/private-events",
    icon: "🎉",
  },
  {
    title: "Pop-Up Coffee Cart",
    description:
      "Find Magicia Coffee at local markets, community events, and partner businesses throughout Brevard County. Our pop-up coffee cart brings handcrafted espresso drinks to the places you love. Follow us on Instagram to stay up to date on our next pop-up location.",
    features: [
      "Farmers markets & craft fairs",
      "Community festivals",
      "Partner business locations",
      "Neighborhood events",
      "Seasonal pop-up series",
      "Local business collaborations",
    ],
    href: "/services/pop-ups",
    icon: "📍",
  },
];

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getCateringServiceSchema()) }}
      />

      {/* Hero */}
      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Our Services</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Mobile Coffee Cart Catering Services
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            From corporate events to intimate celebrations, Magicia Coffee Company brings a premium coffee experience to every occasion in Brevard County, Florida.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={index % 2 !== 0 ? "lg:order-2" : ""}>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-darkest/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md inline-block"
                  >
                    Learn More
                  </Link>
                </div>
                <div className={`bg-white rounded-2xl p-8 border border-cream ${index % 2 !== 0 ? "lg:order-1" : ""}`}>
                  <h3 className="font-bold text-darkest mb-4">Perfect For:</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-darkest/70">
                        <svg className="w-5 h-5 text-plum shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              How It Works
            </h2>
            <p className="text-darkest/70 max-w-2xl mx-auto text-lg">
              Booking your coffee cart is simple. Here&apos;s how we make it happen.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Request a Quote", desc: "Fill out our quick form or give us a call. Tell us about your event, guest count, and date." },
              { step: "2", title: "Customize Your Menu", desc: "We'll work with you to create the perfect drink menu for your event and guests." },
              { step: "3", title: "Confirm & Book", desc: "Once everything looks great, secure your date with a deposit. We handle the rest." },
              { step: "4", title: "Enjoy the Magic", desc: "We arrive, set up, and serve handcrafted drinks that wow your guests. You just enjoy!" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-purple text-cream rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-darkest font-[family-name:var(--font-playfair)] text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-darkest/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/request-quote"
              className="bg-purple hover:bg-deep-purple text-cream px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-md"
            >
              Get Started — Request a Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-purple py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-4">
            Not Sure Which Service Is Right for You?
          </h2>
          <p className="text-rose mb-6">
            No problem! Reach out and we&apos;ll help you figure out the perfect coffee catering package for your event.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-cream text-purple hover:bg-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">
              Contact Us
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
