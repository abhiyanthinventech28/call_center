"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Target, 
  Award, 
  Heart,
  Globe,
  Lightbulb,
  Shield,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const values = [
  {
    icon: Heart,
    title: "Integrity",
    description: "We build lasting relationships through transparency, honesty, and accountability in everything we do.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We set high standards for quality and continuously improve our processes and deliverables.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace new technologies and methodologies to deliver modern, effective solutions.",
  },
  {
    icon: Shield,
    title: "Confidentiality",
    description: "We protect sensitive data with rigorous security practices and strict confidentiality protocols.",
  },
  {
    icon: Target,
    title: "Customer Success",
    description: "Your goals drive our work — we measure success by the outcomes we help you achieve.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-transparent to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              About Praraj Consulting Services
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              Praraj Consulting Services Private Limited delivers healthcare support services, 
              language solutions, and technology consulting designed to help organizations 
              improve efficiency, accuracy, and growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border p-8"
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Mission</span>
              <h2 className="mt-4 text-2xl md:text-3xl font-heading font-bold text-foreground">
                Empowering Organizations to Focus on What Matters
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To provide reliable, secure, and high-quality business solutions that empower 
                organizations to focus on their core operations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl border border-border p-8"
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Vision</span>
              <h2 className="mt-4 text-2xl md:text-3xl font-heading font-bold text-foreground">
                A Trusted Global Partner
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To become a trusted global partner in healthcare services, language solutions, 
                and digital transformation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Core Values</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
              What Guides Our Work
            </h2>
            <p className="mt-4 text-muted-foreground">
              The principles that shape how we serve our clients and deliver every project.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-card rounded-2xl border border-border p-6 ${
                  index === values.length - 1 ? "lg:col-span-1 md:col-span-2 lg:col-start-2" : ""
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Comprehensive Business Solutions
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From medical documentation and coding to call center operations, language 
              translation, and technology consulting — we support healthcare providers, 
              insurance companies, enterprises, and technology organizations with 
              scalable, quality-driven services.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Medical Transcription",
                "Medical Coding",
                "Language Translation",
                "Call Center Services",
                "Technology Consulting",
              ].map((service) => (
                <span
                  key={service}
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full"
                >
                  <Globe className="h-4 w-4" />
                  {service}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Let us help you streamline operations and focus on what matters most to your organization.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact" className="flex items-center gap-2">
              Request Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
