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
import { APIKey, AuthResult } from "../types/piAuth";
import { axiosClient, axiosPiClient, config } from "../lib/axiosClient";
/* import { IUser } from "../models/User";
 */
interface LoginFormProps {
  onLogin: () => void;
}

export function LoginForm() {

  const { sdkLoaded } = usePiNetwork();
  const { user, loading, error } = useAppSelector((state) => state.piAuth);
  const [ready, setReady] = useState(false);
  const dispatch = useAppDispatch();
const handleLogin = async() => {
    console.log("handleLogin");
    dispatch(authenticateWithPi());
  };

 
  
  useEffect(() => {
    
    console.log("Login button enabled:", !loading && ready) 

    console.log("SDK Loaded: ", sdkLoaded);
    if (sdkLoaded) setReady(true);
   
  }, [loading, ready, sdkLoaded, user]);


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
 
                <Button type="button" variant="outline" className="w-full" onClick={()=> handleLogin()  } disabled={ /* loading || */ !sdkLoaded}>
                <Pi strokeWidth={3} />
                 {loading ? (
                    <span className="flex items-center justify-center">
                      <span className="animate-spin h-4 w-4 border-b-2 border-primary rounded-full mr-2" />
                      Authenticating...
                    </span>
                  ) : (
                    sdkLoaded ? 'Login with Pi Network' : 'Loading Pi SDK...'
                  )}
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

