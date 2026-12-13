import Link from "next/link";
import HeroTrail from "@/components/HeroTrail";
import { introductionParagraphs } from "@/content/positioning";
import { horizonMetrics, horizonStatement } from "@/content/thesis";

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <HeroTrail />
      <div className="mx-auto max-w-6xl">
        <div className="hero-frame">
          <p className="paper-label mb-5">Venture &amp; Growth</p>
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
              Show us what you&rsquo;re building <span aria-hidden="true" className="ml-1.5">→</span>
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

          <div data-thesis-scale className="horizon-scale">
            <div className="grid grid-cols-1 md:grid-cols-3">
              {horizonMetrics.map((metric, index) => (
                <div
                  key={metric.id}
                  className={`min-w-0 py-5 ${
                    index > 0
                      ? "border-t border-line md:border-l md:border-t-0 md:pl-6"
                      : "md:pr-6"
                  }`}
                >
                  <div
                    className={`horizon-numeral ${
                      metric.isConstraint ? "text-accent" : "text-ink"
                    }`}
                  >
                    <data value={String(metric.value)}>
                      <span aria-hidden="true">{metric.display}</span>
                      <span className="sr-only">{metric.spoken}</span>
                    </data>
                  </div>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-ink">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-body text-sm leading-snug text-ink-muted">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line py-3">
              <p className="font-mono text-xs text-ink-soft">{horizonStatement}</p>
              <span className="paper-label">Robots · Agents · Attention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
