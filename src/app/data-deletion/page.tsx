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
  title: "Data Deletion Instructions — AS-IT SINE & HotelOS",
  description:
    "Step-by-step instructions for hotel admins and WhatsApp end-users to request deletion of WABA tokens, uploaded RAG files, and chat logs from AS-IT SINE HotelOS.",
  path: "/data-deletion",
  keywords: [
    "AS-IT SINE data deletion",
    "HotelOS data deletion",
    "WhatsApp data deletion request",
  ],
});

const DELETION_STEPS = [
  {
    step: "Step 1",
    title: "Send a Deletion Request Email",
    body: `Email ${CONTACT_EMAIL} from your registered hotel admin email address or include the WhatsApp phone number associated with your interaction. Use the subject line: "Data Deletion Request — HotelOS / AS-IT SINE".`,
  },
  {
    step: "Step 2",
    title: "Specify What Data to Delete",
    body: "Indicate whether you are requesting removal of: (a) your connected WhatsApp Business Account (WABA) access tokens and webhook bindings; (b) uploaded hotel knowledge-base / RAG files (tariffs, menus, policies); and/or (c) WhatsApp conversation logs and pre-check-in KYC records.",
  },
  {
    step: "Step 3",
    title: "Identity Verification & Purge Execution",
    body: "Our security team verifies ownership of the requesting account or phone number and permanently purges the requested records from active databases, vector indexes, and encrypted backups.",
  },
  {
    step: "Step 4",
    title: "Completion Confirmation (Within 7 Business Days)",
    body: "All verified data deletion requests are completed within 7 business days, and you will receive a written confirmation email once the purge is finalized.",
  },
];

export default function DataDeletionPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Data Deletion", path: "/data-deletion" },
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
            User Privacy &amp; App Review
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Data Deletion Instructions
          </h1>
          <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
            {LEGAL_ENTITY_NAME} ({UDYAM_NUMBER}) • {COMPANY_LOCATION}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b1124] p-8 sm:p-12 shadow-sm space-y-8">
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              In accordance with Meta Platform Terms and applicable data protection laws,
              hotel administrators and WhatsApp end-users interacting with{" "}
              <strong>AS-IT SINE HotelOS</strong> can request complete deletion of their
              personal data, WABA tokens, uploaded RAG files, and chat logs at any time.
            </p>

            <div className="space-y-6">
              {DELETION_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6"
                >
                  <span className="inline-block rounded-full sine-gradient-bg px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    {item.step}
                  </span>
                  <h2 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs font-semibold">
                <Link
                  href="/privacy-policy"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  Terms of Service
                </Link>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Data%20Deletion%20Request%20-%20HotelOS`}
                className="rounded-full sine-gradient-bg px-6 py-2.5 text-xs font-semibold text-white shadow-sm"
              >
                Email {CONTACT_EMAIL} →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
