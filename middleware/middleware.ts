// middleware.ts
import { NextResponse } from 'next/server';
import { getCSPHeader } from '../app/lib/csp';

export function middleware() {

    const nonce = Buffer.from(
        crypto.getRandomValues(new Uint8Array(16))
      ).toString('base64');  const response = NextResponse.next();
   
      if(!nonce) return 
      const cspHeader = getCSPHeader(nonce);
  // Set CSP header with nonce
  response.headers.set('Content-Security-Policy', cspHeader);

  // Optionally set the nonce in a cookie for access in the app
  response.cookies.set('csp-nonce', nonce, {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });

  return response;
}

export const config = {
  async rewrites() {
  return [
    { source: '/((?!validation-key\\.txt).*)', destination: '/' }
  ]
},
   matcher: [
    '/((?!validation-key\\.txt).*)', // exclude the validation file
  ],
 /*  matcher: '/:path*',
  matcher: ['/', '/((?!api|_next/static|_next/image|favicon.ico).*)'],
 */};

 