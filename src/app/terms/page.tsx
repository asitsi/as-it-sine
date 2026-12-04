import Link from "next/link";
import { SineWaveBackdrop } from "@/components/SineWaveBackdrop";
import {
  COMPANY_LOCATION,
  CONTACT_EMAIL,
  LEGAL_ENTITY_NAME,
  UDYAM_NUMBER,
  createPageMetadata,
  getBreadcrumbSchema,
} from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms of Service — As-it sine & HotelOS",
  description:
    "Terms of Service governing As-it sine software services, HotelOS SaaS, and WhatsApp Business API automation.",
  path: "/terms",
  keywords: ["As-it sine terms of service", "HotelOS terms", "WhatsApp automation terms"],
});

const TERMS_SECTIONS = [
  {
    id: "scope",
    title: "1. Scope of HotelOS SaaS & Software Services",
    body: "As-it sine provides custom software engineering (websites, mobile apps, SaaS platforms, and AI agents) as well as As-it sine HotelOS—a WhatsApp AI Concierge, direct booking engine, in-room QR dining, and digital pre-check-in SaaS platform for hospitality properties.",
  },
  {
    id: "client-responsibilities",
    title: "2. Hotel Client Responsibilities & WhatsApp Compliance",
    body: "Onboarded hotels and business clients are solely responsible for: (a) obtaining explicit guest opt-in before initiating outbound WhatsApp messages; (b) maintaining accurate room tariffs, availability, restaurant menus, and applicable GST/tax slabs inside HotelOS; and (c) adhering strictly to Meta Platforms, Inc.'s WhatsApp Business Messaging Policy and Commerce Policy.",
  },
  {
    id: "payments",
    title: "3. Payment & Subscription Terms",
    body: "Direct guest booking and F&B payments processed through HotelOS settle directly into the onboarded hotel's connected merchant payment gateway (such as Razorpay, Cashfree, or Stripe) with zero booking commission charged by As-it sine. SaaS subscription fees or custom development milestones are billed as agreed in the applicable order form or service agreement.",
  },
  {
    id: "liability",
    title: "4. Limitation of Liability",
    body: "To the maximum extent permitted by applicable law, As-it sine shall not be liable for any indirect, incidental, special, or consequential damages, including loss of revenue, data, or third-party platform downtime (including Meta WhatsApp Cloud API, PMS/OTA channel managers, or payment gateway outages).",
  },
  {
    id: "governing-law",
    title: "5. Governing Law & Jurisdiction",
    body: `These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to these Terms shall be subject to the exclusive jurisdiction of the courts in Pune, Maharashtra, India.`,
  },
  {
    id: "contact",
    title: "6. Legal Entity & Contact",
    body: `Operated by ${LEGAL_ENTITY_NAME} (Udyam Registration: ${UDYAM_NUMBER}), ${COMPANY_LOCATION}. For legal or compliance inquiries, contact ${CONTACT_EMAIL}.`,
  },
];

export default function TermsPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-24">
        <SineWaveBackdrop />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-white/80 dark:bg-slate-900/80 px-4 py-1 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300 backdrop-blur-md">
            Legal &amp; Compliance
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
            Effective Date: December 1, 2026 • {LEGAL_ENTITY_NAME} ({UDYAM_NUMBER})
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b1124] p-8 sm:p-12 shadow-sm space-y-10">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              By accessing <strong>asitsine.com</strong>, using <strong>As-it sine HotelOS</strong>,
              or engaging <strong>{LEGAL_ENTITY_NAME}</strong> for software services, you agree to
              the following Terms of Service.
            </p>

            {TERMS_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 border-t border-slate-100 dark:border-slate-800/90 pt-8"
              >
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  {sec.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {sec.body}
                </p>
              </article>
            ))}

            <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/privacy-policy"
                className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                ← View Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="rounded-full sine-gradient-bg px-6 py-2.5 text-xs font-semibold text-white shadow-sm"
              >
                Contact Legal Team →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
