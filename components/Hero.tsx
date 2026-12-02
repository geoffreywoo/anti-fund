import { founderIntroduction, investmentThesis } from "@/content/positioning";

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="mx-auto max-w-6xl">
        <div className="hero-frame">
          <p className="paper-label mb-5">Venture &amp; Growth</p>
          <h1 className="hero-heading">
            <span className="block">Capital is a commodity.</span>{" "}
            <span className="block">Attention is not.</span>
          </h1>

          <p className="hero-lede">
            {investmentThesis}
          </p>
          <p className="hero-lede">
            {founderIntroduction}
          </p>
        </div>
      </div>
    </section>
  );
}
