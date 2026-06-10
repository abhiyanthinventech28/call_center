"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  FileText, 
  Code2, 
  Languages, 
  Cpu,
  ArrowRight,
  Mic,
  ClipboardList,
  FileCheck,
  Stethoscope,
  PenLine,
  Hash,
  Receipt,
  TrendingUp,
  ShieldCheck,
  BookOpen,
  Globe,
  MessageSquare,
  Heart,
  Briefcase,
  Cog,
  Bot,
  Cloud,
  Lock,
  Lightbulb,
  Monitor,
  Headphones,
  PhoneIncoming,
  PhoneOutgoing,
  Calendar,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { contactUrl } from "@/lib/contact"

type ServiceFeature = {
  icon: LucideIcon
  name: string
  description: string
}

type Service = {
  id: string
  icon: LucideIcon
  title: string
  description: string
  features: ServiceFeature[]
  color: string
  borderColor: string
  iconBg: string
  iconColor: string
}

type ServiceCategory = {
  title: string
  subtitle: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
  services: Service[]
  bg?: string
}

const healthcareServices: Service[] = [
  {
    id: "medical-transcription",
    icon: FileText,
    title: "Medical Transcription",
    description: "Convert physician voice recordings into accurate, well-formatted medical documents with precision and confidentiality.",
    features: [
      { icon: Mic, name: "Voice-to-Text Conversion", description: "Accurate transcription of audio recordings" },
      { icon: ClipboardList, name: "Patient Histories", description: "Comprehensive patient history documentation" },
      { icon: FileCheck, name: "Discharge Summaries", description: "Detailed discharge documentation" },
      { icon: Stethoscope, name: "Clinical Reports", description: "Lab results and diagnostic reports" },
      { icon: PenLine, name: "Physician Notes", description: "Progress notes and consultation records" },
    ],
    color: "from-primary/10 to-primary/5",
    borderColor: "border-primary/20",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    id: "medical-coding",
    icon: Code2,
    title: "Medical Coding",
    description: "Reliable coding services supporting accurate billing, smooth insurance claims, and full regulatory compliance.",
    features: [
      { icon: Hash, name: "ICD Coding", description: "International Classification of Diseases coding" },
      { icon: Code2, name: "CPT Coding", description: "Current Procedural Terminology coding" },
      { icon: Receipt, name: "Insurance Documentation", description: "Claims-ready documentation" },
      { icon: TrendingUp, name: "Revenue Cycle Support", description: "Optimizing the revenue cycle" },
      { icon: ShieldCheck, name: "Compliance-Focused Workflows", description: "Adhering to regulatory standards" },
    ],
    color: "from-blue-500/10 to-blue-500/5",
    borderColor: "border-blue-500/20",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
  },
  {
    id: "language-translation",
    icon: Languages,
    title: "Language Translation",
    description: "Professional translation and interpretation bridging language gaps in healthcare and business environments.",
    features: [
      { icon: BookOpen, name: "Document Translation", description: "Medical, legal, and business documents" },
      { icon: MessageSquare, name: "Interpretation Services", description: "Real-time interpretation support" },
      { icon: Heart, name: "Healthcare Translation", description: "Specialized medical terminology" },
      { icon: Briefcase, name: "Business Translation", description: "Corporate and commercial documents" },
      { icon: Globe, name: "Multilingual Support", description: "Multiple language pairs available" },
    ],
    color: "from-amber-500/10 to-amber-500/5",
    borderColor: "border-amber-500/20",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
  },
]

const callCenterService: Service = {
  id: "call-center-services",
  icon: Headphones,
  title: "Call Center Services",
  description: "Professional inbound and outbound customer support for healthcare, insurance, and enterprise clients — scalable, quality-driven, and confidential.",
  features: [
    { icon: PhoneIncoming, name: "Inbound Customer Support", description: "Responsive handling of customer inquiries" },
    { icon: PhoneOutgoing, name: "Outbound Calling & Follow-ups", description: "Proactive outreach and reminders" },
    { icon: MessageSquare, name: "Help Desk & Technical Support", description: "First-line product and service support" },
    { icon: Calendar, name: "Appointment Scheduling", description: "Booking coordination and reminders" },
    { icon: Globe, name: "Multilingual Call Handling", description: "Support across multiple languages" },
  ],
  color: "from-emerald-500/10 to-emerald-500/5",
  borderColor: "border-emerald-500/20",
  iconBg: "bg-emerald-500/10",
  iconColor: "text-emerald-600",
}

