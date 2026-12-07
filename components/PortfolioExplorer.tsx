"use client";

import Image from "next/image";
import { useState } from "react";
import type { StackLayer } from "@/content/stack";

export type SerializedCompany = {
  name: string;
  dataKey: string;
  logoSrc?: string;
  url: string;
  description: string;
  stage: string;
  formattedStage: string;
  stageDataKey: string;
  partnered: string;
  layerId: StackLayer["id"];
  attributionNote?: string;
  ticker?: {
    label: string;
    url: string;
  };
  personal?: boolean;
};

export type SerializedGroup = {
  key: string;
  title: string;
  companies: SerializedCompany[];
};

const darkLogoSurfaceSet = new Set([
  "Natural",
  "Orbital",
  "Rail",
  "The Boring Company",
]);

function StageLabel({
  stage,
  formattedStage,
  stageDataKey,
}: {
  stage: string;
  formattedStage: string;
  stageDataKey: string;
}) {
  const isLiquidityEvent = /exit|ipo|merged/i.test(stage);

  return (
    <span
      data-stage-part={stageDataKey}
      className={isLiquidityEvent ? "text-accent-quiet" : "text-ink-muted"}
    >
      {formattedStage}
    </span>
  );
}

function CompanyLogo({ company }: { company: SerializedCompany }) {
  const needsDarkSurface = darkLogoSurfaceSet.has(company.name);

  return (
    <span
      className={`portfolio-logo relative flex size-[1.35rem] shrink-0 items-center justify-center overflow-hidden transition-transform duration-200 ease-out md:size-7 ${
        needsDarkSurface ? "rounded-[3px] bg-ink p-1" : ""
      }`}
    >
      <Image
        src={company.logoSrc ?? `/portfolio-logos/${company.dataKey}.png`}
        alt=""
        width={28}
        height={28}
        unoptimized
        data-portfolio-logo={company.dataKey}
        className="size-full object-contain"
      />
    </span>
  );
}

function CompanyRow({ company }: { company: SerializedCompany }) {
  const description = (
    <>
      {company.description}
      {company.ticker ? (
        <>
          {" "}
          <a
            href={company.ticker.url}
            target="_blank"
            rel="noopener noreferrer"
            className="paper-link"
          >
            {company.ticker.label}
          </a>
        </>
      ) : null}
    </>
  );

  return (
    <div
      data-company={company.dataKey}
      className="portfolio-row border-b border-line py-4"
    >
      <div>
        <div className="min-w-0">
          <a
            href={company.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center gap-2.5 font-body text-lg font-medium leading-[1.3] tracking-[-0.02em] text-ink transition-colors hover:text-accent sm:text-xl"
          >
            <CompanyLogo company={company} />
            <span>{company.name}</span>
          </a>
          {company.personal ? (
            <span
              aria-label="Personal investment"
              className="ml-0.5 align-top font-mono text-[10px] text-ink-muted"
            >
              *
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-sm leading-[1.55] text-ink-soft">
          {description}
        </p>

        <div
          data-portfolio-meta
          className="mt-2.5 flex max-w-full flex-wrap items-baseline gap-x-1.5 font-mono text-xs leading-[1.5] text-ink-muted"
        >
          <span>
            Invested <span data-partnered>{company.partnered}</span>
          </span>
          <span aria-hidden="true">{"\u00B7"}</span>
          <StageLabel
            stage={company.stage}
            formattedStage={company.formattedStage}
            stageDataKey={company.stageDataKey}
          />
        </div>
        {company.attributionNote ? (
          <p
            data-attribution-note
            className="mt-1 font-mono text-[11px] leading-[1.45] text-ink-muted"
          >
            {company.attributionNote}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function CompanyGroup({
  title,
  companies,
}: {
  title: string;
  companies: SerializedCompany[];
}) {
  return (
    <div data-portfolio-group={title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>
      <p className="paper-label mb-2.5 sm:mb-3">{title}</p>
      <div className="grid border-t border-line md:grid-cols-2 md:gap-x-8">
        {companies.map((company) => (
          <CompanyRow key={company.name} company={company} />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioExplorer({
  featured,
  groups,
  allCompanies,
  layers,
}: {
  featured: SerializedCompany[];
  groups: SerializedGroup[];
  allCompanies: SerializedCompany[];
  layers: readonly StackLayer[];
}) {
  const [activeLayerId, setActiveLayerId] = useState<StackLayer["id"] | null>(null);

  const activeLayer = layers.find((layer) => layer.id === activeLayerId) ?? null;
  const featuredKeys = new Set(featured.map((company) => company.dataKey));

  const filteredCompanies = activeLayerId
    ? [
        ...featured.filter((company) => company.layerId === activeLayerId),
        ...allCompanies
          .filter(
            (company) =>
              company.layerId === activeLayerId && !featuredKeys.has(company.dataKey),
          )
          .sort(
            (left, right) =>
              Number(left.partnered) - Number(right.partnered) ||
              left.name.localeCompare(right.name),
          ),
      ]
    : [];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div
        data-portfolio-filters
        className="portfolio-filter-bar"
        role="group"
        aria-label="Filter portfolio by thesis pillar"
      >
        <button
          type="button"
          className="portfolio-filter-tab"
          aria-pressed={activeLayerId === null}
          onClick={() => setActiveLayerId(null)}
        >
          <span>All</span>
          <span aria-hidden="true" className="opacity-65">
            {allCompanies.length}
          </span>
        </button>
        {layers.map((layer) => (
          <button
            key={layer.id}
            type="button"
            className="portfolio-filter-tab"
            aria-pressed={activeLayerId === layer.id}
            onClick={() =>
              setActiveLayerId((current) => (current === layer.id ? null : layer.id))
            }
          >
            <span>{layer.label}</span>
            <span aria-hidden="true" className="opacity-65">
              {String(layer.companyNames.length).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      <div
        data-portfolio-index
        data-mobile-layout="compact"
        className="space-y-6 sm:space-y-8"
      >
        {activeLayer ? (
          <div className="space-y-5">
            <div
              data-pillar-summary
              className="flex flex-wrap items-baseline justify-between gap-2 border-y border-line py-3 font-mono text-xs text-ink-soft"
            >
              <span>{activeLayer.summary}</span>
              <button
                type="button"
                onClick={() => setActiveLayerId(null)}
                className="paper-link cursor-pointer text-ink"
              >
                Show all
              </button>
            </div>
            <div className="grid border-t border-line md:grid-cols-2 md:gap-x-8">
              {filteredCompanies.map((company) => (
                <CompanyRow key={company.name} company={company} />
              ))}
            </div>
          </div>
        ) : (
          <>
            <div
              data-featured-investments
              className="grid border-t border-line md:grid-cols-2 md:gap-x-8"
            >
              {featured.map((company) => (
                <CompanyRow key={company.name} company={company} />
              ))}
            </div>

            <details
              data-portfolio-disclosure
              className="editorial-disclosure border-b border-line"
            >
              <summary>
                <span>More selected investments</span>
                <span aria-hidden="true" className="editorial-disclosure-icon">
                  +
                </span>
              </summary>
              <div
                data-remaining-investments
                className="space-y-7 border-t border-line py-6 sm:space-y-9 sm:py-8"
              >
                {groups.map((group) => (
                  <CompanyGroup
                    key={group.key}
                    title={group.title}
                    companies={group.companies}
                  />
                ))}
              </div>
            </details>
          </>
        )}

        <p className="font-mono text-xs leading-[1.5] text-ink-muted">
          * Personal investment by Geoff Woo.
        </p>
      </div>
    </div>
  );
}
