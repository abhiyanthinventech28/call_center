"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Shield,
  ArrowRight,
  Building2,
  Quote
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import aiMeetingNotesImage from "@/app/images/ai-meeting-notes.png"
import smartTagsImage from "@/app/images/smart-tags.png"
import teamInsightsImage from "@/app/images/team-insights.png"
import universalSearchImage from "@/app/images/universal-search.png"

const caseStudies = [
  {
    id: "techflow-transformation",
    title: "TechFlow Digital Transformation",
    client: "TechFlow Inc.",
    industry: "Technology",
    summary: "How we helped TechFlow reduce support costs by 45% while improving customer satisfaction scores from 72% to 94%.",
    challenge: "TechFlow was struggling with scaling customer support for their rapidly growing SaaS platform. Response times averaged 24 hours, customer satisfaction was declining, and support costs were spiraling.",
    solution: "We implemented a comprehensive omnichannel support solution with AI-powered ticket routing, a dedicated team of 50 trained agents, and real-time analytics dashboards for continuous optimization.",
    results: [
      { metric: "45%", description: "Reduction in support costs" },
      { metric: "94%", description: "Customer satisfaction score" },
      { metric: "< 2 hrs", description: "Average resolution time" },
      { metric: "85%", description: "First contact resolution" },
    ],
    testimonial: {
      quote: "NexusConnect transformed our customer service operations. The results exceeded our expectations in every metric.",
      author: "Sarah Mitchell",
      role: "VP of Operations, TechFlow Inc."
    },
    color: "primary",
    image: aiMeetingNotesImage
  },
  {
    id: "globalretail-expansion",
    title: "GlobalRetail Multi-Region Rollout",
    client: "GlobalRetail Co.",
    industry: "Retail",
    summary: "Scaling support operations across 12 countries in 18 months with consistent quality and local expertise.",
    challenge: "GlobalRetail needed to rapidly expand their customer support to 12 new markets while maintaining quality and managing costs. They lacked the infrastructure and expertise for multi-language, multi-timezone support.",
    solution: "We deployed a follow-the-sun support model with teams in 6 strategic locations, supporting 8 languages with native speakers. Custom integrations with their e-commerce platform enabled seamless order management.",
    results: [
      { metric: "12", description: "Countries supported" },
      { metric: "8", description: "Languages covered" },
      { metric: "99.9%", description: "Service availability" },
      { metric: "60%", description: "Cost savings vs in-house" },
    ],
    testimonial: {
      quote: "The speed and quality of the rollout was remarkable. We went from zero to full coverage in 12 countries within 18 months.",
      author: "David Chen",
      role: "CTO, GlobalRetail Co."
    },
    color: "accent",
    image: teamInsightsImage
  },
  {
    id: "healthfirst-compliance",
    title: "HealthFirst HIPAA Compliance",
    client: "HealthFirst Systems",
    industry: "Healthcare",
    summary: "Building a fully compliant, secure support infrastructure for healthcare operations with zero security incidents.",
    challenge: "HealthFirst needed a support solution that could handle sensitive patient data while meeting strict HIPAA compliance requirements. Previous vendors had failed audits and created compliance risks.",
    solution: "We implemented a dedicated HIPAA-compliant support environment with enhanced security protocols, comprehensive agent training, regular audits, and encrypted communication channels.",
    results: [
      { metric: "100%", description: "HIPAA compliance" },
      { metric: "0", description: "Security incidents" },
      { metric: "24/7", description: "Compliant coverage" },
      { metric: "99.8%", description: "SLA compliance" },
    ],
    testimonial: {
      quote: "NexusConnect gave us peace of mind. They understand healthcare compliance and have never let us down.",
      author: "Jennifer Rodriguez",
      role: "Director of Operations, HealthFirst"
    },
    color: "primary",
    image: universalSearchImage
  },
  {
    id: "fintech-security",
    title: "SecureBank IT Security Operations",
    client: "SecureBank Financial",
    industry: "Financial Services",
    summary: "24/7 security operations center implementation with threat detection, response, and compliance management.",
    challenge: "SecureBank faced increasing cyber threats and regulatory pressure to improve their security posture. They lacked the expertise and resources for a 24/7 security operations center.",
    solution: "We deployed a dedicated SOC team with advanced SIEM tools, threat intelligence feeds, and automated incident response playbooks. Regular penetration testing and compliance reporting rounded out the solution.",
    results: [
      { metric: "< 15 min", description: "Threat response time" },
      { metric: "500+", description: "Threats blocked monthly" },
      { metric: "100%", description: "Audit pass rate" },
      { metric: "40%", description: "Reduction in security costs" },
    ],
    testimonial: {
      quote: "Their SOC team detected and contained a sophisticated attack before it could impact our operations. Invaluable.",
      author: "Michael Thompson",
      role: "CISO, SecureBank Financial"
    },
    color: "accent",
    image: smartTagsImage
  },
]

