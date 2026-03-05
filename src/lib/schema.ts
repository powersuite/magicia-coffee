import { BUSINESS_INFO, SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./constants";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "FoodEstablishment"],
    name: SITE_NAME,
    alternateName: BUSINESS_INFO.alternateName,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    founder: {
      "@type": "Person",
      name: BUSINESS_INFO.owner,
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: BUSINESS_INFO.address.stateCode,
      addressLocality: BUSINESS_INFO.address.region,
      addressCountry: "US",
    },
    areaServed: [
      {
        "@type": "County",
        name: "Brevard County",
        containedInPlace: {
          "@type": "State",
          name: "Florida",
        },
      },
    ],
    serviceType: [
      "Mobile Coffee Cart",
      "Coffee Catering",
      "Event Catering",
      "Wedding Catering",
      "Corporate Coffee Service",
    ],
    priceRange: "$$",
    sameAs: [
      BUSINESS_INFO.instagram,
      BUSINESS_INFO.facebook,
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "20:00",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Coffee Catering Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Corporate Event Coffee Catering",
            description:
              "Professional mobile coffee cart service for corporate events, trade shows, grand openings, and office appreciation days in Brevard County, FL.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wedding Coffee Catering",
            description:
              "Elegant mobile coffee bar service for weddings, rehearsal dinners, and bridal events across Florida's Space Coast.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Private Event Coffee Catering",
            description:
              "Mobile coffee cart catering for private parties, showers, birthdays, and celebrations in Brevard County.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Coffee Cart Pop-Up Events",
            description:
              "Mobile coffee pop-up service at farmers markets, community events, and local businesses throughout the Space Coast.",
          },
        },
      ],
    },
  };
}

export function getCateringServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CateringService",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: BUSINESS_INFO.phone,
    areaServed: {
      "@type": "County",
      name: "Brevard County, Florida",
    },
    provider: {
      "@type": "LocalBusiness",
      name: SITE_NAME,
    },
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
