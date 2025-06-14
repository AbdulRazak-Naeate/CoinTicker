/* eslint-disable @typescript-eslint/no-explicit-any */
// global.d.ts
interface PiCreatePaymentData {
  amount: number | undefined;
  memo: string;
  metadata?: { plan: string; user: IUser | null; };
}

interface PiPaymentCallbacks {
  onReadyForServerApproval: (paymentId: string) => void;
  onReadyForServerCompletion: (paymentId: string, txid: string) => void;
  onCancel: (paymentId: string) => void;
  onError: (error: any, payment?: any) => void;
}

declare global {
  interface Window {
  Pi?: {

       init: ({ version }: { version: string },{ sandbox }: { sandbox: boolean }) => void;
        authenticate: (scopes: string[], onIncompletePaymentFound: (payment: unknown) => void) => Promise<unknown>;
      [x: string]: any;
    };

      createPayment(
        data: PiCreatePaymentData,
        callbacks: PiPaymentCallbacks
      ): Promise<any>;
    };
  }

export {};
