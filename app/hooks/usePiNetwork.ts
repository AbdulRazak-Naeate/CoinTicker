import { useEffect, useState } from 'react';

declare global {
    // Extend the Window interface to include the Pi object
  interface Window {
    Pi?: {
      init: ({ version }: { version: string },{ sandbox }: { sandbox: boolean }) => void;
      authenticate: (scopes: string[], onIncompletePaymentFound: (payment: unknown) => void) => Promise<unknown>;
    };
  }
}

export function usePiNetwork() {
  const [sdkLoaded, setSdkLoaded] = useState(false);

  useEffect(() => {

    const loadPiSDK = () => {
      const script = document.createElement('script');
      script.src = 'https://sdk.minepi.com/pi-sdk.js';
      script.async = true;
      script.onload = () => {
        if (window.Pi) {
          
          window.Pi.init({ version: "2.0",sandbox: process.env.SANDBOX  || true });
          setSdkLoaded(true);
        }
      };
      document.body.appendChild(script);
    };

    loadPiSDK();

    return () => {
      // Cleanup if needed
      const script = document.querySelector('script[src="https://sdk.minepi.com/pi-sdk.js"]');
      if (script) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return { sdkLoaded };
}