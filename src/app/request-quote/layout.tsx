import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Free Quote | Coffee Cart Catering | Brevard County",
  description:
    "Request a free, no-obligation quote for mobile coffee cart catering from Magicia Coffee Company. Weddings, corporate events, private parties, and pop-ups in Brevard County, FL.",
  alternates: { canonical: "/request-quote" },
};

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
