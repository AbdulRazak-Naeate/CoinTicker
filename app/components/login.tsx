/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { cn } from "../lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { usePiNetwork } from "../hooks/usePiNetwork";
import { Pi } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { authenticateWithPi } from "../store/piAuthSlice";
import { axiosPiClient, config } from "../lib/axiosClient";

interface LoginFormProps {
  onLogin?: () => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
   
  const { sdkLoaded } = usePiNetwork();
  const dispatch = useAppDispatch();
  const { user, loading, error } = useAppSelector((state) => state.piAuth);
  const [ready, setReady] = useState(false);

 const onIncompletePaymentFound = async (payment: unknown) => {
      console.log("onIncompletePaymentFound", payment);
      const response = await axiosPiClient.post('/api/pi/incomplete', { payment }, config);
   if (response.status === 200) {
     const completedorder = response.data.completedorder;
     console.log("Completed order:", completedorder);
   }
    }
/*   const handleLogin = async () => {
    //dispatch(authenticateWithPi());
    if (typeof window !== "undefined" && window.Pi && typeof window.Pi.authenticate === "function") {
      try {
        const authResult = await window.Pi.authenticate(
          ['payments', 'username', 'wallet_address'],
          onIncompletePaymentFound // Callback for incomplete payments
        );
        console.log('authResult:', authResult);
      } catch (err) {
        console.error('Authentication failed:', err);
      }
    } else {
      console.error('Pi SDK is not loaded.');
    }
  } */
  
  useEffect(() => {
    console.log("SDK Loaded: ", sdkLoaded);
    if (sdkLoaded) setReady(true);
   console.log("Ready state: ", ready);
   console.log("loading state: ", loading, "error: ", error, "user: ", user);
  }, [error, loading, ready, sdkLoaded, user]);
 

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card className="mt-10">
        <CardHeader className="text-center mb-10">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login with your Pi Network account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid gap-6">
              <div className="flex flex-col gap-4">
              
                <Button variant="outline" className="w-full" onClick={() => { if (onLogin) onLogin(); }} disabled={!ready}>
                <Pi strokeWidth={3} />
{sdkLoaded ? 'Login with Pi Network' : 'Loading Pi SDK...'}     
                </Button>
                {error && <p className="text-red-500">{error}</p>}
                {user && <p className="text-green-600">Welcome, {user.username}</p>}
              </div>
             
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  )
}
