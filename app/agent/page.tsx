import type { Metadata } from "next";
import AgentReader from "@/components/AgentReader";
import { agentProfile } from "@/content/agent-profile";

export const metadata: Metadata = {
  title: "Agent view | Anti Fund",
  description: "Read or copy Anti Fund’s canonical public profile in Markdown.",
  alternates: {
    canonical: "https://antifund.com/agent",
    types: {
      "text/markdown": "https://antifund.com/llms.txt",
      "application/json": "https://antifund.com/portfolio.json",
    },
  },
};

export default function AgentPage() {
  return (
    <main id="main-content" tabIndex={-1} className="agent-reader">
      <h1 className="sr-only">Anti Fund agent view</h1>
      <AgentReader />
      <pre className="agent-markdown">{agentProfile}</pre>
    </main>
  );
}
