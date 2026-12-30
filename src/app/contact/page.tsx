import type { Metadata } from "next";
import Container from "@/components/Container";
import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Electrician Mount Barker | Contact Wild Electrical",
  description:
    "Contact Wild Electrical, based in Mount Barker, servicing the Adelaide Hills, Metropolitan Adelaide and Fleurieu Peninsula. Request a quote.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-wild-purple py-16 text-white sm:py-20">
        <Container>
          <h1 className="font-display text-4xl sm:text-5xl">
            Contact Your Mount Barker Electrician
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Wild Electrical is based in Mount Barker and services the Adelaide
            Hills, Metropolitan Adelaide and the Fleurieu Peninsula. Send an
            enquiry or call us about switchboard upgrades, new homes,
            renovations, solar, air conditioning, and commercial or industrial
            work.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl text-wild-purple">Get in Touch</h2>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-semibold text-wild-ink/60">Phone</dt>
                <dd>
                  <a href={site.phoneHref} className="text-wild-pink hover:underline">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-wild-ink/60">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="text-wild-pink hover:underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-wild-ink/60">Based In</dt>
                <dd>Mount Barker, South Australia</dd>
              </div>
              <div>
                <dt className="font-semibold text-wild-ink/60">Service Areas</dt>
                <dd>Adelaide Hills, Metropolitan Adelaide and Fleurieu Peninsula</dd>
              </div>
              <div>
                <dt className="font-semibold text-wild-ink/60">Hours</dt>
                                <dd>24/7 callouts available.</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
