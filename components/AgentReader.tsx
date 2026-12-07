"use client";

import { useEffect, useState } from "react";

export default function AgentReader() {
  const [feedback, setFeedback] = useState("");
  const [canCopy, setCanCopy] = useState(false);

  useEffect(() => {
    setCanCopy(true);
  }, []);

  async function copyMarkdown() {
    const markdown = document.querySelector("main pre")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(markdown);
      setFeedback("Copied.");
    } catch {
      setFeedback("Copy unavailable. Open /llms.txt to select and copy the text.");
    }
  }

  return (
    <div className="agent-toolbar">
      <button type="button" className="agent-copy" disabled={!canCopy} onClick={copyMarkdown}>
        Copy markdown
      </button>
      <a href="/llms.txt">Open /llms.txt</a>
      <a href="/portfolio.json">Open /portfolio.json</a>
      <span role="status">{feedback}</span>
    </div>
  );
}
