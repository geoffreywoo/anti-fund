"use client";

import { useEffect, useState } from "react";

export default function AgentReader({ markdown }: { markdown: string }) {
  const [feedback, setFeedback] = useState("");
  const [canCopy, setCanCopy] = useState(false);

  useEffect(() => {
    setCanCopy(true);
  }, []);

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(markdown);
      setFeedback("Copied.");
    } catch {
      setFeedback("Copy unavailable. Open /llms.txt to select and copy the text.");
    }
  }

  return (
    <>
      <div className="agent-toolbar">
        <button type="button" className="agent-copy" disabled={!canCopy} onClick={copyMarkdown}>
          Copy markdown
        </button>
        <a href="/llms.txt">Open /llms.txt</a>
        <span role="status">{feedback}</span>
      </div>
      <pre className="agent-markdown">{markdown}</pre>
    </>
  );
}
