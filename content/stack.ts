export type StackLayer = {
  id: "physical" | "agents" | "infrastructure" | "human";
  label: string;
  summary: string;
  companyNames: readonly string[];
};

export const stackLayers: readonly StackLayer[] = [
  {
    id: "physical",
    label: "Robots & Autonomy",
    summary:
      "Embodiment, actuation, defense, space, brain-computer interfaces, and physical transport.",
    companyNames: [
      "Anduril",
      "Saronic",
      "Aeon",
      "Kela Systems",
      "Aerodome",
      "Physical Intelligence",
      "Efference",
      "Westmag",
      "Merge",
      "Enigma",
      "SpaceX",
      "General Galactic",
      "The Boring Company",
    ],
  },
  {
    id: "agents",
    label: "Agents & Rails",
    summary:
      "Frontier models, applied software agents, and financial infrastructure for machines and builders.",
    companyNames: [
      "OpenAI",
      "Cognition",
      "ElevenLabs",
      "Poke.com",
      "Trajectory",
      "Metis",
      "Chronosphere",
      "Monaco",
      "Manifest OS",
      "Healthier Intelligence",
      "Melius",
      "Catalyst",
      "Pensive",
      "Archive",
      "Natural",
      "Ramp",
      "Erebor",
      "Whop",
      "Lighter",
      "Polymarket",
      "Liquid",
      "Entropy",
      "Cathedral",
      "WithCoverage",
      "Rail",
    ],
  },
  {
    id: "infrastructure",
    label: "Silicon & Power",
    summary:
      "Inference silicon, electronics testing, cloud and orbital compute, nuclear fuel, and commercial fusion.",
    companyNames: [
      "Etched",
      "Modal",
      "Orbital",
      "Tachyon",
      "Helion",
      "General Matter",
    ],
  },
  {
    id: "human",
    label: "Attention & Brands",
    summary:
      "Cultural distribution, creator platforms, and consumer brands built on human trust and attention.",
    companyNames: [
      "Betr",
      "W",
      "Olipop",
      "Kings League",
      "Wander",
      "Oats Overnight",
      "Palm Tree Crew",
      "Happy Dad",
      "Sesh",
      "Ketone-IQ",
      "SipMargs",
      "Khloud",
      "Eight Sleep",
    ],
  },
];

const layerByCompanyName = new Map<string, StackLayer>();
for (const layer of stackLayers) {
  for (const name of layer.companyNames) {
    layerByCompanyName.set(name, layer);
  }
}

export function getLayerForCompany(name: string): StackLayer {
  const layer = layerByCompanyName.get(name);
  if (!layer) {
    throw new Error(`Company missing from stackLayers: ${name}`);
  }
  return layer;
}
