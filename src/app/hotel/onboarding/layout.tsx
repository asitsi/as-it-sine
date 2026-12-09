import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "HotelOS Property Onboarding",
  description:
    "Onboard your hotel property in 5 guided steps with As-it sine HotelOS.",
  path: "/hotel/onboarding",
  noIndex: true,
});

export default function HotelOnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
