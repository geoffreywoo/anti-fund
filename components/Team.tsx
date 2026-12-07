import Image from "next/image";
import type { ReactNode } from "react";

type TeamMember = {
  name: string;
  title: string;
  profileUrl?: string;
  bioText: string;
  bio: ReactNode;
};

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="paper-link"
    >
      {children}
    </a>
  );
}

export const team: TeamMember[] = [
  {
    name: "Geoff Woo",
    title: "Co-founder & Managing Partner",
    profileUrl: "https://geoffreywoo.com",
    bioText:
      "Geoff Woo is a Stanford Computer Science graduate, entrepreneur, and computer scientist. His first company, Glassmap (YC S11), was acquired by Groupon. He is a co-inventor and co-author of numerous US patents and peer-reviewed science papers. He is chairman of Ketone-IQ and Archive, and a board director of Betr and W. At Anti Fund, he leads technical underwriting and works closely with founders from formation through growth.",
    bio: (
      <>
        Geoff Woo is a Stanford Computer Science graduate, entrepreneur, and
        computer scientist. His first company, Glassmap (YC S11), was{" "}
        <ExternalLink href="https://techcrunch.com/2012/11/01/groupon-quietly-acquires-location-based-social-recommendations-startup-glassmap/">
          acquired by Groupon
        </ExternalLink>
        . He is a co-inventor and co-author of numerous{" "}
        <ExternalLink href="https://patents.google.com/?inventor=Geoffrey+Woo">
          US patents
        </ExternalLink>{" "}
        and{" "}
        <ExternalLink href="https://scholar.google.com/scholar?hl=en&q=%22Geoffrey+Woo%22">
          peer-reviewed science papers
        </ExternalLink>
        . He is chairman of{" "}
        <ExternalLink href="https://ketone.com">Ketone-IQ</ExternalLink> and{" "}
        <ExternalLink href="https://archive.com">Archive</ExternalLink>, and a
        board director of <ExternalLink href="https://betr.app">Betr</ExternalLink>{" "}
        and <ExternalLink href="https://getw.com">W</ExternalLink>. At Anti
        Fund, he leads technical underwriting and works closely with founders
        from formation through growth.
      </>
    ),
  },
  {
    name: "Jake Paul",
    title: "Co-founder & Managing Partner",
    profileUrl: "https://x.com/jakepaul",
    bioText:
      "Jake Paul is an entrepreneur and professional boxer. His Paul vs Tyson event reached 65M peak concurrent streams on Netflix, and he was among Google's five most-searched athletes in 2024. He founded Most Valuable Promotions and co-founded Betr and W. At Anti Fund, he brings mass cultural reach, consumer company-building experience, and founder distribution.",
    bio: (
      <>
        Jake Paul is an entrepreneur and professional boxer. His Paul vs Tyson
        event reached 65M peak concurrent streams on Netflix, and he was among
        Google's five{" "}
        <ExternalLink href="https://trends.withgoogle.com/year-in-search/2024/">
          most-searched athletes
        </ExternalLink>{" "}
        in 2024. He founded{" "}
        <ExternalLink href="https://mostvaluablepromotions.com">
          Most Valuable Promotions
        </ExternalLink>
        {" "}and co-founded <ExternalLink href="https://betr.app">Betr</ExternalLink>{" "}
        and{" "}
        <ExternalLink href="https://getw.com">W</ExternalLink>. At Anti Fund,
        he brings mass cultural reach, consumer company-building experience,
        and founder distribution.
      </>
    ),
  },
  {
    name: "Logan Paul",
    title: "General Partner",
    profileUrl: "https://x.com/LoganPaul",
    bioText:
      "Logan Paul is an entrepreneur, creator, and professional wrestler. He co-founded PRIME and hosts Impaulsive. At Anti Fund, he supports consumer brand building, media distribution, and founder reach.",
    bio: (
      <>
        Logan Paul is an entrepreneur, creator, and professional wrestler. He
        co-founded <ExternalLink href="https://drinkprime.com">PRIME</ExternalLink>{" "}
        and hosts Impaulsive. At Anti Fund, he supports consumer brand
        building, media distribution, and founder reach.
      </>
    ),
  },
  {
    name: "Steve Han",
    title: "Partner",
    bioText:
      "Steve Han previously invested at March Capital and worked at Deutsche Bank. Born in Korea and raised across India and China, he studied Economics and Environmental Economics & Policy at UC Berkeley. At Anti Fund, he works across sourcing, technical diligence, and founder support.",
    bio: (
      <>
        Steve Han previously invested at March Capital and worked at Deutsche
        Bank. Born in Korea and raised across India and China, he studied
        Economics and Environmental Economics & Policy at UC Berkeley. At Anti
        Fund, he works across sourcing, technical diligence, and founder
        support.
      </>
    ),
  },
  {
    name: "Laura Brady",
    title: "Managing Director, Capital Formation",
    bioText:
      "Laura Brady spent 15 years in institutional capital markets at Bank of America and Knight Capital and previously served as EVP at Strive. She also serves as CEO of Jake Paul's family office and holds a BA in Government from Harvard University.",
    bio: (
      <>
        Laura Brady spent 15 years in institutional capital markets at Bank of
        America and Knight Capital and previously served as EVP at Strive. She
        also serves as CEO of Jake Paul's family office and holds a BA in
        Government from Harvard University.
      </>
    ),
  },
];

