// components/AuthLayout.tsx
'use client';

import { useEffect, useState } from "react";
import { usePiNetwork } from "../hooks/usePiNetwork";
import HeroLogin from "./HeroLogIn";
import { useAppSelector } from "../store/hooks";
import Navbar from "./Navbar";
import AppSidebar from "./ui/AppSidebar";


interface AuthLayoutProps {
    children: React.ReactNode;
  }
  
  export default function AuthLayout({ children}: AuthLayoutProps) {
   const { sdkLoaded } = usePiNetwork()
  const { user } = useAppSelector((state) => state.piAuth);

  const [hydrated, setHydrated] = useState(false);


  useEffect(() => {
        setHydrated(true); // Client-side hydration complete
      
  }, []);
  
  // Wait until hydrated to avoid flickering
  if (!hydrated || !sdkLoaded) {
    return (
      <div className="h-screen w-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900" />
       </div>
    );
  }
  const isLoggedIn = !!user;
  
  if (!isLoggedIn){
    return (
        <main className="w-full">
          <HeroLogin />
        </main>
    );
  }else {
    /* if (window.location.pathname !=='/dashboard'){
       router.push(`${process.env.NEXT_PUBLIC_CHAINTICKER_API_URL}/dashboard`)
    } */
  }


  
  return /* isLoggedIn ? */ (
      <>
      <AppSidebar />
      <main className="w-full">
        <Navbar />
        <div className="px-4">{children}</div>
      </main>
      </>
  ) /* : (
    <SidebarProvider defaultOpen={true}>
      <main className="w-full">
        <LoginPage />
      </main>
    </SidebarProvider>
  ) */;
}
