
"use client";
import { Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { cn } from "../lib/utils"
import { Button } from "./ui/button"
import { axiosClient, config } from "../lib/axiosClient";
import { useAppSelector } from "../store/hooks";

import {useCallback, useEffect, useState } from "react";
import Ticker from "./Ticker";
import { Tickerc } from "./Tickerc";
 // if you use the classnames util from ShadCN
 
 const plans = [
  {
    name: "Free",
    price: 0,
    description: "For developers exploring our API.",
    features: ["100 requests/day", "Basic support", "Community access"],
    buttonText: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 400,
    description: "For growing teams and production use.",
    features: ["100,000 requests/month", "Email support", "Access to analytics"],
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
   const { user, loading} = useAppSelector((state) => state.piAuth);
   
   const tickerc = new Tickerc(process.env.NEXT_PUBLIC_CHAINTICKER_API_KEY ||'');


    const onIncompletePaymentFound = async (payment: unknown) => {
      console.log("onIncompletePaymentFound", payment);
      const response = await axiosClient.post('/api/pi/incomplete', { payment }, config);
      if (response.status === 200) {
        const completedorder = response.data.completedorder;
      }
    }
   
    
    
    const onReadyForServerApproval = (paymentId: any) => {
      console.log("onReadyForServerApproval", paymentId);
      axiosClient.post('/api/pi/approve', {paymentId}, config);
    };
  
    const onReadyForServerCompletion = (paymentId: any, txid: any) => {
      
       if(!loading && user){
        const userid=user.userId
         console.log("onReadyForServerCompletion", paymentId, txid);
      axiosClient.post('/api/pi/complete', {paymentId, txid,userid}, config).then((response)=>{
         
        console.log(response)
        if (response.data.status===200){

         /* setMyOrders(response.data.orders);
           composeAndSendNotification(response.data.orders)
          sendMerchantOrderNotificationEmail(response.data.orders) */
          //setMyOrderCount(response.data.orders.length);

           
       
        //setOrder(neworder);
         /* sendOrderConfirmationEmail(userid,neworder)  */
         //sendOrderConfirmationSMS(response.data.orders)  
                 
         
        }else if(response.data.status === 400){
         /*  setMessage({body:response.data.message ,severity:'info'})
          setOpenSnackBar(true) */
        }
      })
      }
    }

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
    }
  
  




  const handlePlanSelect = async (plan: typeof plans[number]) => {
    //console.log("Selected Plan:", plan)
   // authenticate()
    const price = await tickerc.getTicker("GHS", typeof plan.price === "number" ? plan.price : 0)
    console.log("Price in Pi:", price);
    const paymentData = { amount: price?.amountToPi, memo: "Upgrade to " + plan.name, metadata: { plan: plan.name, user: user }};
           console.log(paymentData)
           /* axiosPiClient.post('/orders',paymentData,config).then((re)=>{

           }) */
      
      const callbacks = {
        onReadyForServerApproval,
        onReadyForServerCompletion,
        onCancel,
        onError
      };

      
     try{
      if (window.Pi) {
         await window.Pi.createPayment(paymentData, callbacks);
        //console.log(payment);
      } else {
        console.log("Pi SDK not loaded");
      }
     }catch(err){
     /*  setMessage({body:` consent required`,severity:'info'})
       setOpenSnackBar(true)  
      const scopes = ["payments"];
      signIn(scopes)*/
       
      console.log(err) 
     }
  }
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

   useEffect(() => {
     
    if (window.Pi) {
      window.Pi.init({ version: "2.0",sandbox: process.env.SANDBOX  || true });
    }
    
    if (!isAuthenticated) {
      authenticate();
   
    }


    return () => {
       setAuthenticated(true);
      // Cleanup if needed
      const script = document.querySelector('script[src="https://sdk.minepi.com/pi-sdk.js"]');
      if (script) {
        document.body.removeChild(script);
      }
    };
  }, [authenticate, isAuthenticated]);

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
            <p className="text-3xl mt-2 font-semibold text-foreground">
             
              <span>{typeof plan.price === "number" && plan.price > 0 ?  <Ticker currency={'GHS'} amount={plan.price} /> : `${plan.name === "Free" ? "0" : ""}`}</span>
              
              {plan.name !== "Enterprise" && (
                <span className="text-sm text-muted-foreground"> /mo</span>
              )}

            </p>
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
              onClick={() => {handlePlanSelect(plan)}}
            >
              {plan.buttonText}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}