import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Electrical Projects Adelaide & Hills | Wild Electrical",
  description:
    "Recent Wild Electrical work: EV charger installation, feature lighting and kitchen electrical fit-outs across Adelaide and the Adelaide Hills.",
};

const suburbs = [
  {
    name: "Flaxley",
    projects: [
      {
        src: "/projects/flaxley-kitchen.jpg",
        alt: "Green and timber kitchen with downlights in Flaxley",
        blurb: "Kitchen electrical including downlights and power points.",
      },
      {
        src: "/projects/flaxley-living.jpg",
        alt: "Open plan living area and kitchen with downlights in Flaxley",
        blurb: "Downlights throughout the open plan living and kitchen area.",
      },
      {
        src: "/projects/flaxley-kitchen-living.jpg",
        alt: "Kitchen island with sage green cabinets and downlights through to the living area in Flaxley",
        blurb: "New kitchen with downlights through to the living area.",
      },
      {
        src: "/projects/flaxley-entrance.jpg",
        alt: "Front entrance with black wall light and hallway downlights in Flaxley",
        blurb: "All new exterior wall lights and downlights through the entry.",
      },
    ],
  },
  {
    name: "Hahndorf",
    projects: [
      {
        src: "/projects/hahndorf-bathroom.jpg",
        alt: "Bathroom with feature wall light between two mirrors in Hahndorf",
        blurb: "Bathroom feature wall light, switches and power points.",
      },
      {
        src: "/projects/hahndorf-living.jpg",
        alt: "Living room with ceiling fan light, downlights and electric fireplace in Hahndorf",
        blurb: "Living room ceiling fan with light, downlights and power for the electric fireplace and TV.",
      },
      {
        src: "/projects/hahndorf-entrance.jpg",
        alt: "Entrance with downlights on a raked ceiling in Hahndorf",
        blurb: "Downlights through the entry and raked ceiling living area.",
      },
    ],
  },
  {
    name: "Mitcham",
    projects: [
      {
        src: "/projects/mitcham-alfresco.jpg",
        alt: "Alfresco with louvre roof, ceiling fan, outdoor heaters and downlights in Mitcham",
        blurb: "Alfresco electrical including a ceiling fan, outdoor heaters, downlights, and complete wiring and commissioning of the louvre roof.",
      },
      {
        src: "/projects/tesla-ev-charger.jpg",
        alt: "Tesla three-phase EV charger installed on a wall in Mitcham",
        blurb: "Three-phase Tesla EV charger installation.",
      },
      {
        src: "/projects/mitcham-kitchen.jpg",
        alt: "Kitchen with downlights and LED strip lighting in Mitcham",
        blurb: "Kitchen lighting including downlights and LED strip lighting.",
      },
      {
        src: "/projects/mitcham-living.jpg",
        alt: "Living area with pendant light and lit stairs in Mitcham",
        blurb: "Feature pendant, downlights and LED strip lighting on the stairs.",
      },
      {
        src: "/projects/bedroom-lighting.jpg",
        alt: "Bedroom with recessed ceiling LED lighting and hanging bedside pendants in Mitcham",
        blurb: "Bedroom feature lighting with indirect LED strip lighting in the ceiling, downlights and pendants.",
      },
    ],
  },
  {
    name: "Mount Barker",
    projects: [
      {
        src: "/projects/project-2.jpg",
        alt: "Kitchen with pendant lighting and downlights in a contemporary Mount Barker home",
        blurb: "Feature pendant lighting, new downlights and power throughout.",
      },
      {
        src: "/projects/mt-barker-kitchen.jpg",
        alt: "Kitchen with woven pendant lights and downlights in Mount Barker",
        blurb: "Kitchen with feature pendants and downlights.",
      },
      {
        src: "/projects/mt-barker-pantry.jpg",
        alt: "Butler pantry with LED strip lighting under timber cabinets in Mount Barker",
        blurb: "LED strip lighting under the pantry cabinets.",
      },
    ],
  },
  {
    name: "Norwood",
    projects: [
      {
        src: "/projects/project-1.jpg",
        alt: "Renovated kitchen with linear LED lighting in a Norwood character home",
        blurb: "Complete home renovation, fully rewired with linear LED lighting.",
      },
      {
        src: "/projects/norwood-hallway.jpg",
        alt: "Hallway with recessed downlights linking old and new parts of a Norwood home",
        blurb: "Downlights in the new hallway.",
      },
      {
        src: "/projects/norwood-north-kitchen.jpg",
        alt: "Kitchen with two pendant lights, a suspended linear LED light and downlights in Norwood",
        blurb: "Kitchen with feature pendants, suspended linear LED lighting and downlights.",
      },
    ],
  },
  {
    name: "Wattle Park",
    projects: [
      {
        src: "/projects/project-3.jpg",
        alt: "New kitchen with downlights and power points in a Wattle Park hillside home",
        blurb: "Brand new kitchen overlooking the city, including downlights, new switches and power points.",
      },
    ],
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
          <div className="space-y-14">
            {suburbs.map((suburb) => (
              <div key={suburb.name}>
                <h2 className="font-display text-2xl text-wild-purple sm:text-3xl">
                  {suburb.name}
                </h2>
                <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {suburb.projects.map((p) => (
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
