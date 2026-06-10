"use client"

import { motion } from "framer-motion"
import { 
  ArrowRight, 
  Shield, 
  Heart, 
  Users, 
  CheckCircle2,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "Healthcare", label: "Industry Expertise", icon: Heart },
  { value: "Secure", label: "Data & Compliance", icon: Shield },
  { value: "Scalable", label: "Service Delivery", icon: Users },
]

const features = [
  "Medical Transcription & Coding",
  "Call Center & Customer Support",
  "Multilingual Translation Services",
  "Custom Software & AI Solutions",
  "Data Security & Confidentiality",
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
    <section id="hero" className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(13,148,136,0.08),transparent_50%)]" />
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
      
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-heading font-bold text-foreground leading-tight text-balance"
            >
              Healthcare, Language &{" "}
              <span className="text-primary">Technology Solutions</span>{" "}
              for Modern Businesses
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty"
            >
              Praraj Consulting Services helps healthcare providers, businesses, and 
              organizations streamline operations through Medical Transcription, Medical 
              Coding, Language Translation, Call Center Services, and Technology Consulting.
            </motion.p>

            {/* Feature List */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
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
                  Request Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base">
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Visual - Abstract healthcare illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Abstract healthcare visual using CSS */}
              <div className="relative aspect-square max-w-md mx-auto">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-[spin_30s_linear_infinite]" />
                
                {/* Middle ring with gradient */}
                <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/15" />
                
                {/* Inner content */}
                <div className="absolute inset-16 rounded-full bg-card shadow-xl border border-border flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <Heart className="h-8 w-8 text-primary" />
                    </div>
                    <p className="font-heading font-bold text-foreground text-lg">Praraj</p>
                    <p className="text-xs text-muted-foreground mt-1">Trusted Healthcare Partner</p>
                  </div>
                </div>

                {/* Floating cards */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-4 right-4 bg-card rounded-xl p-3 shadow-lg border border-border"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">HIPAA Ready</p>
                      <p className="text-[10px] text-muted-foreground">Secure & Compliant</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [8, -8, 8] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-4 left-4 bg-card rounded-xl p-3 shadow-lg border border-border"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Users className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">B2B & B2C</p>
                      <p className="text-[10px] text-muted-foreground">Flexible Solutions</p>
                    </div>
                  </div>
                </motion.div>
              </div>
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label} 
                  className={`flex items-center gap-4 ${
                    index < stats.length - 1 ? "sm:border-r border-border sm:pr-8" : ""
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
