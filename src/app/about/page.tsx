import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Us | Meet the Owner of Magicia Coffee Company",
  description:
    "Learn about Magicia Coffee Company and founder Valeigha Maroney. We're Brevard County's favorite mobile coffee cart, bringing handcrafted espresso drinks to events across Florida's Space Coast.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }}
      />

      {/* Hero */}
      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Our Story</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            About {SITE_NAME}
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            A passion for coffee, a love for community, and a mission to make every event a little more magical.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                Meet Valeigha Maroney
              </h2>
              <div className="space-y-4 text-darkest/70 leading-relaxed">
                <p>
                  {SITE_NAME} was born from a simple idea: everyone deserves an amazing cup of coffee, no matter where they are. Founded by Valeigha Maroney right here in Brevard County, Florida, Magicia has quickly become the Space Coast&apos;s go-to mobile coffee cart for events of all kinds.
                </p>
                <p>
                  What started as a passion for crafting the perfect latte has grown into a full-service mobile coffee catering company that serves weddings, corporate events, private parties, and community pop-ups across Brevard County.
                </p>
                <p>
                  Valeigha brings warmth, energy, and genuine care to every event. Whether she&apos;s serving 20 guests at an intimate bridal shower or 200 at a corporate trade show, the experience is always personal, professional, and memorable.
                </p>
                <p>
                  At Magicia Coffee Company, we believe coffee has the power to bring people together. Every latte is handcrafted, every event is tailored, and every guest leaves with a smile.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/request-quote"
                  className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md inline-block"
                >
                  Book Valeigha for Your Event
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-cream to-rose/30 rounded-3xl p-12 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="text-6xl mb-4">👩‍🍳</div>
                <p className="text-plum font-semibold font-[family-name:var(--font-playfair)] text-xl">Photo Coming Soon</p>
                <p className="text-darkest/50 text-sm mt-2">Valeigha Maroney, Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              What Sets Us Apart
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality First",
                description: "We use premium espresso and quality ingredients in every single drink. No shortcuts, no compromises — just exceptional coffee crafted with care.",
                icon: "☕",
              },
              {
                title: "Community Focused",
                description: "As a local Brevard County business, we're invested in our community. From pop-ups at local markets to supporting community events, we love serving our neighbors.",
                icon: "🤝",
              },
              {
                title: "Unforgettable Experiences",
                description: "A coffee cart isn't just about the drinks — it's about creating a moment. We bring energy, warmth, and a touch of magic to every event we serve.",
                icon: "✨",
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-8">
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">
                  {value.title}
                </h3>
                <p className="text-darkest/70 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-purple py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-rose mb-6">
            Have an event coming up? We&apos;d love to be a part of it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/request-quote" className="bg-cream text-purple hover:bg-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">
              Request a Quote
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
