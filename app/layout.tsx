
export const dynamic = 'force-dynamic'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { cookies } from "next/headers";
import { ThemeProvider,  } from "./components/ui/providers/ThemeProvider";
import { ReduxProvider } from "./components/ui/providers/ReduxProvider";
import { Toaster } from "./components/ui/sonner";
import { SidebarProvider } from "./components/ui/sidebar";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CoinTicker API",
  description:"Real-time Pi-to-fiat conversion API that keeps transactions fair, stable, and reliable for merchants, developers, and users." /* "CoinTicker is a dynamic pricing and monitoring tool that provides current updates on the Pi price in relation to the product value in fiat, as provided by the merchant." */,
    icons: {
    icon: '/favicon.ico', // or '/my-logo.png'
    
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const cookieStore = await cookies()
  const nonce =  (await cookies()).get('csp-nonce')?.value;
  //const isLoggedIn = !!cookieStore.get("auth_token"); // Or whatever you use
  console.log(cookieStore.get("auth_token"))
  console.log(cookieStore.get("sidebar_state"))
    const defaultOpen = cookieStore.get("sidebar_state")?.value === "false"

   //if(!nonce) return <div>nonce not found</div> 
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
       <head>
        {/* Example inline script with nonce */}
       <script nonce={nonce} src="/scripts/init-analytics.js" async></script>
      </head>
      <body className="antialiased">
        
        <ReduxProvider>
          <SidebarProvider defaultOpen={defaultOpen}>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />

        </ThemeProvider>
        </SidebarProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
