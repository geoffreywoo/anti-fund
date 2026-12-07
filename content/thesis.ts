export type HorizonMetric = {
  id: "robots" | "agents" | "attention";
  value: number;
  display: string;
  spoken: string;
  label: string;
  description: string;
  isConstraint?: boolean;
};

export const horizonMetrics: readonly HorizonMetric[] = [
  {
    id: "robots",
    value: 10_000_000_000,
    display: "10B",
    spoken: "Ten billion",
    label: "Robots",
    description: "Autonomy, actuation, silicon, and energy.",
  },
  {
    id: "agents",
    value: 10_000_000_000_000,
    display: "10T",
    spoken: "Ten trillion",
    label: "Agents",
    description: "Models, applied agents, and machine financial rails.",
  },
  {
    id: "attention",
    value: 24,
    display: "24h",
    spoken: "Twenty-four hours",
    label: "Human attention",
    description: "Fixed supply. Intelligence compounds; trust does not.",
    isConstraint: true,
  },
];

export const horizonStatement = "Two of these numbers compound. One never will.";
