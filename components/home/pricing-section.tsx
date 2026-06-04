"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle2, ArrowRight, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const tiers = [
  {
    name: "Starter",
    description: "Perfect for small businesses getting started with professional support",
    basePrice: 1200,
    maxVolume: 500,
    features: [
      "Up to 500 tickets/month",
      "Email & chat support",
      "8x5 coverage",
      "Standard SLA (24hr response)",
      "Basic reporting",
      "Knowledge base access",
    ],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Professional",
    description: "For growing businesses that need comprehensive support solutions",
    basePrice: 4200,
    maxVolume: 5000,
    features: [
      "Up to 5,000 tickets/month",
      "Omnichannel support (voice, email, chat)",
      "24/7 coverage",
      "Premium SLA (4hr response)",
      "Advanced analytics dashboard",
      "Dedicated account manager",
      "Custom integrations",
      "Quality monitoring",
    ],
    cta: "Talk to Sales",
    popular: true
  },
  {
    name: "Enterprise",
    description: "Full-scale solutions for large organizations with complex needs",
    basePrice: 9800,
    maxVolume: 10000,
    features: [
      "Unlimited tickets",
      "Full omnichannel + social media",
      "24/7/365 coverage",
      "Enterprise SLA (1hr response)",
      "Real-time analytics & BI",
      "Dedicated success team",
      "API access & custom dev",
      "On-site training",
      "Multi-region support",
      "Compliance certifications",
    ],
    cta: "Contact Us",
    popular: false
  },
]

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly")
  const [volume, setVolume] = useState(2500)

  const recommendedTier = useMemo(() => {
    if (volume <= 500) return "Starter"
    if (volume <= 5000) return "Professional"
    return "Enterprise"
  }, [volume])

  const priceMultiplier = billing === "annual" ? 0.8 : 1
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Math.round(price * priceMultiplier))

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground text-balance">
            Flexible Plans for Every Business
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            Transparent pricing with no hidden fees. All plans include our core platform 
            features and can be customized to your specific needs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="mb-3 flex items-center justify-between gap-4">
                <label htmlFor="ticket-volume" className="font-heading text-lg font-semibold text-foreground">
                  Monthly support volume
                </label>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  {volume.toLocaleString()} tickets
                </span>
              </div>
              <input
                id="ticket-volume"
                type="range"
                min="100"
                max="10000"
                step="100"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                className="h-2 w-full cursor-pointer accent-primary"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>100</span>
                <span>5,000</span>
                <span>10,000+</span>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-1">
              <div className="grid grid-cols-2 gap-1">
                {(["monthly", "annual"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBilling(option)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${
                      billing === option
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="mt-2 text-center text-xs font-medium text-accent">
                Annual saves 20%
              </div>
            </div>
          </div>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            (() => {
              const isRecommended = tier.name === recommendedTier
              const volumeOverage = Math.max(volume - Math.min(volume, tier.maxVolume), 0)
              const estimatedPrice = tier.basePrice + Math.ceil(volumeOverage / 1000) * 1200

              return (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl border ${
                isRecommended 
                  ? "border-primary bg-primary/5 shadow-xl" 
                  : "border-border bg-card"
              } p-6 md:p-8`}
            >
              {isRecommended && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  Recommended
                </Badge>
              )}

              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {tier.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-foreground">{formatPrice(estimatedPrice)}</span>
                  <span className="text-muted-foreground text-sm">/mo</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Ballpark for {volume.toLocaleString()} tickets, {billing} billing
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                className="w-full" 
                variant={isRecommended ? "default" : "outline"}
                asChild
              >
                <Link href="/contact" className="flex items-center justify-center gap-2">
                  {tier.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
              )
            })()
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-5 w-5 text-primary" />
            SOC 2 Type II Certified
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-5 w-5 text-primary" />
            ISO 27001 Certified
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-5 w-5 text-primary" />
            HIPAA Compliant
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-5 w-5 text-accent" />
            99.9% Uptime SLA
          </div>
        </motion.div>
      </div>
    </section>
  )
}
