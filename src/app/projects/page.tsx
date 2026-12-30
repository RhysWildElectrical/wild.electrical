import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Electrical Projects Adelaide & Hills | Wild Electrical",
  description:
    "Recent Wild Electrical work: feature lighting, kitchen fit-outs and switchboards in Mitcham, Mount Barker, McLaren Vale and Aldinga.",
};

const projects = [
  {
    src: "/projects/mitcham-kitchen.jpg",
    alt: "Kitchen with downlights and LED strip lighting in Mitcham",
    blurb:
      "Mitcham: kitchen lighting including downlights and LED strip lighting.",
  },
  {
    src: "/projects/mitcham-living.jpg",
    alt: "Living area with pendant light and lit stairs in Mitcham",
    blurb:
      "Mitcham: feature pendant, downlights and LED strip lighting on the steps.",
  },
  {
    src: "/projects/project-1.jpg",
    alt: "Kitchen renovation electrical fit-out, character home",
    blurb:
      "Electrical fit-out including linear LED strip lighting, pendant drops over the island, and power points built into the benchtop.",
  },
  {
    src: "/projects/project-2.jpg",
    alt: "Kitchen renovation electrical fit-out, contemporary home",
    blurb:
      "Electrical fit-out including feature pendant lighting, under-cabinet task lighting, and power provisions for a full run of kitchen appliances.",
  },
  {
    src: "/projects/project-3.jpg",
    alt: "Kitchen renovation electrical fit-out, hillside home",
    blurb:
      "Electrical fit-out including recessed downlighting and bench-top power points.",
  },
  {
    src: "/projects/switchboard-mt-barker.jpg",
    alt: "Switchboard upgrade in Mount Barker",
    blurb: "Mount Barker: a complete switchboard upgrade.",
  },
  {
    src: "/projects/switchboard-mclaren-vale.jpg",
    alt: "New cafe switchboard in McLaren Vale",
    blurb: "McLaren Vale: a brand new switchboard for a café.",
  },
  {
    src: "/projects/switchboard-aldinga.jpg",
    alt: "New home switchboard in Aldinga",
    blurb: "Aldinga: a brand new switchboard for a new home.",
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
            Adelaide Hills and the Fleurieu Peninsula, from feature lighting and
            kitchen fit-outs to new and upgraded switchboards.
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
                <div className="relative aspect-[4/3] bg-wild-fog">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={
                      p.src.includes("switchboard")
                        ? "object-contain"
                        : "object-cover"
                    }
                  />
                </div>
                <p className="p-5 text-sm text-wild-ink/75">{p.blurb}</p>
              </div>
            ))}
          </div>

          <p className="mt-10">
            <Link href="/services/switchboard-upgrades" className="font-bold text-wild-pink">
              More about switchboard upgrades →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
