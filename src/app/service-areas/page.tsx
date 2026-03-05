import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_AREAS, BUSINESS_INFO } from "@/lib/constants";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Service Areas | Coffee Cart Catering Across Brevard County, FL",
  description:
    "Magicia Coffee Company serves all of Brevard County, Florida. Mobile coffee cart catering in Melbourne, Palm Bay, Cocoa Beach, Titusville, Merritt Island, Viera, Rockledge, Satellite Beach, and more across the Space Coast.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Service Areas", url: "/service-areas" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumbSchema(breadcrumbs)) }} />

      <section className="hero-gradient py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rose/90 text-sm font-semibold tracking-widest uppercase mb-4">Service Areas</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-cream font-[family-name:var(--font-playfair)] mb-6">
            Mobile Coffee Cart Catering Across Brevard County
          </h1>
          <p className="text-rose/90 text-lg max-w-2xl">
            Magicia Coffee Company is proud to serve communities throughout Brevard County and Florida&apos;s Space Coast. Our mobile coffee cart travels to you — wherever your event is.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-cream-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
              Cities & Communities We Serve
            </h2>
            <p className="text-darkest/70 max-w-2xl mx-auto text-lg">
              From Titusville in the north to Palm Bay in the south, we bring premium handcrafted coffee to events across the entire Space Coast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.slug}
                id={area.slug}
                className="bg-white rounded-2xl p-8 shadow-sm border border-cream card-hover scroll-mt-24"
              >
                <h3 className="text-xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-2">
                  Coffee Cart Catering in {area.name}, FL
                </h3>
                <p className="text-darkest/70 text-sm leading-relaxed mb-4">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-cream text-plum text-xs px-3 py-1 rounded-full">Weddings</span>
                  <span className="bg-cream text-plum text-xs px-3 py-1 rounded-full">Corporate</span>
                  <span className="bg-cream text-plum text-xs px-3 py-1 rounded-full">Private Events</span>
                  <span className="bg-cream text-plum text-xs px-3 py-1 rounded-full">Pop-Ups</span>
                </div>
                <Link href="/request-quote" className="text-plum hover:text-purple font-semibold text-sm transition-colors">
                  Book in {area.name} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-darkest font-[family-name:var(--font-playfair)] mb-4">
            Don&apos;t See Your Area Listed?
          </h2>
          <p className="text-darkest/70 mb-6 max-w-2xl mx-auto">
            We may still be able to serve your event! If you&apos;re located in or near Brevard County, reach out and let&apos;s discuss bringing Magicia Coffee to your location.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-purple hover:bg-deep-purple text-cream px-8 py-3 rounded-full font-semibold transition-colors shadow-md">
              Contact Us
            </Link>
            <a href={BUSINESS_INFO.phoneLink} className="border-2 border-purple text-purple hover:bg-purple hover:text-cream px-8 py-3 rounded-full font-semibold transition-colors">
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
