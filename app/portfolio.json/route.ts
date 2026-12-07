import { allCompanies, type Company, portfolioStats } from "@/components/Portfolio";
import { getLayerForCompany, stackLayers } from "@/content/stack";
import {
  designLoadDisclaimer,
  designLoadMetrics,
  designLoadStatement,
  designLoadSubline,
  siteAsOf,
  siteRevision,
} from "@/content/thesis";

export const dynamic = "force-static";

type RoundAttribution = {
  stage: string;
  year?: number;
  investor: "anti-fund" | "geoff-woo-personal";
};

function toSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getStatus(stage: string): "active" | "acquired" | "public" {
  if (/\bipo\b/i.test(stage)) {
    return "public";
  }
  if (/\bexit\b/i.test(stage)) {
    return "acquired";
  }
  return "active";
}

function getInvestorScope(company: Company): "anti-fund" | "geoff-woo-personal" | "mixed" {
  if (company.personal) {
    return "geoff-woo-personal";
  }
  if (company.stage.includes("*")) {
    return "mixed";
  }
  return "anti-fund";
}

function parseRounds(company: Company): RoundAttribution[] {
  const parts = company.stage
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);

  return parts.map((rawPart) => {
    const isPersonalPart = rawPart.endsWith("*") || Boolean(company.personal);
    const stage = rawPart.replace(/\*+$/, "");
    return {
      stage,
      ...(isPersonalPart && company.partnered
        ? { year: Number(company.partnered) }
        : !company.stage.includes("*") && parts.length === 1
          ? { year: Number(company.partnered) }
          : {}),
      investor: isPersonalPart ? "geoff-woo-personal" : "anti-fund",
    };
  });
}

const payload = {
  schemaVersion: "antifund.portfolio/v1",
  revision: siteRevision,
  asOf: siteAsOf,
  entity: {
    name: "Anti Fund",
    legalName: "Anti Fund Investment Fund LLC",
    url: "https://antifund.com",
  },
  publicDisclosureNotice:
    "Anti Fund does not publish fund sizes, AUM, valuations, IRR, TVPI, or MOIC on this site. Personal investments by Geoff Woo are separated from fund positions. Nothing here constitutes an offer to sell or solicitation of an offer to buy any security.",
  summary: {
    total: portfolioStats.total,
    fundInvestments: portfolioStats.fundTotal,
    fundAcquisitions: portfolioStats.fundAcquired,
    ipo: portfolioStats.ipo,
    personalInvestments: portfolioStats.personalTotal,
    personalAcquisitions: portfolioStats.personalAcquired,
  },
  designLoad: {
    statement: designLoadStatement,
    subline: designLoadSubline,
    disclaimer: designLoadDisclaimer,
    metrics: designLoadMetrics.map(({ id, value, unitLabel, subline }) => ({
      id,
      value,
      unitLabel,
      subline,
    })),
  },
  stackLayers: stackLayers.map(({ id, axis, label, summary, companyNames }) => ({
    id,
    axis,
    label,
    summary,
    count: companyNames.length,
    companies: companyNames,
  })),
  investments: allCompanies.map((company) => {
    const layer = getLayerForCompany(company.name);
    return {
      name: company.name,
      slug: toSlug(company.name),
      url: company.url,
      description: company.description,
      layer: layer.id,
      axis: layer.axis,
      firstInvested: Number(company.partnered),
      stage: company.stage,
      status: getStatus(company.stage),
      investorScope: getInvestorScope(company),
      rounds: parseRounds(company),
      affiliations: company.affiliation ? [company.affiliation] : [],
      ...(company.attributionNote ? { attributionNote: company.attributionNote } : {}),
      ...(company.ticker ? { ticker: company.ticker } : {}),
    };
  }),
};

export function GET() {
  return Response.json(payload, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
