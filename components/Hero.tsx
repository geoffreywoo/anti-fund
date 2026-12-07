import Link from "next/link";
import { introductionParagraphs } from "@/content/positioning";

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="mx-auto max-w-6xl">
        <div className="hero-frame">
          <p className="paper-label mb-5">Venture &amp; Growth · $250K–$50M+ · Formation to Pre-IPO</p>
          <h1 className="hero-heading">
            <span className="block">Capital is a commodity.</span>{" "}
            <span className="block">Attention is not.</span>
          </h1>

          {introductionParagraphs.map((paragraph) => (
            <p className="hero-lede" key={paragraph}>{paragraph}</p>
          ))}

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="mailto:founders@antifund.com?subject=Building%20with%20Anti%20Fund"
              className="paper-link inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em]"
            >
              Tell us what you&rsquo;re building <span aria-hidden="true" className="ml-1.5">→</span>
            </a>
            <Link
              href="/manifesto"
              className="paper-link inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em]"
            >
              Read the manifesto
            </Link>
            <a
              href="#investors"
              className="paper-link inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em]"
            >
              For limited partners
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
