// components/AuthLayout.tsx
'use client';

import { useEffect, useState } from "react";
import { usePiNetwork } from "../hooks/usePiNetwork";
import LoginPage from "../login/page";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import AppSidebar from "./AppSidebar";
import Navbar from "./Navbar";
import { SidebarProvider } from "./ui/sidebar";
import { authenticateWithPi } from "../store/piAuthSlice";


interface AuthLayoutProps {
    children: React.ReactNode;
    defaultOpen: boolean;
  }
  
  export default function AuthLayout({ children, defaultOpen }: AuthLayoutProps) {
   const { sdkLoaded } = usePiNetwork()
  const { user, loading } = useAppSelector((state) => state.piAuth);
  const dispatch = useAppDispatch();

  const [hydrated, setHydrated] = useState(false);


  useEffect(() => {
        setHydrated(true); // Client-side hydration complete
      
  }, []);
   const handleLogin = () => {
    dispatch(authenticateWithPi());
  };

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
      <SidebarProvider defaultOpen={defaultOpen}>
        <main className="w-full">
          <LoginPage onLogin={handleLogin} loading={loading}/>
        </main>
      </SidebarProvider>
    );
  }
  
  
  return /* isLoggedIn ? */ (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <main className="w-full">
        <Navbar />
        <div className="px-4">{children}</div>
      </main>
    </SidebarProvider>
  ) /* : (
    <SidebarProvider defaultOpen={true}>
      <main className="w-full">
        <LoginPage />
      </main>
    </SidebarProvider>
  ) */;
}
