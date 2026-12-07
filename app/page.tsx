import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Edge from "@/components/Edge";
import Team from "@/components/Team";
import Portfolio from "@/components/Portfolio";
import Media from "@/components/Media";
import Footer from "@/components/Footer";
import { faqItems } from "@/content/faq";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://antifund.com",
    types: {
      "text/markdown": "/llms.txt",
      "application/json": "/portfolio.json",
    },
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.email ? `${item.answer} ${item.email}.` : item.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content" tabIndex={-1} className="home-page font-body">
        <Hero />
        <Portfolio />
        <Edge />
        <Team />
        <Media />
      </main>
      <Footer />
    </>
  );
}
