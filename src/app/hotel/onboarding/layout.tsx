import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "HotelOS Onboarding — Newly Launched Hospitality SaaS by As-it sine",
  description:
    "Onboard your hotel property in 5 guided steps with As-it sine HotelOS. Configure details, location, amenities, multi-currency pricing, and media.",
  path: "/hotel/onboarding",
  keywords: ["HotelOS", "hotel onboarding", "hospitality SaaS", "As-it sine product"],
});

export default function HotelOnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
