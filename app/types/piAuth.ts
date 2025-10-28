// types/piAuth.ts

export interface AuthResult {
    user: {
      username: string;
      uid: string;
    };
    accessToken: string;
  }
  
  export interface Payment {
    amount: number;
    memo: string;
    metadata: object;
    to_address: string;
  }
  
  export interface PiUser {
    userId: string;
    uid: string;
    scopes: string[];
    username: string;
    email: string;
    subscriptionPlan: string;
  }
  
  export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';
  export interface APIKey {
    _id: string;
    userId: string;
    key: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  }
 