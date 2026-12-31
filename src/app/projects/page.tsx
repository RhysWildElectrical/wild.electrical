import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Electrical Projects Adelaide & Hills | Wild Electrical",
  description:
    "Recent Wild Electrical work: EV charger installation, feature lighting and kitchen electrical fit-outs across Adelaide and the Adelaide Hills.",
};

const projects = [
  {
    src: "/projects/mitcham-alfresco.jpg",
    alt: "Alfresco with ceiling fan, outdoor heaters and downlights in Mitcham",
    blurb: "Mitcham: alfresco electrical including ceiling fan, outdoor heaters and downlights.",
  },
  {
    src: "/projects/tesla-ev-charger.jpg",
    alt: "Tesla three-phase EV charger installed on a wall in Mitcham",
    blurb: "Mitcham: three-phase Tesla EV charger installation.",
  },
  {
    src: "/projects/mitcham-kitchen.jpg",
    alt: "Kitchen with downlights and LED strip lighting in Mitcham",
    blurb:
      "Mitcham: kitchen lighting including recessed downlights and LED strip lighting.",
  },
  {
    src: "/projects/mitcham-living.jpg",
    alt: "Living area with pendant light and lit stairs in Mitcham",
    blurb:
      "Mitcham: feature pendant, recessed downlights and LED strip lighting on the stairs.",
  },
  {
    src: "/projects/bedroom-lighting.jpg",
    alt: "Bedroom with recessed ceiling LED lighting and hanging bedside pendants",
    blurb:
      "Mitcham: Bedroom feature lighting with indirect LED strip lighting in the recessed ceiling, downlights and bedside hanging pendants.",
  },
  {
    src: "/projects/project-1.jpg",
    alt: "Kitchen renovation electrical fit-out, character home",
    blurb:
      "Norwood: Complete Home Renovation fully rewired with Linear LED lighting.",
  },
  {
    src: "/projects/project-2.jpg",
    alt: "Kitchen renovation electrical fit-out, contemporary home",
    blurb:
      "Mt Barker: Feature pendant lighting, New Downlights and power throughout.",
  },
  {
    src: "/projects/project-3.jpg",
    alt: "Kitchen renovation electrical fit-out, hillside home",
    blurb:
      "Wattle Park: Brand New Kitchen overlooking the city, including downlights, New Switches and Power Points.",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-wild-purple py-16 text-white sm:py-20">
        <Container>
          <h1 className="font-display text-4xl sm:text-5xl">
            Our Electrical Projects
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Recent work by Wild Electrical across Metropolitan Adelaide, the
            Adelaide Hills and the Fleurieu Peninsula, including EV charger
            installation, feature lighting and kitchen electrical fit-outs.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div
                key={p.src}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="p-5 text-sm text-wild-ink/75">{p.blurb}</p>
              </div>
            ))}
          </div>

          <p className="mt-10">
            <Link href="/services/switchboard-upgrades" className="font-bold text-wild-pink">
              See our switchboard work →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
