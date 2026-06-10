"use client"

import { motion } from "framer-motion"
import { 
  Heart, 
  FileCheck, 
  Building, 
  Laptop 
} from "lucide-react"

const industries = [
  {
    icon: Heart,
    title: "Healthcare",
    items: ["Hospitals", "Clinics", "Diagnostic Centers"],
    gradient: "from-primary/10 to-primary/5",
    borderColor: "border-primary/20",
    iconColor: "text-primary",
  },
  {
    icon: FileCheck,
    title: "Insurance",
    items: ["Claims & Documentation", "Insurance Processing", "Compliance"],
    gradient: "from-blue-500/10 to-blue-500/5",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-600",
  },
  {
    icon: Building,
    title: "Enterprises",
    items: ["Business Process Support", "Operations", "Consulting"],
    gradient: "from-amber-500/10 to-amber-500/5",
    borderColor: "border-amber-500/20",
    iconColor: "text-amber-600",
  },
  {
    icon: Laptop,
    title: "Technology Companies",
    items: ["Software & Infrastructure Consulting", "Cloud Solutions", "Digital Transformation"],
    gradient: "from-violet-500/10 to-violet-500/5",
    borderColor: "border-violet-500/20",
    iconColor: "text-violet-600",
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

export function IndustriesSection() {
  return (
    <section id="industries" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Industries</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Industries We Serve
          </h2>
          <p className="text-lg text-muted-foreground">
            Trusted by organizations across healthcare, insurance, enterprise, and technology sectors.
          </p>
        </motion.div>

        {/* Industry Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.title}
              variants={itemVariants}
              className={`group bg-gradient-to-b ${industry.gradient} rounded-2xl border ${industry.borderColor} p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
            >
              <div className={`w-14 h-14 rounded-xl bg-card flex items-center justify-center mb-5 shadow-sm`}>
                <industry.icon className={`h-7 w-7 ${industry.iconColor}`} />
              </div>
              
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                {industry.title}
              </h3>
              
              <ul className="space-y-2">
                {industry.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
