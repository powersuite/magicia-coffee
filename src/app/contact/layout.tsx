import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Magicia Coffee Company",
  description:
    "Contact Magicia Coffee Company for questions, partnerships, or pop-up inquiries. Call 321-321-5676, email valeigha@magiciacoffee.com, or fill out our contact form. Serving Brevard County, FL.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
