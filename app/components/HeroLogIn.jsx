"use client";

import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { LoginForm } from "./login-form";
import Image from "next/image";
import { useTheme } from "next-themes";

export default function HeroLogin() {
  const theme  = useTheme().theme;
   // Change particle colors based on the theme
  const particleColor = theme === "dark" ? "#ffffff" : "#000000";
  const linkColor = theme === "dark" ? "#ffffff" : "#000000";

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <div className="relative flex items-center justify-center min-h-screen w-full p-2 
    bg-gradient-to-r from-black-500 via-gray-500 to-blue-500 bg-[length:600%_600%] animate-gradientMove overflow-hidden">
      
      {/* Particles Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          particles: {
            color: { value: particleColor },
            links: { enable: true, color: linkColor },
            move: { enable: true, speed: 2 },
            number: { value: 50 },
            opacity: { value: 0.5 },
            size: { value: 2 },
          },
        }}
        className="absolute inset-0"
      />
        
      {/* Login Card */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full p-20">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground" style={{ backgroundColor: "#ffffff" }}>
              <Image style={{ objectFit: "contain", backgroundColor: "#ffffff" }} src="/favicon.ico" alt="Logo" width={20} height={20} />
            </div>
            CoinTicker Inc.
           </a>
        </div>
        <Card className="backdrop-blur-xl mt-20 bg-white/10 border-white/20 text-white">
          <CardHeader>
           {/*  <CardTitle className="text-center text-2xl font-bold">
              Login to My API
            </CardTitle> */}
          </CardHeader>
          <CardContent>
              <LoginForm />
           {/*  <form className="space-y-4">
              <Input
                type="email"
                placeholder="Email"
                className="bg-white/20 text-white placeholder-white"
              />
              <Input
                type="password"
                placeholder="Password"
                className="bg-white/20 text-white placeholder-white"
              />
              <Button type="submit" className="w-full">
                Sign In
              </Button>
            </form> */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
