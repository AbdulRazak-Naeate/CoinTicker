/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Check } from "lucide-react"
import { Button } from "../components/ui/button"
import { usePiNetwork } from "../hooks/usePiNetwork"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/app/components/ui/dialog"
import { cn } from "../lib/utils"
const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For developers exploring our API.",
    features: ["100 requests/day", "Basic support", "Community access"],
    buttonText: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    description: "For growing teams and production use.",
    features: ["100,000 requests/month", "Email support", "Access to analytics"],
    buttonText: "Upgrade to Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale applications and SLAs.",
    features: ["Unlimited requests", "Dedicated support", "Uptime SLA & onboarding"],
    buttonText: "Contact Sales",
    highlighted: false,
  },
]

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null)
  usePiNetwork();

  const handlePlanSelect = (plan: typeof plans[0]) => {
    setSelectedPlan(plan)
    // Or redirect:
    // router.push(`/checkout?plan=${plan.name.toLowerCase()}`)
  }
   
  const handlePiPayment = async (plan: typeof plans[0]) => {

    // Check if Pi Network SDK is available
    if (!window.Pi) {
      alert("Pi Network SDK not found.")
      return
    }
  
    const payment = {
      amount: plan.name === "Pro" ? 10 : 50, // 10 Pi for free plan, 50 Pi price
      memo: `Subscription: ${plan.name}`,
      metadata: { plan: plan.name },
    }
  
    try {
      const user = await window.Pi.authenticate(["username"], (error) => {
        if (error) console.error("Auth error:", error)
      })
  
      if (!user) {
        console.error("User not authenticated")
        return
      }
  
      console.log("User authenticated:", user)
      const paymentData = await window.Pi.createPayment(payment, {
        onReadyForServerApproval: async (/* paymentId: string */) => {
          await fetch("/api/pi/approve", {
            method: "POST",
            body: JSON.stringify({ /* paymentId, plan: plan.name, username: user.username,uid:user.uid */ }),
          })
        },
          /*   onReadyForServerCompletion: async (paymentId, txid) => {
          await fetch("/api/pi/complete", {
            method: "POST",
            body: JSON.stringify({/*  paymentId, txid  }),
          })
        },
    onCancel: (paymentId) => console.log("Cancelled:", paymentId),
        onError: (error, paymentId) => console.error("Payment error:", error), */
      })
  
      console.log("Payment created:", paymentData)
    } catch (err) {
      console.error("Payment failed:", err)
    }
  }
  
  return (
    <div className="min-h-screen py-12 px-4 md:px-8 bg-background text-foreground">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2 text-lg">Simple pricing, for everyone.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "group flex flex-col justify-between rounded-2xl shadow-md border transition-transform hover:scale-[1.02] duration-200 dark:bg-zinc-900",
              plan.highlighted
                ? "border-primary bg-muted/40 dark:border-primary dark:bg-zinc-800"
                : "border-border dark:border-zinc-700"
            )}
          >
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
              <p className="text-3xl mt-2 font-semibold text-foreground">
                {plan.price}
                {plan.name !== "Enterprise" && <span className="text-sm text-muted-foreground"> /mo</span>}
              </p>
              <p className="text-muted-foreground mt-2">{plan.description}</p>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow justify-between">
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-green-600 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlighted ? "default" : "outline"}
                className="w-full transition-all duration-200 group-hover:shadow-md"
                onClick={() => handlePlanSelect(plan)}
              >
                {plan.buttonText}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedPlan?.name} Plan Selected</DialogTitle>
            <DialogDescription>
              You selected the <strong>{selectedPlan?.name}</strong> plan.
              {selectedPlan?.name !== "Enterprise" ? (
                <div className="mt-4">
                  Proceed to checkout or start using the free plan.
                  <Button
                      onClick={() => {/* handlePiPayment(selectedPlan) */}}
                      className="mt-4 w-full"
                    >
                      Pay with Pi
                    </Button>

                </div>
                
              ) : (
                <div className="mt-4">
                  We&apos;ll reach out to you to customize your enterprise solution.
                </div>
              )}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}
