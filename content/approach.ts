export type Capability = {
  name: string;
  description: string;
};

export const phoneKicker = "An agent can find the number. People pick up for people they trust.";

export const phoneQuestion = "Who’s the one person you need on the phone right now?";

export const phoneIntroduction =
  "It’s one of the first questions we ask when we invest. Maybe it’s the buyer who can take your pilot from one factory to a hundred. The engineer you’d build a team around. Or the government stakeholder shaping the rules for your industry. We’ll call and tell them why we backed you.";

export const attentionDefinition =
  "We know how to reach millions. Sometimes you need to reach one person.";

export const approachCapabilities: readonly Capability[] = [
  {
    name: "Technical underwriting",
    description:
      "We study the architecture, test the unit economics, and talk to customers ourselves. We don’t wait for someone else to write the first check.",
  },
  {
    name: "Cultural reach",
    description:
      "We took cameras inside Anduril and General Matter so future hires, customers, and policymakers could see what those teams are building.",
  },
  {
    name: "The phone call",
    description:
      "When your first big customer asks if you’ll be around in five years, put us on the phone. We’ll tell them why we’re betting on you for ten.",
  },
];

export const pensiveReference = {
  quote: "Geoff introduced us to Karim from Ramp who became our investor.",
  name: "Yoon Yang",
  role: "CEO & Co-founder,",
  companyName: "Pensive",
  companyUrl: "https://www.pensive.com/",
  profileUrl: "https://www.linkedin.com/in/yoonseok-yang/",
};
