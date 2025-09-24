"use client";

import { useEffect } from "react";
import AuthLayout from "../components/AuthLayout";
import HeroSection from "../components/HeroSection";
import UsageCard from "../components/UsageCard";
import { useAppSelector } from "../store/hooks";
import { Skeleton } from "../components/ui/skeleton";


 
export default function DashboardPage() {

  const { user, loading} = useAppSelector((state) => state.piAuth);
    
   console.log("User in Home:", user?.userId);

   useEffect(() => {
    console.log("User in Home:", user?.userId);
    console.log("Loading in Home:", loading);
   }, [user, loading])
   return (
    <AuthLayout >
         <div className="grid grid-cols-1 lg:grid-cols-2  2xl:grid-cols-4 gap-4">
     
     <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
       {loading ? (
         <>
           <Skeleton className="h-8 w-3/4 mb-4" />
           <Skeleton className="h-4 w-full mb-2" />
           <Skeleton className="h-4 w-2/3 mb-4" />
           <Skeleton className="h-32 w-full mb-4" />
         </>
       ) : user ? (
         <>
           <HeroSection username={user.username} plan={user.subscriptionPlan}/>
           <UsageCard userId={user.userId} />
         </>
       ) : (
         <div className="text-center py-8">
           <p className="text-muted-foreground">Please log in to view your dashboard</p>
         </div>
       )}
     </div>
    
    </div>
    </AuthLayout>
  );
}
