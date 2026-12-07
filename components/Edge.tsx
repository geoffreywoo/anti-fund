import Link from "next/link";
import Testimonials from "@/components/Testimonials";
import {
  attentionDefinition,
  phoneIntroduction,
  phoneKicker,
  phoneQuestion,
} from "@/content/approach";
import { manifestoHomepageExcerpt } from "@/content/manifesto";

const capabilities = [
  {
    name: "Technical judgment & GTM",
    description:
      "Direct product and market calls from operators who have built and sold companies—pushing early teams toward market-validated technical verticals before noise.",
  },
  {
    name: "Distribution, narrative & policy",
    description:
      "We pair technical underwriting with cultural reach—putting founders in front of enterprise buyers, senior engineers, media, and policymakers in Washington.",
  },
  {
    name: "The phone call",
    description:
      "From closing flagship customers and recruiting executives to bringing strategic co-investors onto the cap table, we stay close at consequential forks.",
  },
];

export default function Edge() {
  return (
    <section id="edge" className="page-section">
      <div className="mx-auto max-w-6xl">
        <div className="section-frame">
          <div className="section-rail">
            <span aria-hidden="true" className="section-index">02</span>
            <h2 className="paper-label">Investment approach</h2>
          </div>
          <div className="section-body">
            <div>
              <p className="mb-2 font-mono text-xs text-ink-muted">{phoneKicker}</p>
              <h3 className="axiom-quote" style={{ maxWidth: "30ch" }}>{phoneQuestion}</h3>
              <p className="section-lede">{phoneIntroduction}</p>
              <a
                href="mailto:founders@antifund.com?subject=One%20person%20I%20need%20on%20the%20phone"
                className="paper-link mt-4 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em]"
              >
                Give us a name <span aria-hidden="true" className="ml-1.5">→</span>
              </a>
            </div>
            <p className="max-w-[65ch] border-l-2 border-line-strong pl-4 text-base leading-[1.65] text-ink">
              {attentionDefinition}
            </p>
            <div className="grid gap-6 md:grid-cols-3 md:gap-8">
              {capabilities.map((capability, index) => (
                <article key={capability.name} className="border-t border-line pt-4">
                  <span className="font-mono text-[11px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1.5 font-body text-base font-semibold leading-snug text-ink">
                    {capability.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    {capability.description}
                  </p>
                </article>
              ))}
            </div>
            <Testimonials />
            <div id="thesis" className="border-t border-line pt-5">
              <div id="manifesto" className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <p data-home-manifesto-excerpt className="max-w-[58ch] text-base leading-[1.65] text-ink-soft">
                  {manifestoHomepageExcerpt}
                </p>
                <Link href="/manifesto" className="paper-link inline-flex min-h-11 w-fit shrink-0 items-center font-mono text-xs">
                  Read the manifesto
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
