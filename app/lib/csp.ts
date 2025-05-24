// lib/csp.ts
// eslint-disable-next-line @typescript-eslint/no-unused-vars
/* export const getCSPHeader = (nonce: string): string => {

    return[
      "default-src 'self';",
      `script-src 'self' 'unsafe-inline' https://sdk.minepi.com;`, //'nonce-${nonce}'
      `style-src 'self' 'unsafe-inline' ;`,
      "img-src 'self' data: blob: https://github.com https://avatars.githubusercontent.com;",
      "font-src 'self';",
      "connect-src 'self' https://sdk.minepi.com http://localhost:3000 https://infragrid.v.network/wallet/getnodeinfo https://nextjs.org https://cdn.pixabay.com https://socialchain.app;",
      "object-src 'none';",
      "frame-ancestors https://sandbox.minepi.com;",
      "base-uri 'self';",
      "form-action 'self';",
    ].join(' ')
    
  }; */
  
  export const getCSPHeader = (nonce: string): string => {
  return [
    "default-src 'self';",
    `script-src 'self' 'nonce-${nonce}' https://sdk.minepi.com;`,  // Use nonce instead of unsafe-inline
    `style-src 'self' 'unsafe-inline';`,  // Tailwind needs inline styles for now
    "img-src 'self' data: blob: https://github.com https://avatars.githubusercontent.com;",
    "font-src 'self';",
    "connect-src 'self' https://sdk.minepi.com http://localhost:3000 https://infragrid.v.network/wallet/getnodeinfo https://nextjs.org https://cdn.pixabay.com https://socialchain.app;",
    "object-src 'none';",
    "frame-ancestors https://sandbox.minepi.com;",
    "base-uri 'self';",
    "form-action 'self';",
  ].join(' ');
};
