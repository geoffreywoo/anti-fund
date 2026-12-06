import {
  type Company,
  featuredCompanies,
  formatStageLabel,
  portfolioGroups,
  portfolioStats,
} from "@/components/Portfolio";
import { team } from "@/components/Team";
import { founderTestimonials } from "@/components/Testimonials";
import { attentionDefinition, phoneIntroduction, phoneQuestion } from "@/content/approach";
import { faqItems } from "@/content/faq";
import { openRoles } from "@/content/jobs";
import { manifestoEdition, manifestoParagraphs, manifestoPublished } from "@/content/manifesto";
import { archiveConversations, featuredConversations, featuredFieldStories } from "@/content/media";
import { introductionParagraphs, investmentMandate } from "@/content/positioning";

const site = "https://antifund.com";

function investmentLine(company: Company) {
  const attribution = company.personal ? " (personal investment)" : "";
  const rounds = formatStageLabel(company.stage).replaceAll("*", " (personal investment)");
  const ticker = company.ticker ? ` [${company.ticker.label}](${company.ticker.url})` : "";
  const note = company.attributionNote ? ` ${company.attributionNote}.` : "";
  return `- [${company.name}](${company.url})${attribution} — ${company.description}${ticker} Invested ${company.partnered} · ${rounds}.${note}`;
}

const portfolio = [
  { title: "Featured investments", companies: featuredCompanies },
  ...portfolioGroups,
].map(({ title, companies }) =>
  `### ${title}\n\n${companies.map(investmentLine).join("\n")}`
).join("\n\n");

const questions = faqItems.map(({ question, answer, email }) => {
  const contact = email ? ` [${email}](mailto:${email}).` : "";
  return `### ${question}\n\n${answer}${contact}`;
}).join("\n\n");

const roster = team.map(({ name, title, profileUrl, bioText }) => {
  const member = profileUrl ? `[${name}](${profileUrl})` : name;
  return `- **${member}** — ${title}. ${bioText}`;
}).join("\n");

const references = founderTestimonials.map((testimonial) => {
  const author = testimonial.profileUrl
    ? `[${testimonial.name}](${testimonial.profileUrl})`
    : testimonial.name;
  const company = testimonial.companyName && testimonial.companyUrl
    ? ` [${testimonial.companyName}](${testimonial.companyUrl})`
    : "";
  const context = testimonial.context ? ` (${testimonial.context})` : "";
  return `> “${testimonial.quote}”\n>\n> — ${author}, ${testimonial.role}${company}${context}`;
}).join("\n\n");

const fieldVisits = featuredFieldStories.map((story) =>
  `- [${story.title}](${story.href}) (${story.source}) — ${story.description}`
).join("\n");

const conversations = [...featuredConversations, ...archiveConversations].map((item) =>
  `- [${item.label}](${item.href}) (${item.type})`
).join("\n");

const roles = openRoles.map(({ slug, title, summary }) =>
  `- [${title}](${site}/job/${slug}) — ${summary}`
).join("\n");

export const agentProfile = `# Anti Fund

> Anti Fund is a venture capital firm. ${investmentMandate}

Capital is a commodity. Attention is not.

${introductionParagraphs.join("\n\n")}

## Firm snapshot

- **Mandate:** ${investmentMandate}
- **Strategies:** Venture (pre-seed & seed technical founders at formation) · Growth & opportunities (concentrated growth & pre-IPO category leaders)
- **Check size:** $250K–$50M+ (lead or participate)
- **Portfolio breadth:** ${portfolioStats.total} selected investments · ${portfolioStats.acquired} acquisitions · ${portfolioStats.ipo} IPO
- **Founder inquiries:** [founders@antifund.com](mailto:founders@antifund.com)
- **Limited partner inquiries:** [ir@antifund.com](mailto:ir@antifund.com)

## Investment approach

### ${phoneQuestion}

${phoneIntroduction}

${attentionDefinition}

### Founder references

${references}

- [Investment approach](${site}/#edge) — Technical judgment & GTM, distribution/narrative/policy, and founder introductions.
- [Founder references](${site}/#proof) — Founders describe their work with Anti Fund and its partners.
- [Anti Fund Manifesto](${site}/manifesto) — ${manifestoPublished}. The investment thesis on AI, robotics and automation.

## Anti Fund Manifesto (${manifestoEdition} / ${manifestoPublished})

${manifestoParagraphs.join("\n\n")}

## Founder and investor questions

${questions}

[Contact Anti Fund](${site}/#contact) · [Common questions](${site}/#faq)

## Team

${roster}

[Team biographies](${site}/#team)

## Selected investments

The [public portfolio](${site}/#portfolio) includes personal investments by Geoff Woo, identified below. [Portfolio disclosures](${site}/legal)

${portfolio}

## Field notes & conversations

### Field visits

${fieldVisits}

### Conversations & events

${conversations}

## Careers

${roles}

[Careers at Anti Fund](${site}/job)

## More from Anti Fund

- [Homepage](${site}/)
- [Media and field visits](${site}/#media)
- [Legal notices](${site}/legal)
`;
