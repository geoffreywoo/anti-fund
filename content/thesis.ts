export const siteRevision = "2027.1";
export const siteAsOf = "2027-01";

export type DesignLoadMetric = {
  id: "robots" | "agents" | "hours";
  value: number;
  base: string;
  exponent?: string;
  spoken: string;
  unitLabel: string;
  subline: string;
  isConstraint?: boolean;
};

export const designLoadMetrics: readonly DesignLoadMetric[] = [
  {
    id: "robots",
    value: 10_000_000_000,
    base: "10",
    exponent: "10",
    spoken: "Ten billion",
    unitLabel: "Robots · Atoms",
    subline: "≈ 1.2 / person · machines sensing & acting in physical space.",
  },
  {
    id: "agents",
    value: 10_000_000_000_000,
    base: "10",
    exponent: "13",
    spoken: "Ten trillion",
    unitLabel: "Agents · Bits",
    subline: "≈ 1,200 / person · autonomous software with credentials & budgets.",
  },
  {
    id: "hours",
    value: 24,
    base: "24",
    spoken: "Twenty-four",
    unitLabel: "Hours · Human Denominator",
    subline: "8.3B humans · fixed supply. Attention does not scale.",
    isConstraint: true,
  },
];

export const designLoadStatement = "Two of these numbers compound. One never will.";
export const designLoadSubline = "We invest above the line. Our edge is below it.";
export const designLoadDisclaimer = "Underwriting design load, not a forecast.";
