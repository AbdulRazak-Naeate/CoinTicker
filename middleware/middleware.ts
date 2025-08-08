import { NextResponse } from "next/server";
import { getCSPHeader } from "../app/lib/csp";

export function middleware() {
  const nonce = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64");
  const response = NextResponse.next();

  if (!nonce) return response;

  const cspHeader = getCSPHeader(nonce);
  response.headers.set("Content-Security-Policy", cspHeader);

  response.cookies.set("csp-nonce", nonce, {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return response;
}

export const config = {
  // Skip middleware for .txt files and static assets
  matcher: [
    "/((?!.*\\.txt$|_next/static|_next/image|favicon\\.ico|.*\\.svg).*)",
  ],
};
