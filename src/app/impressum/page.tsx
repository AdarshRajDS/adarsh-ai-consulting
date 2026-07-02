import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Impressum | Adarsh Raj",
};

export default function ImpressumPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-white">Impressum</h1>

        <div className="space-y-6 text-slate-300">
          <section>
            <h2 className="text-xl font-semibold text-white">
              Angaben gemäß § 5 TMG
            </h2>
            <p>
              Adarsh Raj
              <br />
              Applied AI Engineer & Data Scientist
              <br />
              [Address placeholder — please update with your registered address]
              <br />
              Germany
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p>
              Email: [contact email placeholder]
              <br />
              Website:{" "}
              <Link href="/" className="text-blue-400 hover:underline">
                {process.env.NEXT_PUBLIC_SITE_URL ?? "This website"}
              </Link>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p>Adarsh Raj</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">Haftungsausschluss</h2>
            <p className="text-sm leading-relaxed">
              The contents of this website have been created with the greatest
              possible care. However, we cannot guarantee the accuracy,
              completeness, or timeliness of the content. As a service provider, we
              are responsible for our own content on these pages in accordance with
              general legislation.
            </p>
          </section>

          <p className="text-sm text-slate-500">
            This is a placeholder legal notice. Please update with your complete
            legal information before going live.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
