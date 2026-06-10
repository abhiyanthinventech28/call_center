"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Search, 
  Mail,
  HelpCircle,
  ArrowRight,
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
  { id: "healthcare", name: "Healthcare Services" },
  { id: "general", name: "General" },
]

const faqs = [
  {
    category: "healthcare",
    question: "What is Medical Transcription?",
    answer: "Medical transcription is the process of converting physicians' voice recordings into written medical documents such as patient histories, clinical reports, discharge summaries, and physician notes. It requires accuracy, medical terminology knowledge, and strict confidentiality.",
  },
  {
    category: "healthcare",
    question: "What is Medical Coding?",
    answer: "Medical coding transforms medical diagnoses, treatments, and procedures into standardized codes used for billing and insurance. This includes ICD coding for diagnoses and CPT coding for procedures, supporting revenue cycle management and regulatory compliance.",
  },
  {
    category: "general",
    question: "Which industries do you serve?",
    answer: "We serve healthcare providers, insurance companies, enterprises, and technology organizations. Our services support hospitals, clinics, diagnostic centers, and businesses that need documentation, language, call center, or technology solutions.",
  },
  {
    category: "general",
    question: "Do you provide multilingual translation services?",
    answer: "Yes. We offer professional document translation and interpretation services across multiple languages for healthcare, business, and enterprise clients. Our translators ensure clarity, cultural accuracy, and correct terminology.",
  },
  {
    category: "general",
    question: "Do you provide custom software development?",
    answer: "Yes, through our Technology Consulting division. We offer custom software development, AI and automation solutions, cloud services, cybersecurity, infrastructure consulting, and IT strategy for organizations ready to modernize.",
  },
  {
    category: "general",
    question: "How do I request a consultation?",
    answer: "You can use our contact form on the Contact page or email us directly at support@praraj.org. Tell us which service you're interested in and a brief description of your needs — we typically respond within 24 hours on business days.",
  },
  {
    category: "general",
    question: "What call center services do you provide?",
    answer: "We provide inbound customer support, outbound calling and follow-ups, help desk and technical support, appointment scheduling and reminders, and multilingual call handling. Our call center services are designed for healthcare, insurance, and enterprise clients with a focus on quality and confidentiality.",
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
              Find answers to common questions about our healthcare, language, call center, and technology services.
            </p>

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
            <div className="bg-card rounded-xl border border-border p-8 max-w-md mx-auto">
              <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-medium text-foreground mb-1">Email Us</h3>
              <p className="text-sm text-muted-foreground mb-4">Response within 24 hours on business days</p>
              <a 
                href="mailto:support@praraj.org" 
                className="text-primary hover:underline font-medium"
              >
                support@praraj.org
              </a>
              <div className="mt-6">
                <Button asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                    Request Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
