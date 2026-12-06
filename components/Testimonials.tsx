import { pensiveReference } from "@/content/approach";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  companyName?: string;
  companyUrl?: string;
  profileUrl?: string;
  context?: string;
};

export const founderTestimonials: Testimonial[] = [
  {
    quote:
      "Geoff was one of the earliest investors for both Ramp and Paribus, and he is a trusted advisor and a key strategic sounding board. With Ramp, Geoff has directly boosted our topline revenue and growth by introducing us to and helping us close key customers and hire superstar executives. Geoff is on my shortlist to bring onboard for any company I'm involved with.",
    name: "Eric Glyman",
    context: "Geoff Woo invested personally in Ramp's Seed and Series B rounds. Anti Fund invested in Series D.",
    role: "CEO & Co-founder,",
    companyName: "Ramp",
    companyUrl: "https://ramp.com/",
    profileUrl: "https://x.com/eglyman",
  },
  {
    quote:
      "Anti Fund was our first investor and a key sounding board for strategic decisions. They're direct and candid when it matters, skipping unnecessary niceties in favor of clear, actionable support. Geoff has been my most valuable investor from the start, pushing me towards market-validated technical verticals and a business development approach focused on generating meaningful signal before noise.",
    name: "Gianluca Bencomo",
    context: "Anti Fund was Efference's first investor (2025).",
    role: "CEO & Co-founder,",
    companyName: "Efference",
    companyUrl: "https://efference.ai/",
    profileUrl: "https://x.com/gianlucabencomo",
  },
  {
    ...pensiveReference,
    context: "Anti Fund invested in Pensive's Seed round (2025).",
    quote: `Geoff and Steve are one of the best partners to have as a founder. They are incredibly well connected - ${pensiveReference.quote} Steve is always responsive, pushing us to think in unconventional angles. I would highly recommend Anti Fund to any exceptional founders.`,
  },
  {
    quote:
      "Geoff was one of our first investors and committed to backing Chronosphere before our company was even set up. He is incredibly networked in tech and investor circles and has been a key strategic thought partner. He is one of those rare humans that wields deep technical, product, and business expertise.",
    name: "Rob Skillington",
    context: "Chronosphere was a personal investment by Geoff Woo.",
    role: "CTO & Co-founder,",
    companyName: "Chronosphere",
    companyUrl: "https://chronosphere.io/",
    profileUrl: "https://www.linkedin.com/in/robskillington/",
  },
];

export function TestimonialFigure({
  testimonial,
  className = "py-5",
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure className={className}>
      <blockquote className="max-w-[72ch] text-base leading-relaxed text-ink">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-soft">
        {testimonial.profileUrl ? (
          <a href={testimonial.profileUrl} target="_blank" rel="noopener noreferrer" className="paper-link font-medium">{testimonial.name}</a>
        ) : <span className="font-medium">{testimonial.name}</span>}
        <span> · {testimonial.role} </span>
        {testimonial.companyName && testimonial.companyUrl ? (
          <a href={testimonial.companyUrl} target="_blank" rel="noopener noreferrer" className="paper-link">{testimonial.companyName}</a>
        ) : null}
        {testimonial.context ? <p className="mt-1 text-xs text-ink-muted">{testimonial.context}</p> : null}
      </figcaption>
    </figure>
  );
}

const featuredTestimonials = founderTestimonials.slice(0, 2);
const additionalTestimonials = founderTestimonials.slice(2);

export default function Testimonials() {
  return (
    <div id="proof" aria-label="Founder references" className="space-y-4">
      <p className="paper-label">Founder references</p>
      <div className="divide-y divide-line border-y border-line">
        {featuredTestimonials.map((testimonial) => (
          <TestimonialFigure key={testimonial.name} testimonial={testimonial} />
        ))}
      </div>
      <details data-founder-references className="editorial-disclosure border-b border-line">
        <summary>
          <span>More founder references</span>
          <span aria-hidden="true" className="editorial-disclosure-icon">+</span>
        </summary>
        <div className="divide-y divide-line border-t border-line">
          {additionalTestimonials.map((testimonial) => (
            <TestimonialFigure key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </details>
    </div>
  );
}
