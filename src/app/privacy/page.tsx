import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | Adarsh Raj",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-white">Privacy Policy</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-slate-300">
          <p>Last updated: July 2026</p>

          <section>
            <h2 className="text-xl font-semibold text-white">Overview</h2>
            <p>
              This website collects information you voluntarily submit through
              forms — including the AI Maturity Assessment, consultation request,
              and checklist download forms. Your information is used to prepare a
              personalized AI maturity summary and to contact you about consultation
              options.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Data collected</h2>
            <ul className="list-disc space-y-1 pl-6">
              <li>Contact information (name, email, phone)</li>
              <li>Company information (name, website, industry, size)</li>
              <li>Assessment responses and maturity scores</li>
              <li>Consultation preferences and scheduling details</li>
              <li>Company website URL for personalization purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">How data is used</h2>
            <p>
              Submitted data is forwarded to our automation backend for processing.
              This includes preparing personalized summaries, following up on
              consultation requests, and improving service delivery. We do not sell
              your data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Company website</h2>
            <p>
              When you provide your company website, it may be used to personalize
              follow-up communications and meeting preparation. The website itself
              does not scrape or enrich company websites — it only collects the URL
              with your consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Your rights</h2>
            <p>
              Under GDPR and applicable EU data protection laws, you have the right
              to access, correct, or delete your personal data. Contact us to exercise
              these rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p>
              For privacy-related inquiries, please use the contact form on the{" "}
              <Link href="/#contact" className="text-blue-400 hover:underline">
                main page
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
