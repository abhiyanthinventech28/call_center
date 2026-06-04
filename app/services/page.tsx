"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { 
  Headphones, 
  Server, 
  Shield, 
  Clock,
  Cloud,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Phone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import serviceSlideImage from "@/app/images/service-slide-1.png"
import services1Image from "@/app/images/services1.png"
import services2Image from "@/app/images/services2.png"
import services3Image from "@/app/images/services3.png"
import services4Image from "@/app/images/services4.png"
import teamInsightsImage from "@/app/images/team-insights.png"

const services = [
  {
    id: "call-center",
    icon: Headphones,
    title: "Call Center Services",
    subtitle: "Omnichannel Customer Support",
    description: "Transform your customer experience with our comprehensive call center solutions. Our trained professionals handle voice, email, chat, and social media interactions with industry-leading quality metrics.",
    features: [
      { title: "Multi-Channel Support", description: "Seamless integration across voice, email, live chat, and social media platforms" },
      { title: "Multilingual Teams", description: "Support in 20+ languages with native-speaking agents" },
      { title: "Quality Assurance", description: "100% call monitoring with AI-powered sentiment analysis" },
      { title: "Custom Scripts", description: "Tailored call flows and scripts aligned with your brand" },
      { title: "Real-Time Analytics", description: "Live dashboards with performance metrics and insights" },
      { title: "Scalable Staffing", description: "Instantly scale up or down based on demand" },
    ],
    stats: [
      { value: "98%", label: "Customer Satisfaction" },
      { value: "<30s", label: "Avg Wait Time" },
      { value: "85%", label: "First Call Resolution" },
    ],
    color: "primary",
    image: services1Image
  },
  {
    id: "it-support",
    icon: Server,
    title: "IT Support & Help Desk",
    subtitle: "Technical Excellence 24/7",
    description: "Keep your systems running smoothly with our comprehensive IT support services. From L1 troubleshooting to complex L3 engineering, we provide the expertise your business needs.",
    features: [
      { title: "Tiered Support Model", description: "L1, L2, and L3 support with clear escalation paths" },
      { title: "Remote Diagnostics", description: "Secure remote access for quick issue resolution" },
      { title: "Ticket Management", description: "Advanced ticketing system with SLA tracking" },
      { title: "Knowledge Base", description: "Comprehensive documentation and self-service portal" },
      { title: "Proactive Monitoring", description: "24/7 system monitoring with alerting" },
      { title: "On-Site Support", description: "Field technicians available when needed" },
    ],
    stats: [
      { value: "2hrs", label: "Avg Resolution Time" },
      { value: "99.5%", label: "SLA Compliance" },
      { value: "4.9/5", label: "User Rating" },
    ],
    color: "accent",
    image: services2Image
  },
  {
    id: "security",
    icon: Shield,
    title: "Managed Security Services",
    subtitle: "Enterprise-Grade Protection",
    description: "Protect your organization with our Security Operations Center (SOC). We provide 24/7 threat detection, incident response, and compliance management to keep your business secure.",
    features: [
      { title: "24/7 SOC", description: "Round-the-clock security monitoring and response" },
      { title: "Threat Intelligence", description: "Real-time threat feeds and vulnerability management" },
      { title: "Incident Response", description: "Rapid containment and remediation procedures" },
      { title: "Compliance Management", description: "SOC 2, ISO 27001, HIPAA, and PCI-DSS support" },
      { title: "Penetration Testing", description: "Regular security assessments and audits" },
      { title: "Security Training", description: "Employee awareness and phishing simulations" },
    ],
    stats: [
      { value: "<15min", label: "Threat Response" },
      { value: "0", label: "Data Breaches" },
      { value: "100%", label: "Compliance Rate" },
    ],
    color: "primary",
    image: services3Image
  },
  {
    id: "helpdesk",
    icon: Clock,
    title: "24/7 Help Desk",
    subtitle: "Always-On Support",
    description: "Never miss a support request with our always-on help desk services. Our follow-the-sun model ensures your customers and employees get help whenever they need it.",
    features: [
      { title: "Follow-the-Sun Model", description: "Global coverage with regional teams" },
      { title: "Priority Routing", description: "Smart ticket routing based on urgency and expertise" },
      { title: "Escalation Management", description: "Clear escalation paths with guaranteed response times" },
      { title: "Self-Service Portal", description: "User-friendly portal for ticket submission and tracking" },
      { title: "SLA Management", description: "Customizable SLAs with real-time tracking" },
      { title: "Reporting & Analytics", description: "Comprehensive reporting on help desk performance" },
    ],
    stats: [
      { value: "24/7", label: "Availability" },
      { value: "5min", label: "First Response" },
      { value: "92%", label: "Same-Day Resolution" },
    ],
    color: "accent",
    image: services4Image
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Solutions",
    subtitle: "Multi-Cloud Expertise",
    description: "Migrate, manage, and optimize your cloud infrastructure with our certified cloud architects. We support AWS, Azure, GCP, and hybrid environments.",
    features: [
      { title: "Cloud Migration", description: "Seamless migration with minimal downtime" },
      { title: "Architecture Design", description: "Scalable, secure cloud architecture" },
      { title: "Cost Optimization", description: "FinOps practices to reduce cloud spend" },
      { title: "DevOps Support", description: "CI/CD pipelines and infrastructure as code" },
      { title: "Cloud Security", description: "Security configuration and compliance" },
      { title: "Managed Services", description: "Ongoing management and optimization" },
    ],
    stats: [
      { value: "40%", label: "Cost Savings" },
      { value: "99.99%", label: "Uptime" },
      { value: "500+", label: "Migrations" },
    ],
    color: "primary",
    image: serviceSlideImage
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Business Analytics",
    subtitle: "Data-Driven Insights",
    description: "Transform your data into actionable insights with our business analytics solutions. From custom dashboards to AI-powered predictions, we help you make smarter decisions.",
    features: [
      { title: "Custom Dashboards", description: "Real-time dashboards tailored to your KPIs" },
      { title: "Data Integration", description: "Connect all your data sources seamlessly" },
      { title: "Predictive Analytics", description: "AI/ML models for forecasting and optimization" },
      { title: "BI Tool Support", description: "Expertise in Tableau, Power BI, Looker" },
      { title: "Data Visualization", description: "Clear, actionable visual reports" },
      { title: "Automated Reporting", description: "Scheduled reports delivered to stakeholders" },
    ],
    stats: [
      { value: "35%", label: "Faster Decisions" },
      { value: "50+", label: "Data Connectors" },
      { value: "100%", label: "Custom Solutions" },
    ],
    color: "accent",
    image: teamInsightsImage
  },
]

