"use client";
//import AppBarCharts from "./components/AppAreaCharts";
//import AppPieChart from "./components/AppPieChart";
//import TodoList from "./components/TodoList";
//import AppAreaCharts from "./components/AppAreaCharts";
//import CardList from "./components/CardList";
import { useAppSelector } from "./store/hooks";
import ApiLandingPage from "./landing/page";
import { useRouter } from "next/navigation";
import { Button } from "./components/ui/button";

 
export default function Home() {

  const { user } = useAppSelector((state) => state.piAuth);
     const router = useRouter();

   console.log("User in Home:", user?.userId);
    /*  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);
 */
  return (
    <div >
     <ApiLandingPage/>
     {user && (
        <div className="mt-6 flex justify-center">
          <Button
           
            onClick={() => router.push("/dashboard")}
          >
            Go to Dashboard
          </Button>
        </div>
      )}
    </div>
  );
}
