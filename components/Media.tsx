import Image from "next/image";
import {
  archiveConversations,
  type ConversationItem,
  featuredConversations,
  featuredFieldStories,
  type FieldStoryItem,
} from "@/content/media";

function FieldStory({ item }: { item: FieldStoryItem }) {
  return (
    <article className="grid gap-4 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] sm:items-center sm:gap-6">
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden border border-line bg-paper-alt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Image
          src={item.imageSrc}
          alt={item.alt}
          width={1280}
          height={720}
          sizes="(min-width: 1280px) 380px, (min-width: 1024px) 32vw, (min-width: 640px) 42vw, calc(100vw - 40px)"
          className="aspect-video h-auto w-full object-cover"
        />
      </a>
      <div>
        <p className="paper-label">{item.dateline}</p>
        <h3 className="mt-2 font-body text-lg font-medium leading-snug text-ink sm:text-xl">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="paper-link"
          >
            {item.title}
          </a>
        </h3>
        <p className="mt-2 font-body text-[15px] leading-relaxed text-ink-soft">
          {item.description}
        </p>
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="paper-link mt-3 inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.08em]"
          aria-label={`Watch the visit: ${item.title}`}
        >
          Watch the visit <span aria-hidden="true" className="ml-1.5">↗</span>
        </a>
      </div>
    </article>
  );
}

function ConversationRow({ item }: { item: ConversationItem }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_48px] items-baseline gap-4 border-b border-line py-3 last:border-b-0">
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="paper-link font-body text-[15px] leading-relaxed"
      >
        {item.label}
      </a>
      <span className="text-right font-mono text-xs text-ink-muted">
        {item.type}
      </span>
    </div>
  );
}

export default function Media() {
  return (
    <section id="media" className="page-section">
      <div className="mx-auto max-w-6xl">
        <div className="section-frame">
          <div className="section-rail">
            <span aria-hidden="true" className="section-index">04</span>
            <div className="paper-label">Field notes</div>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <h2 className="section-heading">On the ground.</h2>

            <div data-featured-field-story className="space-y-6 sm:space-y-8">
              {featuredFieldStories.slice(0, 3).map((item) => (
                <FieldStory key={item.href} item={item} />
              ))}
            </div>

            <div data-featured-conversations>
              <p className="paper-label mb-3">Selected conversations</p>
              <div className="border-y border-line">
                {featuredConversations.map((item) => (
                  <ConversationRow key={item.href} item={item} />
                ))}
              </div>
            </div>

            <details data-media-archive className="editorial-disclosure border-b border-line">
              <summary>
                <span>More conversations &amp; field notes</span>
                <span aria-hidden="true" className="editorial-disclosure-icon">+</span>
              </summary>
              <div className="space-y-6 border-t border-line py-6 sm:space-y-8">
                {featuredFieldStories.slice(3).map((item) => (
                  <FieldStory key={item.href} item={item} />
                ))}

                <div>
                  <p className="paper-label mb-3">Archive</p>
                  <div className="border-t border-line">
                    {archiveConversations.map((item) => (
                      <ConversationRow key={item.href} item={item} />
                    ))}
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
