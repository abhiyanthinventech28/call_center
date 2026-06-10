"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  FileText, 
  Code2, 
  Languages, 
  Cpu,
  Headphones,
  ArrowRight
} from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Medical Transcription",
    description: "Convert physician recordings into accurate medical documentation. From patient histories to discharge summaries.",
    href: "/services#medical-transcription",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Code2,
    title: "Medical Coding",
    description: "Reliable coding services supporting billing, insurance, and compliance with ICD & CPT standards.",
    href: "/services#medical-coding",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Languages,
    title: "Language Translation",
    description: "Professional translation and interpretation services across multiple languages for healthcare and business.",
    href: "/services#language-translation",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Headphones,
    title: "Call Center Services",
    description: "Professional inbound and outbound customer support for healthcare, insurance, and enterprise clients.",
    href: "/services#call-center-services",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Cpu,
    title: "Technology Consulting",
    description: "Software development, AI solutions, cybersecurity, infrastructure, and digital transformation.",
    href: "/services#technology-consulting",
    color: "bg-violet-500/10 text-violet-600",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export function ServicesSection() {
  return (
    <section id="services-overview" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            What We Do
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive solutions spanning healthcare documentation, language services, and technology consulting.
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
            >
              <Link href={service.href}>
                <div className="group relative bg-card rounded-2xl border border-border p-6 h-full hover:shadow-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                  <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-5`}>
                    <service.icon className="h-7 w-7" />
                  </div>
                  
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
