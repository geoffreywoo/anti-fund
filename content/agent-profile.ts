import {
  type Company,
  featuredCompanies,
  formatStageLabel,
  portfolioGroups,
} from "@/components/Portfolio";
import { team } from "@/components/Team";
import { pensiveReference, phoneIntroduction, phoneQuestion } from "@/content/approach";
import { faqItems } from "@/content/faq";
import { openRoles } from "@/content/jobs";
import { manifestoPublished } from "@/content/manifesto";
import { introductionParagraphs, investmentMandate } from "@/content/positioning";

const site = "https://antifund.com";

function investmentLine(company: Company) {
  const attribution = company.personal ? " (personal investment)" : "";
  const rounds = formatStageLabel(company.stage).replaceAll("*", " (personal investment)");
  const ticker = company.ticker ? ` [${company.ticker.label}](${company.ticker.url})` : "";
  return `- [${company.name}](${company.url})${attribution} — ${company.description}${ticker} Invested ${company.partnered} · ${rounds}.`;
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

const roster = team.map(({ name, title, profileUrl }) => {
  const member = profileUrl ? `[${name}](${profileUrl})` : name;
  return `- ${member} — ${title}`;
}).join("\n");

const roles = openRoles.map(({ slug, title, summary }) =>
  `- [${title}](${site}/job/${slug}) — ${summary}`
).join("\n");

export const agentProfile = `# Anti Fund

> Anti Fund is a venture capital firm. ${investmentMandate}

Capital is a commodity. Attention is not.

${introductionParagraphs.join("\n\n")}

## Investment approach

### ${phoneQuestion}

${phoneIntroduction}

> “${pensiveReference.quote}”
>
> — [${pensiveReference.name}](${pensiveReference.profileUrl}), ${pensiveReference.role} [${pensiveReference.companyName}](${pensiveReference.companyUrl})

- [Investment approach](${site}/#edge) — Product judgment, customer introductions, distribution, financing and hiring.
- [Founder references](${site}/#proof) — Founders describe their work with Anti Fund and its partners.
- [Anti Fund Manifesto](${site}/manifesto) — ${manifestoPublished}. The investment thesis on AI, robotics and automation.

## Founder and investor questions

${questions}

[Contact Anti Fund](${site}/#contact) · [Common questions](${site}/#faq)

## Team

${roster}

[Team biographies](${site}/#team)

## Selected investments

The [public portfolio](${site}/#portfolio) includes personal investments, identified below. [Portfolio disclosures](${site}/legal)

${portfolio}

## Careers

${roles}

[Careers at Anti Fund](${site}/job)

## More from Anti Fund

- [Homepage](${site}/)
- [Media and field visits](${site}/#media)
- [Legal notices](${site}/legal)
`;