export default function ServicesPage() {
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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Enterprise Solutions That Drive Results
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              From customer support to IT infrastructure, we provide comprehensive solutions 
              that help businesses scale efficiently and deliver exceptional experiences.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Get a Custom Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="tel:1-800-NEXUS" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Talk to an Expert
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="call-center" className="space-y-8">
            <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent p-0">
              {services.map((service) => (
                <TabsTrigger
                  key={service.id}
                  value={service.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
                >
                  <service.icon className="h-4 w-4 mr-2" />
                  {service.title.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {services.map((service) => (
              <TabsContent key={service.id} value={service.id} id={service.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid lg:grid-cols-2 gap-12 items-start"
                >
                  {/* Content */}
                  <div>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                      service.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                    }`}>
                      <service.icon className={`h-8 w-8 ${
                        service.color === "primary" ? "text-primary" : "text-accent"
                      }`} />
                    </div>
                    <p className={`text-sm font-medium uppercase tracking-wider mb-2 ${
                      service.color === "primary" ? "text-primary" : "text-accent"
                    }`}>
                      {service.subtitle}
                    </p>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {service.stats.map((stat) => (
                        <div key={stat.label} className="text-center p-4 rounded-xl bg-muted/50">
                          <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                          <p className="text-xs text-muted-foreground">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    <Button asChild>
                      <Link href="/contact" className="flex items-center gap-2">
                        Get Started with {service.title.split(" ")[0]}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  <div className="space-y-6">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-muted">
                      <Image
                        src={service.image}
                        alt={`${service.title} illustration`}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                      <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
                        Key Features
                      </h3>
                      <div className="space-y-4">
                        {service.features.map((feature) => (
                          <div key={feature.title} className="flex gap-4">
                            <CheckCircle2 className={`h-6 w-6 flex-shrink-0 ${
                              service.color === "primary" ? "text-primary" : "text-accent"
                            }`} />
                            <div>
                              <p className="font-medium text-foreground">{feature.title}</p>
                              <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get a customized solution package tailored to your business needs. 
            Our team will respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link href="/case-studies" className="flex items-center gap-2">
                View Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
