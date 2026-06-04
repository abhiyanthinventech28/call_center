"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, TrendingUp, Clock, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const caseStudies = [
  {
    id: "techflow-transformation",
    title: "TechFlow Digital Transformation",
    description: "How we helped TechFlow reduce support costs by 45% while improving customer satisfaction scores.",
    industry: "Technology",
    stats: [
      { value: "45%", label: "Cost Reduction" },
      { value: "35%", label: "CSAT Increase" },
      { value: "2hrs", label: "Avg Resolution" },
    ],
    image: "bg-gradient-to-br from-primary/20 to-accent/20"
  },
  {
    id: "globalretail-expansion",
    title: "GlobalRetail Multi-Region Rollout",
    description: "Scaling support operations across 12 countries with consistent quality and local expertise.",
    industry: "Retail",
    stats: [
      { value: "12", label: "Countries" },
      { value: "8", label: "Languages" },
      { value: "99.9%", label: "Uptime" },
    ],
    image: "bg-gradient-to-br from-accent/20 to-primary/20"
  },
  {
    id: "healthfirst-compliance",
    title: "HealthFirst HIPAA Compliance",
    description: "Building a compliant, secure support infrastructure for healthcare operations.",
    industry: "Healthcare",
    stats: [
      { value: "100%", label: "Compliance" },
      { value: "0", label: "Incidents" },
      { value: "24/7", label: "Coverage" },
    ],
    image: "bg-gradient-to-br from-primary/20 to-accent/20"
  },
]

export function CaseStudiesSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Case Studies</span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground text-balance">
              Real Results for Real Businesses
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore how we&apos;ve helped enterprises transform their operations
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/case-studies" className="flex items-center gap-2">
              View All Case Studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/case-studies#${study.id}`} className="group block h-full">
                <div className="h-full bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30">
                  {/* Image */}
                  <div className={`h-48 ${study.image} relative`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-2xl bg-card/90 backdrop-blur flex items-center justify-center">
                        <TrendingUp className="h-10 w-10 text-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-3">
                      {study.industry}
                    </Badge>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {study.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                      {study.stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                          <p className="text-xl font-bold text-foreground">{stat.value}</p>
                          <p className="text-xs text-muted-foreground">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
