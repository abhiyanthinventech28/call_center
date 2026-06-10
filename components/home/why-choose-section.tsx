"use client"

import { motion } from "framer-motion"
import { 
  Target, 
  Lock, 
  Award, 
  TrendingUp, 
  Headphones,
  Building2
} from "lucide-react"

const reasons = [
  {
    icon: Target,
    title: "Industry-Focused Expertise",
    description: "Deep domain knowledge across healthcare, insurance, and enterprise operations.",
  },
  {
    icon: Lock,
    title: "Data Security & Confidentiality",
    description: "Rigorous protocols to protect sensitive patient data and business information.",
  },
  {
    icon: Award,
    title: "Quality-Driven Processes",
    description: "Multi-level quality checks ensuring accuracy and consistency across all deliverables.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Service Delivery",
    description: "Flexible capacity that grows with your organization's needs without quality compromise.",
  },
  {
    icon: Headphones,
    title: "Dedicated Client Support",
    description: "Responsive support team committed to your success with clear communication channels.",
  },
  {
    icon: Building2,
    title: "B2B and B2C Solutions",
    description: "Tailored services for both businesses and individual practitioners of all sizes.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Advantage</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Why Choose Praraj
          </h2>
          <p className="text-lg text-muted-foreground">
            We combine healthcare expertise with modern technology to deliver reliable, 
            secure, and scalable solutions.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="group relative"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <reason.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
