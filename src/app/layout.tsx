import type { Metadata } from "next";
import { Figtree, Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const TITLE = "Knowsun LLC — the Ann Arbor company behind Mikipage";
const DESCRIPTION =
  "Knowsun LLC is a Michigan software company, building with AI in Ann Arbor since 2011. We make and run Mikipage, the notes app where AI does the organizing, and we like meeting people building in Michigan and the Midwest.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Knowsun",
    "Knowsun LLC",
    "Mikipage",
    "AI notes app",
    "Ann Arbor software company",
    "Michigan AI company",
    "Ann Arbor",
    "Michigan",
    "Midwest",
    "Daniel Zhou",
    "AI consulting",
  ],
  metadataBase: new URL("https://knowsun.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://knowsun.com",
    siteName: "Knowsun",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: { icon: "/favicon.svg" },
};

const ORG_ID = "https://knowsun.com/#organization";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Knowsun LLC",
      alternateName: "Knowsun",
      url: "https://knowsun.com",
      logo: "https://knowsun.com/favicon.svg",
      email: "support@knowsun.com",
      description: DESCRIPTION,
      foundingDate: "2011",
      foundingLocation: { "@type": "Place", name: "Ann Arbor, Michigan" },
      areaServed: ["Ann Arbor", "Michigan", "Midwest United States"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ann Arbor",
        addressRegion: "MI",
        addressCountry: "US",
      },
      founder: { "@id": "https://knowsun.com/#daniel-zhou" },
      owns: { "@id": "https://mikipage.com/#app" },
    },
    {
      "@type": "Person",
      "@id": "https://knowsun.com/#daniel-zhou",
      name: "Daniel Zhou",
      honorificSuffix: "PhD",
      jobTitle: "Founder",
      image: "https://knowsun.com/team/daniel.jpg",
      worksFor: { "@id": ORG_ID },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Michigan" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://mikipage.com/#app",
      name: "Mikipage",
      url: "https://mikipage.com",
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web",
      description:
        "Never organize your notes again. Write on your own or with family and friends. AI finds what you need and gathers each topic into a page.",
      publisher: { "@id": ORG_ID },
      creator: { "@id": ORG_ID },
    },
    {
      "@type": "WebSite",
      "@id": "https://knowsun.com/#website",
      url: "https://knowsun.com",
      name: "Knowsun",
      publisher: { "@id": ORG_ID },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${figtree.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