const techService: Service = {
  id: "technology-consulting",
  icon: Cpu,
  title: "Technology Consulting",
  description: "End-to-end digital solutions from custom software development to cybersecurity for organizations ready to modernize.",
  features: [
    { icon: Monitor, name: "Custom Software Development", description: "Tailored applications for your business" },
    { icon: Bot, name: "AI & Automation", description: "Intelligent workflow solutions" },
    { icon: Cog, name: "Infrastructure Consulting", description: "IT infrastructure design and optimization" },
    { icon: Cloud, name: "Cloud Solutions", description: "Migration and cloud-native development" },
    { icon: Lock, name: "Cybersecurity", description: "Threat assessment and compliance" },
    { icon: Lightbulb, name: "IT Strategy", description: "Technology roadmap and transformation" },
  ],
  color: "from-violet-500/10 to-violet-500/5",
  borderColor: "border-violet-500/20",
  iconBg: "bg-violet-500/10",
  iconColor: "text-violet-600",
}

const categories: ServiceCategory[] = [
  {
    title: "Healthcare Services",
    subtitle: "Core services for healthcare providers and organizations",
    icon: Heart,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    services: healthcareServices,
  },
  {
    title: "Business Support Services",
    subtitle: "Scalable customer engagement for growing organizations",
    icon: Briefcase,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    services: [callCenterService],
    bg: "bg-card",
  },
  {
    title: "Technology Services",
    subtitle: "End-to-end technology solutions for modern businesses",
    icon: Cpu,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
    services: [techService],
  },
]

function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div
      id={service.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="scroll-mt-28"
    >
      <div className={`bg-gradient-to-br ${service.color} rounded-2xl border ${service.borderColor} p-5 md:p-6`}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
          <div className="flex items-start gap-3 min-w-0">
            <div className={`w-11 h-11 rounded-lg ${service.iconBg} flex items-center justify-center flex-shrink-0`}>
              <service.icon className={`h-5 w-5 ${service.iconColor}`} />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-heading font-bold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                {service.description}
              </p>
            </div>
          </div>
          <Button size="sm" asChild className="flex-shrink-0 self-start">
            <Link href={contactUrl(service.title)} className="flex items-center gap-1.5">
              Request Consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {service.features.map((feature) => (
            <div
              key={feature.name}
              className="flex items-center gap-2.5 bg-card/70 rounded-lg px-3 py-2.5 border border-border/40"
            >
              <feature.icon className={`h-4 w-4 flex-shrink-0 ${service.iconColor}`} />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground leading-tight">{feature.name}</p>
                <p className="text-xs text-muted-foreground leading-snug mt-0.5 line-clamp-2">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-10 md:py-14 overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Services</p>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
              Comprehensive Solutions for{" "}
              <span className="text-primary">Healthcare & Business</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              From medical documentation to digital transformation — expertise and technology your organization needs to thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service categories */}
      {categories.map((category) => (
        <section
          key={category.title}
          className={`py-10 md:py-12 ${category.bg ?? ""}`}
        >
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className={`w-9 h-9 rounded-lg ${category.iconBg} flex items-center justify-center flex-shrink-0`}>
                <category.icon className={`h-4 w-4 ${category.iconColor}`} />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground leading-tight">
                  {category.title}
                </h2>
                <p className="text-sm text-muted-foreground">{category.subtitle}</p>
              </div>
            </motion.div>

            <div className="space-y-5">
              {category.services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="py-10 md:py-14 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.08),transparent_50%)]" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground mb-3">
              Need a Custom Solution?
            </h2>
            <p className="text-base text-primary-foreground/80 mb-6">
              Every organization is unique. Let&apos;s discuss how Praraj can tailor our services to your needs.
            </p>
            <Button variant="secondary" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Schedule a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
