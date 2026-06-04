"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Search, 
  ChevronDown,
  Phone,
  Mail,
  MessageSquare,
  HelpCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const categories = [
  { id: "all", name: "All Questions" },
  { id: "general", name: "General" },
  { id: "services", name: "Services" },
  { id: "pricing", name: "Pricing & Billing" },
  { id: "technical", name: "Technical" },
  { id: "security", name: "Security & Compliance" },
]

const faqs = [
  {
    category: "general",
    question: "What services does NexusConnect offer?",
    answer: "NexusConnect provides comprehensive call center services, IT support and help desk solutions, managed security services, 24/7 help desk, cloud solutions, and business analytics. Our services are designed to help enterprises scale efficiently while delivering exceptional customer experiences."
  },
  {
    category: "general",
    question: "How quickly can you get started with our project?",
    answer: "Implementation timelines vary based on the scope and complexity of your requirements. For standard call center services, we can typically go live within 4-6 weeks. More complex IT support or security implementations may take 8-12 weeks. During our initial consultation, we&apos;ll provide a detailed timeline specific to your needs."
  },
  {
    category: "general",
    question: "What industries do you serve?",
    answer: "We serve clients across all major industries including technology, healthcare, financial services, retail, manufacturing, and more. Our teams are trained on industry-specific requirements and compliance standards. We have particular expertise in regulated industries like healthcare (HIPAA) and financial services (PCI-DSS, SOX)."
  },
  {
    category: "services",
    question: "Do you offer 24/7 support coverage?",
    answer: "Yes, we provide true 24/7/365 support coverage through our follow-the-sun model. We have operations centers strategically located across North America, Europe, and Asia-Pacific, ensuring there&apos;s always a team available to serve your customers and employees regardless of time zone."
  },
  {
    category: "services",
    question: "What languages do you support?",
    answer: "We offer support in over 20 languages with native-speaking agents. Our most commonly supported languages include English, Spanish, French, German, Portuguese, Mandarin, Japanese, and Korean. We can also add additional language capabilities based on your specific market needs."
  },
  {
    category: "services",
    question: "Can you integrate with our existing tools and systems?",
    answer: "Absolutely. We have experience integrating with virtually all major CRM, ticketing, and communication platforms including Salesforce, Zendesk, ServiceNow, Microsoft Dynamics, and many others. Our technical team will work with you to ensure seamless integration with your existing technology stack."
  },
  {
    category: "pricing",
    question: "How is pricing structured?",
    answer: "Our pricing is flexible and can be structured based on your preferences: per-agent, per-ticket, per-minute, or a combination. We offer transparent pricing with no hidden fees. During our consultation, we&apos;ll recommend the pricing model that provides the best value for your specific use case and volume."
  },
  {
    category: "pricing",
    question: "Is there a minimum contract term?",
    answer: "We typically work with annual contracts, which allows us to invest in training and optimizing our teams for your specific needs. However, we do offer flexibility for shorter terms or pilot programs. All contracts include clear SLAs and performance guarantees."
  },
  {
    category: "pricing",
    question: "What&apos;s included in the setup costs?",
    answer: "Setup costs cover initial project management, agent training and certification, technology integration, quality assurance setup, and knowledge base development. The exact scope depends on your requirements. We provide detailed proposals that break down all costs transparently."
  },
  {
    category: "technical",
    question: "What is your average response time?",
    answer: "Response times vary by service tier and priority level. For our Premium tier, we guarantee initial response within 15 minutes for critical issues. Standard tickets typically receive first response within 1-4 hours depending on your SLA agreement. We track and report on all response times in real-time dashboards."
  },
  {
    category: "technical",
    question: "How do you ensure quality assurance?",
    answer: "We employ a comprehensive QA program that includes 100% call monitoring for new agents, regular calibration sessions, AI-powered sentiment analysis, customer satisfaction surveys (CSAT/NPS), and continuous coaching. Quality metrics are reviewed daily and shared in your reporting dashboard."
  },
  {
    category: "technical",
    question: "Can we access real-time analytics and reporting?",
    answer: "Yes, all clients receive access to our real-time analytics dashboard. You can monitor key metrics including call volumes, response times, resolution rates, customer satisfaction scores, and agent performance. We also provide custom reporting and can integrate data into your existing BI tools."
  },
  {
    category: "security",
    question: "What security certifications do you hold?",
    answer: "We maintain SOC 2 Type II, ISO 27001, and PCI-DSS certifications. For healthcare clients, we provide HIPAA-compliant solutions. Our security program includes regular penetration testing, vulnerability assessments, and third-party audits. We can provide detailed documentation upon request."
  },
  {
    category: "security",
    question: "How do you protect customer data?",
    answer: "Data protection is paramount. We implement encryption at rest and in transit, strict access controls with role-based permissions, comprehensive audit logging, secure data centers with physical security, and regular security training for all staff. We can customize data handling procedures to meet your specific requirements."
  },
  {
    category: "security",
    question: "Do you offer dedicated environments for sensitive data?",
    answer: "Yes, for clients with heightened security requirements, we offer dedicated infrastructure environments. This includes isolated systems, dedicated agent teams with enhanced background checks, and additional security controls. This is standard for our healthcare and financial services clients."
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory
    const matchesSearch = searchQuery === "" || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">FAQ</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Frequently Asked Questions
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              Find answers to common questions about our services, pricing, and technology.
            </p>

            {/* Search */}
            <div className="mt-8 max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search questions..."
                className="pl-12 h-14 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Category Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
                  Categories
                </h3>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors ${
                      activeCategory === category.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* FAQ List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3"
            >
              {filteredFaqs.length > 0 ? (
                <Accordion type="single" collapsible className="space-y-4">
                  {filteredFaqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/50"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <div className="flex items-start gap-4">
                          <HelpCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="font-medium text-foreground">
                            {faq.question}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pl-9 pb-4 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="text-center py-12">
                  <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    No results found
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search or browse all categories.
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchQuery("")
                      setActiveCategory("all")
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Can&apos;t find the answer you&apos;re looking for? Our team is here to help.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-medium text-foreground mb-1">Call Us</h3>
                <p className="text-sm text-muted-foreground mb-3">Mon-Fri 9am-6pm PT</p>
                <a href="tel:1-800-NEXUS" className="text-primary hover:underline text-sm">
                  1-800-NEXUS
                </a>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-medium text-foreground mb-1">Email Us</h3>
                <p className="text-sm text-muted-foreground mb-3">Response within 24hrs</p>
                <a href="mailto:support@nexusconnect.com" className="text-primary hover:underline text-sm">
                  support@nexusconnect.com
                </a>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <MessageSquare className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-medium text-foreground mb-1">Live Chat</h3>
                <p className="text-sm text-muted-foreground mb-3">Available 24/7</p>
                <button className="text-primary hover:underline text-sm">
                  Start a chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
