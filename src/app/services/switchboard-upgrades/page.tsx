import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Switchboard Upgrades Adelaide & Hills | Wild Electrical",
  description:
    "Switchboard upgrades in Metropolitan Adelaide, the Adelaide Hills and Fleurieu Peninsula. Licensed electricians. Request a quote.",
};

const signs = [
  "Ceramic or rewireable fuses",
  "No safety switches",
  "Circuit breakers that keep tripping",
  "Adding solar or air conditioning",
  "Adding new commercial kitchen equipment",
  "Renovating or extending your home",
  "Heat marks or a burning smell at the switchboard",
];

const work = [
  "Inspecting your existing switchboard",
  "Replacing old fuses with circuit breakers",
  "Installing safety switches",
  "Testing and providing a certificate of compliance",
];

export default function SwitchboardUpgradesPage() {
  return (
    <>
      <section className="bg-wild-purple py-16 text-white sm:py-20">
        <Container>
          <h1 className="font-display text-4xl sm:text-5xl">
            Switchboard Upgrades in Adelaide and Surrounds
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Wild Electrical upgrades switchboards for homes and businesses
            across Metropolitan Adelaide, the Adelaide Hills and the Fleurieu
            Peninsula.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-full bg-wild-pink px-7 py-3.5 text-sm font-bold uppercase text-white">
              Get a Quote
            </Link>
            <a href={site.phoneHref} className="rounded-full border-2 border-white/40 px-7 py-3.5 text-sm font-bold text-white">
              {site.phone}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-wild-purple">
              Signs you may need an upgrade
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {signs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-wild-purple">
              What we do
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-14 sm:pb-20">
        <Container>
          <h2 className="font-display text-2xl text-wild-purple">
            Recent work: McLaren Vale
          </h2>
          <p className="mt-3 mb-6 max-w-2xl">
            A brand new switchboard for a McLaren Vale café, with clearly
            labelled circuits for the kitchen and equipment.
          </p>
          <Image
            src="/projects/switchboard-mclaren-vale.jpg"
            alt="New café switchboard with labelled circuit breakers in McLaren Vale"
            width={1199}
            height={1600}
            sizes="(min-width: 640px) 448px, 100vw"
            className="h-auto w-full max-w-md rounded-2xl"
          />
        </Container>
      </section>
    </>
  );
}
