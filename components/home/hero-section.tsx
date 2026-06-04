"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { 
  ArrowRight, 
  Phone, 
  Shield, 
  Clock, 
  Users, 
  TrendingUp,
  CheckCircle2,
  Star
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import heroImage from "@/app/images/Hero.png"

const stats = [
  { value: "500+", label: "Enterprise Clients", icon: Users },
  { value: "99.9%", label: "Uptime SLA", icon: Shield },
  { value: "24/7", label: "Support Available", icon: Clock },
  { value: "45%", label: "Cost Reduction", icon: TrendingUp },
]

const features = [
  "Multi-channel support (voice, email, chat)",
  "Real-time analytics dashboard",
  "Custom integrations with your tools",
  "ISO 27001 certified security",
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,94,255,0.08),transparent_50%)]" />
      
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants}>
              <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm">
                <Star className="h-3.5 w-3.5 mr-1.5 text-amber-500" />
                Rated #1 Call Center Solution 2024
              </Badge>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight text-balance"
            >
              Enterprise Call Center &{" "}
              <span className="text-primary">IT Solutions</span> That Scale
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty"
            >
              Transform your customer experience with our industry-leading call center 
              services and IT support. 24/7 availability, 99.9% uptime, and proven 
              results for 500+ enterprises.
            </motion.p>

            {/* Feature List */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  {feature}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" asChild className="text-base">
                <Link href="/contact" className="flex items-center gap-2">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base">
                <Link href="tel:1-800-NEXUS" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Call 1-800-NEXUS
                </Link>
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              variants={itemVariants}
              className="mt-10 pt-10 border-t border-border"
            >
              <p className="text-sm text-muted-foreground mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center gap-8 opacity-60">
                {["Fortune 500", "TechCorp", "GlobalBank", "HealthPlus", "RetailGiant"].map((company) => (
                  <span key={company} className="text-sm font-medium text-foreground/70">
                    {company}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
                <Image
                  src={heroImage}
                  alt="NexusConnect support analytics dashboard"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card/80 to-transparent" />
              </div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-xl border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">45%</p>
                    <p className="text-sm text-muted-foreground">Cost Reduction</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-xl px-4 py-2 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">24/7 Live</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 lg:mt-24"
        >
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label} 
                  className={`flex items-center gap-4 ${
                    index < stats.length - 1 ? "lg:border-r border-border lg:pr-8" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
