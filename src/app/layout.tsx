import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { barlow, restartHard } from "@/fonts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wild Electrical | Residential, Commercial, Industrial & Solar Electricians",
  description:
    "Wild Electrical: licensed electricians covering residential, commercial, industrial and solar work, new homes, renovations, and utility-scale solar farm maintenance.",
};

// Tells search engines who the business is and links it to its profiles.
const business = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: site.name,
  legalName: "Wild Electrical Pty Ltd",
  url: `https://www.${site.domain}`,
  logo: `https://www.${site.domain}/logo/WILD_Electrical_Logo_Purple.png`,
  image: `https://www.${site.domain}/logo/WILD_Electrical_Logo_Purple.png`,
  telephone: "+61411608100",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mount Barker",
    addressRegion: "SA",
    addressCountry: "AU",
  },
  areaServed: ["Adelaide Hills", "Metropolitan Adelaide", "Fleurieu Peninsula"],
  sameAs: [site.social.facebook, site.social.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${restartHard.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18484002372"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18484002372');
                        document.addEventListener('click', function (e) {
              var link = e.target.closest && e.target.closest('a[href^="tel:"]');
              if (link) {
                gtag('event', 'conversion', {'send_to': 'AW-18484002372/0aUkCO_lztYdEMT87e1E'});
              }
            }, true);          `}
        </Script>
      </body>
    </html>
  );
}
