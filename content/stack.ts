export type StackAxis = "atoms" | "bits" | "shared" | "human";

export type StackLayer = {
  id: string;
  axis: StackAxis;
  label: string;
  summary: string;
  highlightNote: string;
  companyNames: readonly string[];
};

export const stackLayers: readonly StackLayer[] = [
  {
    id: "autonomy",
    axis: "atoms",
    label: "Autonomy & Defense",
    summary: "Autonomous defense systems, naval drones, and critical industrial capacity.",
    highlightNote: "Anduril · Saronic · Aeon · Kela Systems · Aerodome† (Acquired)",
    companyNames: ["Anduril", "Saronic", "Aeon", "Kela Systems", "Aerodome"],
  },
  {
    id: "embodiment",
    axis: "atoms",
    label: "Embodiment & Actuation",
    summary: "General-purpose physical AI, robotics perception, US motors/actuators, and neural interfaces.",
    highlightNote: "First investor Efference · Seed Physical Intelligence, Westmag, Merge, Enigma",
    companyNames: ["Physical Intelligence", "Efference", "Westmag", "Merge", "Enigma"],
  },
  {
    id: "space",
    axis: "atoms",
    label: "Space & Infrastructure",
    summary: "Orbital launch, spacecraft propulsion, and underground physical transport.",
    highlightNote: "SpaceX ($SPCX / xAI merger) · General Galactic · The Boring Company",
    companyNames: ["SpaceX", "General Galactic", "The Boring Company"],
  },
  {
    id: "agents",
    axis: "bits",
    label: "Agents at Work",
    summary: "Applied software agents across coding, law, healthcare, voice, GTM, and commerce.",
    highlightNote: "Cognition · Poke.com† (Acquired) · ElevenLabs · Monaco · Manifest OS + 4",
    companyNames: [
      "Cognition",
      "Poke.com",
      "ElevenLabs",
      "Monaco",
      "Manifest OS",
      "Healthier Intelligence",
      "Melius",
      "Catalyst",
      "Pensive",
    ],
  },
  {
    id: "models",
    axis: "bits",
    label: "Models & Learning",
    summary: "Frontier labs, production continual learning, and cloud observability.",
    highlightNote: "OpenAI · Trajectory · Metis† (Acq. DoorDash) · Chronosphere†* ($3.35B Acq., G. Woo personal)",
    companyNames: ["OpenAI", "Trajectory", "Metis", "Chronosphere"],
  },
  {
    id: "rails",
    axis: "bits",
    label: "Machine Rails & Truth",
    summary: "Payments, banking, risk, ZK exchanges, and prediction markets for machines and builders.",
    highlightNote: "Natural · Ramp (Seed*/B* personal + Series D fund) · Erebor · Rail† ($200M Acq.) + 7",
    companyNames: [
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
    id: "compute",
    axis: "shared",
    label: "Compute & Silicon",
    summary: "Purpose-built inference ASICs, AI cloud compute, orbital clusters, and testing accelerators.",
    highlightNote: "Etched · Modal · Orbital · Tachyon",
    companyNames: ["Etched", "Modal", "Orbital", "Tachyon"],
  },
  {
    id: "power",
    axis: "shared",
    label: "Power & Fuel",
    summary: "Domestic uranium enrichment and commercial fusion energy—the binding constraint on physical compute.",
    highlightNote: "Helion (commercial fusion) · General Matter (uranium enrichment)",
    companyNames: ["Helion", "General Matter"],
  },
  {
    id: "human",
    axis: "human",
    label: "Below the Line · Human Trust & Attention (Where We Work)",
    summary: "Cultural distribution, creator platforms, and consumer brands proving the attention moat in market.",
    highlightNote: "Archive · Betr · W · Ketone-IQ (partner affiliations noted in ledger) · Eight Sleep* (G. Woo personal)",
    companyNames: [
      "Archive",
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
