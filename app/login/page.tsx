"use client";
import { LoginForm } from "../components/login-form";
import Image from "next/image";
/* import Image from "next/image";
 */



export default function LoginPage() {
  // Define handleLogin function here if needed
  // const handleLogin = () => { /* handle login logic */ };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Image src="/favicon.ico" alt="Logo" width={20} height={20} />
            </div>
            CoinTicker Inc.
           </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative bg-neutral-950 pl-1 pr-1 lg:block" >
        <video className="w-full h-full" autoPlay loop muted>
          <source src="/demo.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  ) 
}
