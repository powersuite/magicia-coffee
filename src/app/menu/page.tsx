import type { Metadata } from "next";
import Link from "next/link";
import { MENU_ITEMS } from "@/lib/constants";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Coffee Menu | Espresso, Lattes, Cappuccinos & More",
  description:
    "Explore the Magicia Coffee Company drink menu. Handcrafted espresso, lattes, cappuccinos, mochas, specialty flavored drinks, hot chocolate, and fresh lemonade. Available for events and pop-ups in Brevard County, FL.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Menu", url: "/menu" },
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
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Our Menu</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Handcrafted Drinks for Every Taste
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Every drink is made to order with premium espresso and quality ingredients. Our menu can be customized to fit your event perfectly.
          </p>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Espresso Drinks */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">
                Classic Espresso Drinks
              </h2>
              <p className="text-darkest/70">Our foundation — expertly pulled espresso in every cup</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MENU_ITEMS.espresso.map((item) => (
                <div key={item.name} className="bg-white rounded-2xl p-6 shadow-sm border border-cream card-hover">
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-darkest/70 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Specialty Drinks */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">
                Specialty Flavored Drinks
              </h2>
              <p className="text-darkest/70">Signature flavors that make every sip special</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MENU_ITEMS.specialty.map((item) => (
                <div key={item.name} className="bg-white rounded-2xl p-6 shadow-sm border border-cream card-hover">
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-darkest/70 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Other Drinks */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-3">
                Non-Coffee Options
              </h2>
              <p className="text-darkest/70">Something for everyone — including non-coffee drinkers and kids</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MENU_ITEMS.other.map((item) => (
                <div key={item.name} className="bg-white rounded-2xl p-6 shadow-sm border border-cream card-hover">
                  <h3 className="text-lg font-bold text-darkest font-[family-name:var(--font-playfair)] mb-2">
                    {item.name}
                  </h3>
                  <p className="text-darkest/70 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Menu Note */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
            Custom Menus Available
          </h2>
          <p className="text-darkest/70 mb-6 max-w-2xl mx-auto">
            Want something specific for your event? We can customize our menu to fit your theme, season, or guest preferences. Just let us know when you request your quote, and we&apos;ll create the perfect drink lineup.
          </p>
          <Link
            href="/request-quote"
            className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md inline-block"
          >
            Request a Custom Quote
          </Link>
        </div>
      </section>
    </>
  );
}
