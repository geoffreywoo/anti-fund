import { allCompanies, type Company, portfolioStats } from "@/components/Portfolio";
import { getLayerForCompany, stackLayers } from "@/content/stack";
import { horizonMetrics, horizonStatement } from "@/content/thesis";

export const dynamic = "force-static";

type RoundAttribution = {
  stage: string;
  year?: number;
  investor: "anti-fund" | "geoff-woo-personal";
};

type CompanyEvent = {
  type: "acquisition" | "merger";
  label?: string;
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

function splitStageParts(stage: string): string[] {
  return stage
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

function isLifecycleEvent(part: string): boolean {
  const clean = part.replace(/\*+$/, "");
  return /^exit$/i.test(clean) || /merged/i.test(clean);
}

function parseEvents(company: Company): CompanyEvent[] {
  return splitStageParts(company.stage).flatMap((rawPart): CompanyEvent[] => {
    const part = rawPart.replace(/\*+$/, "");
    if (/^exit$/i.test(part)) {
      return [{ type: "acquisition" }];
    }
    if (/merged/i.test(part)) {
      return [{ type: "merger", label: part }];
    }
    return [];
  });
}

function parseRounds(company: Company): RoundAttribution[] {
  const roundParts = splitStageParts(company.stage).filter((part) => !isLifecycleEvent(part));

  return roundParts.map((rawPart, index) => {
    const isPersonalPart = rawPart.endsWith("*") || Boolean(company.personal);
    const stage = rawPart.replace(/\*+$/, "");
    const includeYear =
      Boolean(company.partnered) &&
      (roundParts.length === 1 || (index === 0 && isPersonalPart));

    return {
      stage,
      ...(includeYear ? { year: Number(company.partnered) } : {}),
      investor: isPersonalPart ? "geoff-woo-personal" : "anti-fund",
    };
  });
}

const payload = {
  schemaVersion: "antifund.portfolio/v1",
  entity: {
    name: "Anti Fund",
    legalName: "Anti Fund Investment Fund LLC",
    url: "https://antifund.com",
  },
  publicDisclosureNotice:
    "This dataset covers selected investments disclosed on antifund.com. Anti Fund does not publish fund sizes, AUM, fund valuations, position values, IRR, TVPI, or MOIC on this site. Personal investments by Geoff Woo are separated from fund positions. Nothing here constitutes an offer to sell or solicitation of an offer to buy any security.",
  summary: {
    total: portfolioStats.total,
    fundInvestments: portfolioStats.fundTotal,
    fundAcquisitions: portfolioStats.fundAcquired,
    ipo: portfolioStats.ipo,
    personalInvestments: portfolioStats.personalTotal,
    personalAcquisitions: portfolioStats.personalAcquired,
  },
  thesis: {
    statement: horizonStatement,
    metrics: horizonMetrics.map(({ id, value, display, label, description }) => ({
      id,
      value,
      display,
      label,
      description,
    })),
  },
  stackLayers: stackLayers.map(({ id, label, summary, companyNames }) => ({
    id,
    label,
    summary,
    count: companyNames.length,
    companies: companyNames,
  })),
  investments: allCompanies.map((company) => {
    const layer = getLayerForCompany(company.name);
    const events = parseEvents(company);
    return {
      name: company.name,
      slug: toSlug(company.name),
      url: company.url,
      description: company.description,
      layer: layer.id,
      firstInvested: Number(company.partnered),
      stage: company.stage,
      status: getStatus(company.stage),
      investorScope: getInvestorScope(company),
      rounds: parseRounds(company),
      ...(events.length > 0 ? { events } : {}),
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
