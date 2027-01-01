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

const jobs = [
  {
    src: "/projects/switchboard-mt-barker.jpg",
    title: "Mount Barker",
    text: "A complete switchboard upgrade.",
  },
  {
    src: "/projects/switchboard-mclaren-vale.jpg",
    title: "McLaren Vale café",
    text: "A brand new switchboard with clearly labelled circuits.",
  },
  {
    src: "/projects/switchboard-aldinga.jpg",
    title: "Aldinga",
    text: "A brand new switchboard for a new home.",
  },
  {
    src: "/projects/1568c729-f362-4d07-8d65-999536fd3188.jpeg",
    title: "Residential switchboard",
    text: "Neat, tidy wiring inside the board.",
  },
];

const questions = [
  {
    q: "How do I know if my switchboard needs upgrading?",
    a: "Common signs are ceramic or rewireable fuses, no safety switches, circuit breakers that keep tripping, or heat marks or a burning smell at the switchboard. Adding solar, air conditioning or a renovation can also mean your switchboard needs an upgrade.",
  },
  {
    q: "What does a switchboard upgrade from Wild Electrical involve?",
    a: "Wild Electrical inspects your existing switchboard, replaces old fuses with circuit breakers, installs safety switches, then tests the work and provides a certificate of compliance.",
  },
  {
    q: "Which areas does Wild Electrical upgrade switchboards in?",
    a: "Wild Electrical is based in Mount Barker and upgrades switchboards for homes and businesses across the Adelaide Hills, Metropolitan Adelaide and the Fleurieu Peninsula.",
  },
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

      <section className="bg-wild-fog py-14 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl text-wild-purple">
            Common questions
          </h2>
          <div className="mt-6 max-w-3xl space-y-6">
            {questions.map((item) => (
              <div key={item.q}>
                <h3 className="font-bold text-wild-purple">{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap gap-6 text-sm font-bold text-wild-pink">
            <Link href="/services">All electrical services →</Link>
            <Link href="/projects">Recent projects →</Link>
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl text-wild-purple">
            Recent switchboard work
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {jobs.map((job) => (
              <figure key={job.src}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-wild-fog">
                  <Image
                    src={job.src}
                    alt={`${job.title}: ${job.text}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="mt-3 text-sm">
                  <strong className="block text-wild-purple">{job.title}</strong>
                  {job.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
