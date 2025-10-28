/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import { Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { cn } from "../lib/utils"
import { Button } from "./ui/button"
import { axiosClient, config } from "../lib/axiosClient";
import { useAppSelector } from "../store/hooks";

import { useEffect, useState } from "react";
import { Tickerts } from "./Tickerts";
import { useRouter } from "next/navigation";
import { toast } from "sonner"

import { CoinTickerComponent, configureCoinTicker/* , createTickerClient */ } from 'cointickerapi';

configureCoinTicker({
  apiKey: process.env.NEXT_PUBLIC_CHAINTICKER_API_KEY ||'',
  baseUrl: '/api/v1' // optional
});
 // if you use the classnames util from ShadCN
 const plans = [
  {
    name: "Free",
    price: 0,
    description: "For developers exploring our API.",
    features: ["500 requests/month", "Basic support", "Community access"],
    buttonText: "Get Started",
    highlighted: false,
  },
 
  
  {
    name: "Pro",
    price: 20, /*  in GHS */
    description: "For growing teams and production use.",
    features: ["20,000 requests/month", "Email support", "Access to analytics"],
    buttonText: "Upgrade to Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale applications and SLAs.",
    features: ["Unlimited requests", "Dedicated support", "Uptime SLA & onboarding"],
    buttonText: "Contact Sales",
    highlighted: false,
  },
]

export default function SubscriptionPlans() {
   const [isAuthenticated, setAuthenticated] = useState(false);
   

   const router = useRouter();
   interface PiAuthState {
     user: any;
     loading: boolean;
   }
   const { user, loading } = useAppSelector((state: { piAuth: PiAuthState }) => state.piAuth);
  //const [accessToken,setAccessToken] = useState<string>("");

   const tickerts = new Tickerts(process.env.NEXT_PUBLIC_CHAINTICKER_API_KEY ||'');
  /* const ticker = createTickerClient();
 */
  useEffect(() => {
    if (loading) return;
    if (user && user.userId) {
      console.log("User authenticated:", user);
      setAuthenticated(true);
    } else {
      console.log("User not authenticated");
      setAuthenticated(false);
    }
  }, [user, loading]);
/* 
    const onCancel = (paymentId: any) => {
      console.log("onCancel", paymentId);
      return axiosClient.post('/api/pi/cancelled_payment', {paymentId});
    }
  
    const onError = (error: any, payment: any) => {
      console.log("onError", error);

      if (payment) {
        console.log(payment);
        // handle the error accordingly
      }
    } */
  
  





/* 
  const authenticate = useCallback(async () => {
    if (window.Pi) {
      const scopes =["payments","username","wallet_address"];    
      try {
        const payment = await window.Pi.authenticate(scopes, onIncompletePaymentFound);
        console.log("Pi SDK authenticated", payment);
        setAuthenticated(true);
      } catch (error) {
        console.error("Error authenticating with Pi SDK", error);
      }
    } else {
      console.log("Pi SDK not loaded");
    }},[]) 
 const checkInCompletePayment=useCallback(async () => {
    if (!user || !user._id) {
      console.error("User not authenticated");
      return;
    }
    try {
      const res = await axiosClient.get(`api/v1/pi/incomplete/${user._id}`, config);
      console.log(res);
    } catch (error) {
      console.error("Error fetching incomplete payments:", error);
    }
  }, [user]);*/
    useEffect(() => {

   /*  if (!isIncompletepaymentChecked) {
      checkInCompletePayment();
    } */
      //const ticker = cointickerapi.getTicker();
    if (typeof window.Pi !== "undefined") {
      window.Pi.init({ version: "2.0" ,sandbox: process.env.NODE_ENV !== 'production' });
      const onIncompletePaymentFound = (payment: any) => {
      if (payment && payment.length > 0) {
        console.log("Incomplete payment found:", payment);
        payment.forEach((p: any) => {
          axiosClient.post('/api/v1/pi/complete', { paymentId: p.paymentId, txid: p.txid, userId: user ? user.userId : '' }, config);
        });
      }
    };
      window.Pi
        .authenticate(["payments","username","wallet_address"], onIncompletePaymentFound)
        .then((auth) => {
          console.log("Authenticated:", auth);
          //const typedAuth = auth as { accessToken: string };
         // setAccessToken(typedAuth.accessToken);
          setAuthenticated(true);
        })
        .catch((err) => console.error("Auth error:", err));
    }
    
  }, );

const createPayment = async (plan: typeof plans[number]) => {
  /*   const paymentData = {
      amount: 1.23,
      memo: "Test purchase",
      metadata: { itemId: 42 },
    }; */

     if (!user || !user.userId) {
       router.push('/login');
      console.error("User not authenticated");
      return;
    }
      const data = await tickerts.getTicker("GHS",  plan.price)

    console.log("Price in Pi:", data?.converted_amount);
   if (!data) {
     console.error("Error converting price to Pi");
     toast("Error converting price to Pi");
     return;
   }
     const paymentData = {
       amount: data?.converted_amount, memo: "Upgrade to " + plan.name, metadata: { plan: plan.name, user: user }
    };
    console.log("Payment data:", paymentData);



    const callbacks = {
      onReadyForServerApproval: (paymentId: string) => {
        console.log("Need server approval for:", paymentId);
       axiosClient.post('/api/v1/pi/approve', {paymentId}, config);
      },
      onReadyForServerCompletion: (paymentId: string, txid: string) => {
        console.log("Completed:", paymentId, txid);
        axiosClient.post('/api/v1/pi/complete', {paymentId, txid,userId: user?.userId}, config);
      },
      onCancel: (paymentId: string) => console.log("Cancelled:", paymentId),
      onError: (error: any, payment?: any) =>{ console.error("Payment error:", error, payment)
             const user = payment ? payment.metadata.user : null;
              console.log("User from payment metadata:", user);
             const paymentId = payment ? payment.identifier : null;
             const txid = payment.transaction ? payment.transaction.txid : null;
             if (txid ) {
               axiosClient.post('/api/v1/pi/complete', { paymentId: paymentId, txid: txid, userId: user ? user.userId : '' }, config);
             }
           
          /*  payment.onIncompletePaymentFound.forEach((p: any) => {
            
            console.log("Handling incomplete payment:", p);
            
          axiosClient.post('/api/v1/pi/complete', { paymentId: p.paymentId, txid: p.txid, userId: user ? user.userId : '' }, config);
        }); */
      },
    };

    try {
      
      if (window.Pi) {
        console.log("Creating payment with data:", paymentData);
        if (paymentData.amount <= 0 || isNaN(paymentData.amount)) {
          toast("Invalid payment amount");
          return;
        }
        const payment = await window.Pi.createPayment(paymentData, callbacks);

        console.log("Payment resolved:", payment);
        if (payment.onIncompletePaymentFound.length > 0) {
          console.warn("Incomplete payment found:", payment.onIncompletePaymentFound);

           payment.onIncompletePaymentFound.forEach((p: any) => {

            console.log("Handling incomplete payment:", p);

          axiosClient.post('/api/v1/pi/complete', { paymentId: p.paymentId, txid: p.txid, userId: user ? user.userId : '' }, config);
        });
        }
      } else {
        console.error("Pi SDK not loaded");
      }
    } catch (err) {
      console.error("createPayment failed:", err);
    }
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto p-6">
     
      {plans.map((plan) => (
        <Card
          key={plan.name}
          className={cn(
            "group flex flex-col justify-between rounded-2xl shadow-md border transition-transform hover:scale-[1.02] duration-200 dark:bg-zinc-900",
            plan.highlighted
              ? "border-primary bg-muted/40 dark:border-primary dark:bg-zinc-800"
              : "border-border dark:border-zinc-700"
          )}
        >
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
            <div className="text-3xl mt-2 font-semibold text-foreground">
             {/* <Ticker currency={'GHS'} amount={plan.price} />  */}
              <span>{typeof plan.price === "number" && plan.price > 0 ?   <CoinTickerComponent
                  currency="GHS"
                  refreshInterval={30000}
                  amount={typeof plan.price === "number" && plan.price > 0 ? plan.price : 0}
                  onSuccess={(data: any) => console.log('Success:', data)}
                  onError={(error: unknown) => console.error('Error:', error)}
                />: `${plan.name === "Free" ? "0" : ""}`}</span>
              
              {plan.name !== "Enterprise" && (
                <span className="text-sm text-muted-foreground"> /mo</span>
              )}</div>

           
            <p className="text-muted-foreground mt-2">{plan.description}</p>
          </CardHeader>
          <CardContent className="flex flex-col flex-grow justify-between">
            <ul className="space-y-2 mb-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-green-600 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              variant={plan.highlighted ? "default" : "outline"}
              className="w-full transition-all duration-200 group-hover:shadow-md"
              onClick={() => {createPayment(plan)}}
              >
               {isAuthenticated ? `${plan.buttonText}` : <>{user ? "Get Started" : "Sign In to Get Started" }</>}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}