const industries = ["All", "Technology", "Retail", "Healthcare", "Financial Services"]

export default function CaseStudiesPage() {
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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Case Studies</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Real Results for Real Businesses
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              Explore how we&apos;ve helped enterprises across industries transform their operations 
              and deliver exceptional customer experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="All" className="space-y-8">
            <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-transparent p-0">
              {industries.map((industry) => (
                <TabsTrigger
                  key={industry}
                  value={industry}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2 rounded-full border border-border data-[state=active]:border-primary"
                >
                  {industry}
                </TabsTrigger>
              ))}
            </TabsList>

            {industries.map((industry) => (
              <TabsContent key={industry} value={industry}>
                <div className="space-y-12">
                  {caseStudies
                    .filter(cs => industry === "All" || cs.industry === industry)
                    .map((study, index) => (
                    <motion.div
                      key={study.id}
                      id={study.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card rounded-2xl border border-border overflow-hidden"
                    >
                      <div className="grid lg:grid-cols-2">
                        {/* Content */}
                        <div className="p-6 md:p-10">
                          <div className="flex items-center gap-3 mb-4">
                            <Badge variant="secondary">{study.industry}</Badge>
                            <span className="text-sm text-muted-foreground">{study.client}</span>
                          </div>
                          
                          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
                            {study.title}
                          </h2>
                          
                          <p className="text-muted-foreground mb-6">
                            {study.summary}
                          </p>

                          <div className="space-y-4 mb-6">
                            <div>
                              <h3 className="font-semibold text-foreground mb-2">The Challenge</h3>
                              <p className="text-sm text-muted-foreground">{study.challenge}</p>
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground mb-2">Our Solution</h3>
                              <p className="text-sm text-muted-foreground">{study.solution}</p>
                            </div>
                          </div>

                          {/* Testimonial */}
                          <div className="bg-muted/50 rounded-xl p-4 mb-6">
                            <Quote className="h-6 w-6 text-primary/30 mb-2" />
                            <p className="text-sm text-foreground italic mb-3">
                              &quot;{study.testimonial.quote}&quot;
                            </p>
                            <p className="text-xs text-muted-foreground">
                              <span className="font-medium text-foreground">{study.testimonial.author}</span>
                              <br />{study.testimonial.role}
                            </p>
                          </div>

                          <Button asChild>
                            <Link href="/contact" className="flex items-center gap-2">
                              Get Similar Results
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </div>

                        {/* Results */}
                        <div className={`p-6 md:p-10 ${
                          study.color === "primary" 
                            ? "bg-primary/5" 
                            : "bg-accent/5"
                        }`}>
                          <h3 className="font-heading font-semibold text-foreground mb-6 flex items-center gap-2">
                            <TrendingUp className={`h-5 w-5 ${
                              study.color === "primary" ? "text-primary" : "text-accent"
                            }`} />
                            Key Results
                          </h3>
                          <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-card">
                            <Image
                              src={study.image}
                              alt={`${study.client} dashboard preview`}
                              fill
                              sizes="(min-width: 1024px) 50vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-6">
                            {study.results.map((result) => (
                              <div 
                                key={result.description}
                                className="bg-card rounded-xl p-4 border border-border"
                              >
                                <p className={`text-3xl font-bold ${
                                  study.color === "primary" ? "text-primary" : "text-accent"
                                }`}>
                                  {result.metric}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {result.description}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-8 p-4 bg-card rounded-xl border border-border">
                            <div className="flex items-center gap-3">
                              <Building2 className="h-10 w-10 text-muted-foreground" />
                              <div>
                                <p className="font-medium text-foreground">{study.client}</p>
                                <p className="text-sm text-muted-foreground">{study.industry}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help you achieve similar results for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
