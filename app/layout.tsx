import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import Nav from "@/components/Nav";
import { team } from "@/components/Team";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  variable: "--font-source-serif",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-sans",
});

const siteDescription =
  "Anti Fund backs technical founders from formation through growth, underwriting a world of ten billion robots and ten trillion agents. Capital is a commodity. Attention is not.";

export const metadata: Metadata = {
  title: "Anti Fund",
  applicationName: "Anti Fund",
  description: siteDescription,
  metadataBase: new URL("https://antifund.com"),
  openGraph: {
    title: "Anti Fund",
    description: siteDescription,
    url: "https://antifund.com",
    siteName: "Anti Fund",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anti Fund",
    description: siteDescription,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://antifund.com/#organization",
  name: "Anti Fund",
  legalName: "Anti Fund Investment Fund LLC",
  url: "https://antifund.com",
  description: siteDescription,
  sameAs: [
    "https://x.com/antifund",
    "https://instagram.com/antifund",
    "https://linkedin.com/company/antifund",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "founder inquiries",
      email: "founders@antifund.com",
    },
    {
      "@type": "ContactPoint",
      contactType: "investor relations",
      email: "ir@antifund.com",
    },
  ],
  member: team.map((member) => ({
    "@type": "Person",
    name: member.name,
    jobTitle: member.title,
    ...(member.profileUrl ? { sameAs: member.profileUrl } : {}),
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${plexMono.variable} ${plexSans.variable}`}>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