export default function Team() {
  return (
    <section id="team" className="page-section">
      <div className="mx-auto max-w-6xl">
        <div className="section-frame">
          <h2 className="paper-label">Team</h2>

          <div className="space-y-6 sm:space-y-8">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:items-start">
              <figure className="w-full max-w-[560px] lg:max-w-[340px]">
                <div className="overflow-hidden border border-line bg-paper-alt">
                  <Image
                    src="/team-general-partners.jpg"
                    alt="Geoff Woo, Jake Paul, and Logan Paul seated together."
                    width={2048}
                    height={2560}
                    sizes="(min-width: 1280px) 340px, (min-width: 1024px) 28vw, (min-width: 640px) 560px, calc(100vw - 40px)"
                    className="aspect-[4/3] h-auto w-full object-cover object-[center_48%]"
                  />
                </div>
                <figcaption className="mt-2 paper-label sm:mt-3">General Partners</figcaption>
              </figure>

              <div>
                <dl className="mb-6 grid gap-4 border-y border-line py-4 sm:grid-cols-3">
                  <div>
                    <dt className="paper-label">Underwriting</dt>
                    <dd className="mt-1 font-body text-sm text-ink">Geoff Woo · Steve Han</dd>
                  </div>
                  <div>
                    <dt className="paper-label">Distribution</dt>
                    <dd className="mt-1 font-body text-sm text-ink">Jake Paul · Logan Paul</dd>
                  </div>
                  <div>
                    <dt className="paper-label">Capital formation</dt>
                    <dd className="mt-1 font-body text-sm text-ink">Laura Brady</dd>
                  </div>
                </dl>

                <div data-team-roster className="border-y border-line">
                {team.map((member) => (
                  <article
                    key={member.name}
                    className="border-b border-line py-4 last:border-b-0"
                  >
                    <div>
                      <h3 className="font-body text-lg font-medium leading-snug text-ink sm:text-xl">
                        {member.profileUrl ? (
                          <a
                            href={member.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="paper-link"
                          >
                            {member.name}
                          </a>
                        ) : (
                          member.name
                        )}
                      </h3>
                      <p className="mt-1 font-body text-xs leading-relaxed text-ink-muted">
                        {member.title}
                      </p>
                      <p data-team-bio className="mt-2 max-w-3xl font-body text-[15px] leading-relaxed text-ink-soft">
                        {member.bio}
                      </p>
                    </div>
                  </article>
                ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
