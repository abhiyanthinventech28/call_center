"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Headphones, 
  Server, 
  Shield, 
  Clock,
  Cloud,
  BarChart3,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    id: "call-center",
    icon: Headphones,
    title: "Call Center Services",
    description: "Omnichannel support solutions with voice, email, chat, and social media integration. Scale your team instantly with trained professionals.",
    features: ["Multi-language support", "Quality monitoring", "Real-time analytics", "Custom scripts"],
    color: "primary"
  },
  {
    id: "it-support",
    icon: Server,
    title: "IT Support & Help Desk",
    description: "Comprehensive technical support from L1 to L3. Reduce downtime and keep your systems running smoothly 24/7.",
    features: ["Ticket management", "Remote diagnostics", "On-site support", "SLA guarantees"],
    color: "accent"
  },
  {
    id: "security",
    icon: Shield,
    title: "Managed Security",
    description: "Enterprise-grade security operations center (SOC) with threat detection, incident response, and compliance management.",
    features: ["24/7 monitoring", "Threat intelligence", "Compliance reporting", "Penetration testing"],
    color: "primary"
  },
  {
    id: "helpdesk",
    icon: Clock,
    title: "24/7 Help Desk",
    description: "Round-the-clock support for your customers and employees. Never miss a ticket with our always-on team.",
    features: ["Follow-the-sun model", "Priority routing", "Escalation management", "Self-service portal"],
    color: "accent"
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Migrate, manage, and optimize your cloud infrastructure. Multi-cloud expertise across AWS, Azure, and GCP.",
    features: ["Migration planning", "Cost optimization", "DevOps support", "Cloud security"],
    color: "primary"
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Business Analytics",
    description: "Transform data into insights with custom dashboards, reporting, and AI-powered analytics solutions.",
    features: ["Custom dashboards", "Predictive analytics", "BI integration", "Data visualization"],
    color: "accent"
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground text-balance">
            Comprehensive Solutions for Modern Enterprises
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            From customer support to IT infrastructure, we provide end-to-end solutions 
            that help businesses scale efficiently and deliver exceptional experiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-card rounded-2xl border border-border p-6 md:p-8 hover:shadow-lg transition-all duration-300 hover:border-primary/30">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  service.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                }`}>
                  <service.icon className={`h-7 w-7 ${
                    service.color === "primary" ? "text-primary" : "text-accent"
                  }`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        service.color === "primary" ? "bg-primary" : "bg-accent"
                      }`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <Link 
                  href={`/services#${service.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button size="lg" asChild>
            <Link href="/services" className="flex items-center gap-2">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
