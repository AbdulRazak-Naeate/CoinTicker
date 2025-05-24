// components/AuthLayout.tsx
'use client';

import { useEffect, useState } from "react";
import { usePiNetwork } from "../hooks/usePiNetwork";
import LoginPage from "../login/page";
import { useAppSelector } from "../store/hooks";
import AppSidebar from "./AppSidebar";
import Navbar from "./Navbar";
import { SidebarProvider } from "./ui/sidebar";


interface AuthLayoutProps {
    children: React.ReactNode;
    defaultOpen: boolean;
  }export default function AuthLayout({ children, defaultOpen }: AuthLayoutProps) {
   const { sdkLoaded } = usePiNetwork()
  const { user } = useAppSelector((state) => state.piAuth);

  const [hydrated, setHydrated] = useState(false);


  useEffect(() => {
        setHydrated(true); // Client-side hydration complete
      
  }, [sdkLoaded, user]);
  const isLoggedIn = !!user;

  // Wait until hydrated to avoid flickering
  if (!hydrated || !sdkLoaded) {
    return null; // or a loading spinner if you prefer
  }

  return isLoggedIn ? (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <main className="w-full">
        <Navbar />
        <div className="px-4">{children}</div>
      </main>
    </SidebarProvider>
  ) : (
    <SidebarProvider defaultOpen={true}>
      <main className="w-full">
        <LoginPage />
      </main>
    </SidebarProvider>
  );
}
