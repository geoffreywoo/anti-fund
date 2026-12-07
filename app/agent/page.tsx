import { createHash } from "node:crypto";
import type { Metadata } from "next";
import AgentReader from "@/components/AgentReader";
import { agentProfile } from "@/content/agent-profile";
import { siteAsOf, siteRevision } from "@/content/thesis";

export const metadata: Metadata = {
  title: "Agent view | Anti Fund",
  description: "Read or copy Anti Fund’s canonical public diligence profile in Markdown and JSON.",
  alternates: {
    canonical: "https://antifund.com/agent",
    types: {
      "text/markdown": "https://antifund.com/llms.txt",
      "application/json": "https://antifund.com/portfolio.json",
    },
  },
};

export default function AgentPage() {
  const byteLength = Buffer.byteLength(agentProfile, "utf8");
  const wordCount = agentProfile.trim().split(/\s+/).length;
  const sha256 = createHash("sha256").update(agentProfile, "utf8").digest("hex");

  return (
    <main id="main-content" tabIndex={-1} data-surface="machine" className="agent-reader">
      <h1 className="sr-only">Anti Fund agent view</h1>
      <section aria-label="Machine diligence metadata" className="agent-controls">
        <dl className="agent-meta-list">
          <div>
            <dt>Revision</dt>
            <dd>
              {siteRevision} · As of {siteAsOf}
            </dd>
          </div>
          <div>
            <dt>Format &amp; size</dt>
            <dd>
              Markdown ({byteLength.toLocaleString("en-US")} B · {wordCount.toLocaleString("en-US")} words)
            </dd>
          </div>
          <div>
            <dt>Parity</dt>
            <dd>Generated from site content · byte-identical to /llms.txt</dd>
          </div>
          <div>
            <dt>Endpoints</dt>
            <dd>
              <a href="/llms.txt" className="underline underline-offset-4 hover:text-accent">
                /llms.txt
              </a>{" "}
              ·{" "}
              <a href="/portfolio.json" className="underline underline-offset-4 hover:text-accent">
                /portfolio.json
              </a>{" "}
              ·{" "}
              <a href="/sitemap.xml" className="underline underline-offset-4 hover:text-accent">
                /sitemap.xml
              </a>
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt>SHA-256</dt>
            <dd className="break-all">{sha256}</dd>
          </div>
        </dl>
      </section>
      <AgentReader />
      <pre className="agent-markdown">{agentProfile}</pre>
    </main>
  );
}
