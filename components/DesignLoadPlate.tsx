"use client";

import { useState } from "react";
import { type StackLayer, stackLayers } from "@/content/stack";
import {
  designLoadDisclaimer,
  designLoadMetrics,
  designLoadStatement,
  designLoadSubline,
  siteAsOf,
  siteRevision,
} from "@/content/thesis";

type PlateSummaryStats = {
  fundTotal: number;
  fundAcquired: number;
  ipo: number;
  personalTotal: number;
  personalAcquired: number;
};

const displayOverrides: Record<string, string> = {
  SpaceX: "SpaceX ($SPCX / xAI)",
  Aerodome: "Aerodome†",
  "Poke.com": "Poke.com†",
  Metis: "Metis†",
  Chronosphere: "Chronosphere†*",
  Rail: "Rail†",
  "Eight Sleep": "Eight Sleep*",
  Helion: "Helion (fusion)",
  "General Matter": "General Matter (uranium enrichment)",
  Archive: "Archive (affiliated)",
  Betr: "Betr (affiliated)",
  W: "W (affiliated)",
  "Ketone-IQ": "Ketone-IQ (affiliated)",
};

function formatPlateCompany(name: string) {
  return displayOverrides[name] ?? name;
}

function LayerCard({
  layer,
  isSelected,
  isHuman,
  onToggle,
}: {
  layer: StackLayer;
  isSelected: boolean;
  isHuman?: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <button
      type="button"
      data-stack-layer={layer.id}
      aria-pressed={isSelected}
      onClick={() => onToggle(layer.id)}
      className={`plate-stack-layer min-w-0 ${isHuman ? "plate-stack-human" : ""}`}
    >
      <span className="flex items-baseline justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.07em]">
        <span className={isHuman ? "text-signal" : "text-plate-ink-muted"}>
          {layer.label}
        </span>
        <span className={isHuman ? "text-signal" : "text-plate-ink-muted"}>
          {String(layer.companyNames.length).padStart(2, "0")}
        </span>
      </span>
      <span className="mt-1.5 block font-body text-[14px] leading-[1.45] text-plate-ink">
        {layer.companyNames.map(formatPlateCompany).join(" · ")}
      </span>
    </button>
  );
}

export default function DesignLoadPlate({ stats }: { stats: PlateSummaryStats }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const toggleLayer = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  const activeLayer = stackLayers.find((layer) => layer.id === selectedId) ?? null;
  const atomsLayers = stackLayers.filter((layer) => layer.axis === "atoms");
  const bitsLayers = stackLayers.filter((layer) => layer.axis === "bits");
  const sharedLayers = stackLayers.filter((layer) => layer.axis === "shared");
  const humanLayer = stackLayers.find((layer) => layer.axis === "human");

  return (
    <div
      data-design-load-plate
      data-nav-anchor
      className="plate-band mb-12 sm:mb-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="plate-frame">
          <span className="plate-reg plate-reg-tl" aria-hidden="true" />
          <span className="plate-reg plate-reg-tr" aria-hidden="true" />
          <span className="plate-reg plate-reg-bl" aria-hidden="true" />
          <span className="plate-reg plate-reg-br" aria-hidden="true" />

          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-plate-line pb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-plate-ink-muted">
            <span>Fig. 01 — Design Load / The Denominator · Rev {siteRevision}</span>
            <span>{designLoadDisclaimer}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3">
            {designLoadMetrics.map((metric, index) => (
              <div
                key={metric.id}
                className={`min-w-0 py-5 ${
                  index > 0
                    ? "border-t border-plate-line md:border-l md:border-t-0 md:border-plate-line-strong md:pl-6"
                    : "md:pr-6"
                }`}
              >
                <div
                  className={`plate-numeral ${
                    metric.isConstraint ? "text-signal" : "text-plate-ink"
                  }`}
                >
                  <data value={String(metric.value)}>
                    <span aria-hidden="true">
                      {metric.base}
                      {metric.exponent ? (
                        <sup className="ml-0.5 align-super text-[0.45em]">
                          {metric.exponent}
                        </sup>
                      ) : null}
                    </span>
                    <span className="sr-only">{metric.spoken}</span>
                  </data>
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-plate-ink">
                  {metric.unitLabel}
                </p>
                <p className="mt-1 font-body text-sm leading-snug text-plate-ink-muted">
                  {metric.subline}
                </p>
              </div>
            ))}
          </div>

          <div className="plate-fraction-bar" aria-hidden="true" />

          <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
            <p className="font-body text-sm leading-relaxed text-plate-ink-soft sm:text-[15px]">
              <strong className="font-semibold text-plate-ink">
                {designLoadStatement}
              </strong>{" "}
              {designLoadSubline}
            </p>
            <span className="font-mono text-[11px] text-plate-ink-muted">
              Select any layer to isolate →
            </span>
          </div>

          <div
            data-stack-root
            data-filtering={activeLayer ? "true" : "false"}
            className="plate-stack-grid space-y-3"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-2.5">
                <p className="border-b border-plate-line-strong pb-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-signal">
                  Atoms · 10¹⁰ Robots
                </p>
                {atomsLayers.map((layer) => (
                  <LayerCard
                    key={layer.id}
                    layer={layer}
                    isSelected={selectedId === layer.id}
                    onToggle={toggleLayer}
                  />
                ))}
              </div>

              <div className="flex min-w-0 flex-col gap-2.5">
                <p className="border-b border-plate-line-strong pb-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-plate-bits">
                  Bits · 10¹³ Agents
                </p>
                {bitsLayers.map((layer) => (
                  <LayerCard
                    key={layer.id}
                    layer={layer}
                    isSelected={selectedId === layer.id}
                    onToggle={toggleLayer}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {sharedLayers.map((layer) => (
                <LayerCard
                  key={layer.id}
                  layer={layer}
                  isSelected={selectedId === layer.id}
                  onToggle={toggleLayer}
                />
              ))}
            </div>

            {humanLayer ? (
              <LayerCard
                layer={humanLayer}
                isSelected={selectedId === humanLayer.id}
                isHuman
                onToggle={toggleLayer}
              />
            ) : null}
          </div>

          <div
            data-stack-inspector
            className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-plate-line-strong pt-3 font-mono text-[11px] leading-relaxed text-plate-ink-soft"
          >
            {activeLayer ? (
              <>
                <span>
                  <strong className="text-plate-ink uppercase">
                    {activeLayer.label}:
                  </strong>{" "}
                  {activeLayer.summary} ({activeLayer.highlightNote})
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="cursor-pointer text-signal underline underline-offset-4 hover:text-plate-ink"
                >
                  Show all 57
                </button>
              </>
            ) : (
              <>
                <span>
                  Stack ledger: all {stats.fundTotal + stats.personalTotal} positions mapped above &amp; below the line
                </span>
                <span className="text-plate-ink-muted">
                  † Acquired · * Personal investment (Geoff Woo)
                </span>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-plate-line pt-3 font-mono text-[11px] uppercase tracking-[0.07em] text-plate-ink-muted">
            <span>
              Drawing AF-01 · {stats.fundTotal} fund investments · {stats.fundAcquired} acq. · {stats.ipo} IPO · +{stats.personalTotal} personal
            </span>
            <span>As of {siteAsOf} · No invented AUM or IRR</span>
          </div>
        </div>
      </div>
    </div>
  );
}
