
// middleware.ts
import { NextResponse, type NextRequest } from "next/server";
import { getCSPHeader } from "../app/lib/csp";

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  //console.log("MIDDLEWARE PATH", req.nextUrl.pathname);

  // --- BYPASS middleware for static assets & validation files ---
  // adjust as needed: this skips .txt, .svg, favicon, _next, static, api
  if (
    path.startsWith("/_next") ||
    path.startsWith("/static") ||
    path.startsWith("/api") ||
    path === "/favicon.ico" ||
    path.endsWith(".txt") ||
    path.endsWith(".svg") ||
    /\.[a-zA-Z0-9]{1,6}$/.test(path) // any file with an extension (png, jpg, txt, svg, etc.)
  ) {
    return NextResponse.next();
  }

  // --- otherwise apply CSP as before ---
  const nonce = Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64");
  const response = NextResponse.next();

  // If for any reason nonce generation fails, just continue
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
