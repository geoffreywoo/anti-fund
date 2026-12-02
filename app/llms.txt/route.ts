import { agentProfile } from "@/content/agent-profile";

export const dynamic = "force-static";

export function GET() {
  return new Response(agentProfile, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": "inline",
    },
  });
}
