"use client";

import { useEffect } from "react";
import AuthLayout from "../components/AuthLayout";
import HeroSection from "../components/HeroSection";
import UsageCard from "../components/UsageCard";
import { useAppSelector } from "../store/hooks";



 
export default function DashboardPage() {

  const { user, loading} = useAppSelector((state) => state.piAuth);
    
   console.log("User in Home:", user?.userId);

   useEffect(() => {
    console.log("User in Home:", user?.userId);
    console.log("Loading in Home:", loading);
   })
  return (
    <AuthLayout defaultOpen={true}>
         <div className="grid grid-cols-1 lg:grid-cols-2  2xl:grid-cols-4 gap-4">
     
     <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
       { !loading && user && <HeroSection username={user.username} plan={user.subscriptionPlan}/>}
     {  !loading && user && <UsageCard userId={user.userId} />}
     </div>
    
    </div>
    </AuthLayout>
  );
}
