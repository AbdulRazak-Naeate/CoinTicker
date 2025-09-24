"use client";
import Link from "next/link";
import { Terminal, ShieldCheck, Zap, BarChart3 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { motion } from "framer-motion";
import SubscriptionPlans from "../components/SubscriptionPlans";
import { useRouter } from "next/navigation";
import { useAppSelector } from "../store/hooks";
import { useEffect, useState } from "react";

 // Import showAuthLayout action creator if needed
     
export default function ApiLandingPage() {

     const { user } = useAppSelector((state) => state.piAuth);
     const router = useRouter();
     
      const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null; // Prevents hydration mismatch

  return (
    <section className="min-h-screen  bg-background py-20 px-6 md:px-16">
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Real-time Currency Conversion & Dynamic Pricing API</h1>
        <p className="text-muted-foreground text-lg mb-6">
          Easily convert product prices into its crypto equivalent using our powerful REST API.
          
        </p>
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          
            <Button size="lg"   onClick={() => {router.push("/auth")}}>Get Started</Button>
          
          <Link href="#pricing">
            <Button variant="outline" size="lg">View Pricing</Button>
          </Link>
          {user && (
            
          <Button size="lg"
            onClick={() =>{ router.push("/dashboard")}}
          >
            Go to Dashboard
          </Button>
      )}
        </div>
      </motion.div>

      {/* Features */}
      <motion.div 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }} 
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
      >
        {[
          {
            icon: <Zap className="w-4 h-4 mr-2" />, 
            title: "Real-Time Conversion", 
            desc: "Get live crypto and fiat exchange rates with low latency."
          },
          {
            icon: <ShieldCheck className="w-4 h-4 mr-2" />, 
            title: "API Key Authentication", 
            desc: "Every request is authenticated with your unique API key to protect your data."
          },
          {
            icon: <BarChart3 className="w-4 h-4 mr-2" />, 
            title: "Usage Dashboard", 
            desc: "Monitor your daily and monthly usage with our interactive dashboard."
          },
          {
            icon: <Terminal className="w-4 h-4 mr-2" />, 
            title: "Easy Integration", 
            desc: "Well-documented endpoints and sample code in JS, Python, PHP, and more."
          }
        ].map(({ icon, title, desc }, i) => (
          <Card className="shadow-md" key={i}>
            <CardHeader>
              <Badge variant="secondary" className="w-fit">{icon} {title.split(" ")[0]}</Badge>
              <CardTitle className="text-xl mt-2">{title}</CardTitle>
            </CardHeader>
            <CardContent>{desc}</CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Whitepaper */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.3, duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mt-20 text-center" 
        id="whitepaper"
      >
        <h2 className="text-3xl font-semibold mb-4">Why Our API?</h2>
        <p className="text-muted-foreground text-lg mb-6">
          Designed for developers, businesses, and fintech platforms that need accurate and fast
          crypto/fiat conversions. With uptime monitoring, detailed analytics, and flexible pricing plans,
          our solution grows with your business.
        </p>
        <p className="text-muted-foreground text-lg mb-6">
          Our infrastructure is built on scalable, globally distributed servers that ensure low-latency
          access from anywhere in the world. We use bank-grade security practices and offer full audit
          logs and key rotation features.
        </p>
       {/*  <div className="mt-8">
          <Link href="/whitepaper.pdf" target="_blank">
            <Button variant="outline" size="lg">
              <FileText className="w-4 h-4 mr-2" /> View Full Whitepaper
            </Button>
          </Link>
        </div> */}
      </motion.div>

      {/* Pricing */}
    
     <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto mt-24 text-center"
        id="pricing"
      > {/*   <iframe width="1265" height="480" src="https://www.youtube.com/embed/8re9hdEvlss" title="CoinTicker API – Real-Time Pi Pricing, Secure &amp; Reliable" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe> */}
        <SubscriptionPlans />
      </motion.div>
      {/* Trusted By */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mt-32 text-center"
        id="trusted-by"
      >
       {/*  <h2 className="text-2xl font-semibold mb-4">Trusted by teams worldwide</h2>
        <p className="text-muted-foreground mb-8">Join developers and companies already using our API.</p>
        <div className="flex justify-center flex-wrap gap-10 items-center opacity-80">
          {["vercel", "stripe", "paypal", "shopify", "coinbase"].map((logo, i) => (
            <Image
              key={i}
              src={`https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/${logo}.svg`}
              alt={logo}
              width={48}
              height={48}
              color="#ffffff"
              className="grayscale hover:grayscale-0 transition"
            />
          ))}
        </div> */}
      </motion.div>
    </section>
  );
}
