import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  if (/\btext\/markdown\b/i.test(accept)) {
    return NextResponse.rewrite(new URL("/llms.txt", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
