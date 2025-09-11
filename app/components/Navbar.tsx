"use client"
import { LogOut, Moon, Settings, Sun, User, } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useTheme } from 'next-themes'
import { SidebarTrigger } from './ui/sidebar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu'
import { Button } from './ui/button'
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logoutFromServer } from '../store/piAuthSlice'

  
const Navbar = () => {
  
  const { user } = useAppSelector((state) => state.piAuth);

  const dispatch = useAppDispatch();

  const handleLogout = () => {
    console.log('Logging out...');
    dispatch(logoutFromServer());
    

  };

 
    const { setTheme } = useTheme()
/*     const {toggleSidebar} = useSidebar()
 */    return (
      <nav className='p-4 flex items-center justify-between sticky top-0 bg-background z-50'>
       {/*  LEFT */}
       <SidebarTrigger/>
   {/* <Button onClick={toggleSidebar}> Custom Button</Button> */}

       {/* RIGHT */}
       <div className='flex items-center gap-4'>
{/*         <Link href='/'>Dashboard</Link>
 */}               {/*  USER MENU */} 
        <DropdownMenu>
    
       <DropdownMenuTrigger asChild> 
            <Avatar>
            <AvatarImage className='cursor-pointer' src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXVzZXItcm91bmQtaWNvbiBsdWNpZGUtdXNlci1yb3VuZCI+PGNpcmNsZSBjeD0iMTIiIGN5PSI4IiByPSI1Ii8+PHBhdGggZD0iTTIwIDIxYTggOCAwIDAgMC0xNiAwIi8+PC9zdmc+" />
            <AvatarFallback>Me</AvatarFallback>
            </Avatar>
        </DropdownMenuTrigger>
  <DropdownMenuContent sideOffset={10}>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem > <Link href={`/account/${user?.username}`}><User className='h-[1.2rem] w-[1.2rem] mr-2'/> Profile</Link>
      </DropdownMenuItem>
    <DropdownMenuItem><Link href={`/settings`}><Settings className='h-[1.2rem] w-[1.2rem] mr-2'/> Settings</Link></DropdownMenuItem>
    <DropdownMenuItem variant='destructive'  onClick={()=>{handleLogout()}}><LogOut className='h-[1.2rem] w-[1.2rem] mr-2' /> Log out</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
{/* THEME MENU */}
<DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="cursor-pointer h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="cursor-pointer absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
       </div>

      </nav>
    )
}

export default Navbar
