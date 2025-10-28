"use client"
import { Home, User2, ChevronUp,CalendarClock, Webhook, User } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, useSidebar } from "./sidebar";
import Image from "next/image";
import { DropdownMenu, DropdownMenuTrigger } from "./dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutFromServer } from "@/store/piAuthSlice";
import { useIsMobile } from "hooks/use-mobile";
    
    
const AppSidebar = () => {
  const router = useRouter();
  const { state, toggleSidebar} = useSidebar();
  const isMobile = useIsMobile();
    const dispatch = useAppDispatch();
  
const handleLogout = () => {
    console.log('Logging out...');
    dispatch(logoutFromServer());
    

  };
  const { user } = useAppSelector((state) => state.piAuth);

    const [items] = useState([
        { name: "Dashboard",url: "/dashboard", icon: Home },
         {name :"Plan Upgrade", url: "/plan", icon: CalendarClock},
         {name :"API", url: "/apikey", icon: Webhook },
       /*  { name: "Settings",url: "/settings", icon: Settings }, */
        /* { name: "Reports", url: "/reports", icon: ListOrdered }, */
        { name: "Account", url: `/account/${user?.username}`, icon: User },
        /*  { name: "Help", url: "/help", icon: HelpCircle },
       { name: "Logout",url: "/logout", icon: LogOut }, */
    ]);
    
    const handleNavigation = (url: string) => {
      // Close the sidebar
      if (isMobile) toggleSidebar();
      router.push(url);
    };
  
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="py-4">    
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <button onClick={() => handleNavigation("/dashboard")} className="cursor-pointer">
                            {  state ==='expanded' ? <Image src="/cointicker-banner-2.png" alt="Logo" width={400} className="h-auto w-auto" height={20}  /> :<Image src="/cointicker-banner-2.png" alt="Logo" width={400} className="h-auto w-auto" height={40}  />}
                         
                        </button>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarSeparator />
           </SidebarHeader>
           <SidebarContent>

              <SidebarGroup>
             {/*    <SidebarGroupLabel>Menu</SidebarGroupLabel> */}
                <SidebarGroupContent>
                    <SidebarMenu>
                        {items.map((item) => (
                            <SidebarMenuItem key={item.name}>
                                <SidebarMenuButton asChild>
                                    <button onClick={() => handleNavigation(item.url)} className="flex items-center gap-2 w-full cursor-pointer">
                                        <item.icon />
                                        <span>{item.name}</span>
                                    </button>
                                </SidebarMenuButton>
                                {item.name === "Inbox" && (
                                    <SidebarMenuBadge>31</SidebarMenuBadge>
                                )}
                            </SidebarMenuItem>
                        ))}
                        
                    </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

            </SidebarContent>

            <SidebarFooter>
               <SidebarMenu>
                <SidebarMenuItem >
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton >
                            <User2 className="w-4 h-4" />
                            <span>{user?.username}</span>
                            <ChevronUp className="ml-auto" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Account</DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive cursor-pointer" onClick={()=>{handleLogout()}}>Sign Out</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                 </SidebarMenuItem>
            </SidebarMenu>
                
            </SidebarFooter>

        </Sidebar>
    );
}

export default AppSidebar