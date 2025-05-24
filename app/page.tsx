"use client";
//import AppBarCharts from "./components/AppAreaCharts";
import AppPieChart from "./components/AppPieChart";
import TodoList from "./components/TodoList";
import AppAreaCharts from "./components/AppAreaCharts";
import CardList from "./components/CardList";
import UsageCard from "./components/UsageCard";
import { useAppSelector } from "./store/hooks";
import HeroSection from "./components/HeroSection";

 
export default function Home() {

  const { user, loading} = useAppSelector((state) => state.piAuth);

   console.log("User in Home:", user?.userId);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2  2xl:grid-cols-4 gap-4">
     
     <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
     {/*  <Button onClick={handlePiAuth} disabled={!loaded}>Login</Button> */}
       { !loading && user && <HeroSection username={user.username} plan={user.subscriptionPlan}/>}
     {  !loading && user && <UsageCard userId={user.userId} />}
     </div>
     <div className="bg-primary-foreground p-4 rounded-lg"> <CardList title="Latest Transactions" /></div>
     <div className="bg-primary-foreground p-4 rounded-lg"><AppPieChart/></div>
     <div className="bg-primary-foreground p-4 rounded-lg"><TodoList/></div>
     <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
      <AppAreaCharts/>
     </div>
     <div className="bg-primary-foreground p-4 rounded-lg"><CardList title="Popular Content" /></div>
    
    
    </div>
  );
}
