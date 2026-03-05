import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pop-Up Coffee Cart | Local Events & Markets | Brevard County",
  description:
    "Find the Magicia Coffee pop-up cart at farmers markets, community events, and local businesses throughout Brevard County, FL. Follow us for locations across Florida's Space Coast.",
  alternates: { canonical: "/services/pop-ups" },
};

export default function PopUpsPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Pop-Ups", url: "/services/pop-ups" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }} />

      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Pop-Up Coffee Cart</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Find Us Around Brevard County
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Catch the Magicia Coffee Cart at local markets, community events, and partner businesses throughout the Space Coast. Follow us on Instagram for our latest pop-up locations!
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-6">
                Your Favorite Coffee, Right in Your Neighborhood
              </h2>
              <div className="space-y-4 text-darkest/70 leading-relaxed">
                <p>We love being part of the Brevard County community! Our pop-up coffee cart brings handcrafted espresso drinks to farmers markets, craft fairs, community festivals, and local businesses throughout the Space Coast.</p>
                <p>Whether you&apos;re shopping at a Saturday morning market or checking out a local business event, stop by for a perfectly crafted latte, cappuccino, or any of our specialty drinks. It&apos;s the best way to discover what Magicia Coffee is all about.</p>
              </div>
              <div className="mt-8 p-6 bg-white rounded-2xl border border-cream">
                <h3 className="font-bold text-darkest mb-3">Stay Updated on Pop-Up Locations</h3>
                <p className="text-darkest/70 text-sm mb-4">Follow us on Instagram for real-time updates on where we&apos;ll be next!</p>
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-purple hover:bg-deep-purple text-cream px-6 py-3 rounded-full font-semibold transition-colors shadow-md inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  Follow @magicia_coffee
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-darkest text-lg mb-4">Where You&apos;ll Find Us:</h3>
              <div className="space-y-3">
                {[
                  "Farmers Markets",
                  "Craft Fairs & Art Shows",
                  "Community Festivals",
                  "Local Business Events",
                  "Neighborhood Block Parties",
                  "Seasonal Holiday Markets",
                  "Wellness & Fitness Events",
                  "Charity Fundraisers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-cream">
                    <svg className="w-5 h-5 text-plum shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-darkest/80">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-white rounded-2xl border border-cream">
                <h3 className="font-bold text-darkest mb-3">Want Magicia at Your Location?</h3>
                <p className="text-darkest/70 text-sm mb-4">If you&apos;re a business owner or event organizer and want Magicia Coffee at your location, we&apos;d love to partner with you!</p>
                <Link href="/contact" className="text-plum hover:text-purple font-semibold transition-colors">
                  Get in Touch →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-purple py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-4">Want to Book a Private Event Instead?</h2>
          <p className="text-rose mb-6">Love our pop-up coffee? Bring the Magicia experience to your own event!</p>
          <Link href="/request-quote" className="bg-cream text-purple hover:bg-white px-8 py-3 rounded-full font-semibold transition-colors shadow-lg">
            Request a Catering Quote
          </Link>
        </div>
      </section>
    </>
  );
}
