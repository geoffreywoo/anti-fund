export type Capability = {
  name: string;
  description: string;
};

export const phoneKicker = "An agent can find the number. It can’t make them pick up.";

export const phoneQuestion = "Who’s the one person you need on the phone right now?";

export const phoneIntroduction =
  "It’s one of the first questions we ask when we invest. Maybe it’s a leader in government or enterprise. Maybe it’s a cultural icon, a strategic partner, or the one person nobody else can reach. Give us a name. We’ll make the call.";

export const attentionDefinition =
  "When ten trillion agents flood every channel with synthetic output, verified human trust becomes the scarcest filter on earth. Attention counts only when it lands something: a hire, a customer, a round.";

export const approachCapabilities: readonly Capability[] = [
  {
    name: "Technical underwriting",
    description:
      "We do the work ourselves: the architecture, the unit economics, the customer references. Then we say what we think, plainly, and commit before the round is obvious.",
  },
  {
    name: "Cultural reach",
    description:
      "Reach that cannot be bought or hired. We put founders in front of enterprise buyers, senior engineers, the press, and policymakers in Washington.",
  },
  {
    name: "The phone call",
    description:
      "One call can close a flagship customer, land an executive, or bring the right co-investor onto the cap table. We make it.",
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
