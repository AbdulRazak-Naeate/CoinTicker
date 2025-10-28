import { Home, HelpCircle, User2, ChevronUp,CalendarClock, Webhook } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarSeparator } from "./ui/sidebar";
import Link from "next/link";
import Image from "next/image";
import { DropdownMenu, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { DropdownMenuContent, DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { useRouter } from "next/navigation";
    const items = [
        { name: "Dashboard",url: `${process.env.NEXT_PUBLIC_CHAINTICKER_API_URL}/dashboard`, icon: Home },
         {name :"Plan Upgrade", url: "/plan", icon: CalendarClock},
         {name :"API", url: "/apikey", icon: Webhook },
       /*  { name: "Settings",url: "/settings", icon: Settings }, */
        /* { name: "Reports", url: "/reports", icon: ListOrdered }, */
        { name: "Help", url: "/help", icon: HelpCircle},
       /*  { name: "Logout",url: "/logout", icon: LogOut }, */
    ];
const AppSidebar = () => {
    const router = useRouter();/* 
    setTimeout(() => {
        router.push('/dashboard');
      }, 1000); */
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="py-4">
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <Link href="/dashboard">
                           <Image src="/apple-touch-icon.png" alt="Logo" width={10} height={10} className="w-10 h-10 rounded-full" />
                           Cointicker API 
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
                            <SidebarMenuItem key={item.name} >
                            <SidebarMenuButton asChild>
                                <Link href={item.url}>
                                <item.icon/>
                                <span>{item.name}</span>
                                </Link>
                            </SidebarMenuButton>
                            {item.name === "Inbox" && (
                                <SidebarMenuBadge>31</SidebarMenuBadge>
                            )
                            
                            }
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

             {/*  <SidebarGroup>
                <SidebarGroupLabel >Projects
                </SidebarGroupLabel> 
                <SidebarGroupAction>
                    <Plus/> <span className="sr-only">Add Project</span>
                    </SidebarGroupAction>
                <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/projects">
                                        <Projector/>
                                        See All Projects
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/projects">
                                        <Plus />
                                        Add Project
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
              {/* COLLAPSIBLE */}
                {/* <Collapsible defaultOpen className="group/collapsible" >
                 
                <SidebarGroup>
                <SidebarGroupLabel asChild> 
                <CollapsibleTrigger> 
                Collapsoble Group
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180"/>
                </CollapsibleTrigger>
                </SidebarGroupLabel> 
                <CollapsibleContent>
               
                <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/projects">
                                        <Projector/>
                                        See All Projects
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/projects">
                                        <Plus />
                                        Add Project
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </CollapsibleContent>
                </SidebarGroup>
            </Collapsible>
          */}
             {/* NESTED */}
             
                {/* <SidebarGroup>
                <SidebarGroupLabel >Nested Items 
                </SidebarGroupLabel> 
                <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>

                                <SidebarMenuButton asChild>
                                    <Link href="/#">
                                        <Plus/>
                                        See All Projects
                                    </Link>
                                </SidebarMenuButton>

                                <SidebarMenuSub>      
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <Link href="/projects">
                                                <Plus />
                                                Add Project
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenuSub>

                                <SidebarMenuSub>      
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <Link href="/projects">
                                                <Plus />
                                                Add Category
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenuSub>

                            </SidebarMenuItem>

                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/projects">
                                        <Plus />
                                        Add Project
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>*/}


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