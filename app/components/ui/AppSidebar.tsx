import { Home, HelpCircle, User2, ChevronUp,CalendarClock, Webhook, User } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarSeparator } from "./sidebar";
import Link from "next/link";
import Image from "next/image";
import { DropdownMenu, DropdownMenuTrigger } from "./dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { useAppSelector } from "../../store/hooks";
import { useState } from "react";
/* import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react"; */
    
    
const AppSidebar = () => {

  const { user } = useAppSelector((state) => state.piAuth);

    const [items] = useState([
        { name: "Dashboard",url: "/dashboard", icon: Home },
         {name :"Plan Upgrade", url: "/plan", icon: CalendarClock},
         {name :"API", url: "/apikey", icon: Webhook },
       /*  { name: "Settings",url: "/settings", icon: Settings }, */
        /* { name: "Reports", url: "/reports", icon: ListOrdered }, */
        { name: "Account", url: `/account/${user?.username}`, icon: User },
        { name: "Help", url: "/help", icon: HelpCircle },
       /*  { name: "Logout",url: "/logout", icon: LogOut }, */
    ]);
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="py-4">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <Link href="/dashboard">
                           <Image src="/cointickerapilogo0.png" alt="Logo" width={400} height={10} className="w-80 h-16 rounded-full" />
                         
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem> 
            </SidebarMenu>
            <SidebarSeparator /> 
           </SidebarHeader>
           <SidebarContent>

              <SidebarGroup>
                <SidebarGroupLabel>Application</SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {items.map((item) => (
                            <SidebarMenuItem key={item.name}>
                                <SidebarMenuButton asChild>
                                    <Link href={item.url}>
                                        <item.icon />
                                        <span>{item.name}</span>
                                    </Link>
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
                            <span>Abdul Razak</span>
                            <ChevronUp className="ml-auto" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Account</DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                        <DropdownMenuItem>Sign Out</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>    
                 </SidebarMenuItem> 
            </SidebarMenu> 
                
            </SidebarFooter>

        </Sidebar>
    );
}

export default AppSidebar