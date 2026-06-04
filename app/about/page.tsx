"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { 
  Users, 
  Target, 
  Award, 
  Heart,
  Globe,
  TrendingUp,
  ArrowRight,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import davidParkImage from "@/app/images/DavidPark.png"
import monicaKurtImage from "@/app/images/MonicaKurt.png"
import placeholderUserImage from "@/app/images/placeholder-user.jpg"
import teamInsightsImage from "@/app/images/team-insights.png"

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Enterprise Clients" },
  { value: "10,000+", label: "Team Members" },
  { value: "25", label: "Global Locations" },
]

const values = [
  {
    icon: Target,
    title: "Customer First",
    description: "Every decision we make starts with the question: how does this benefit our customers?"
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We set the industry standard for quality and continuously raise the bar."
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We build lasting relationships through transparency, honesty, and accountability."
  },
  {
    icon: Globe,
    title: "Innovation",
    description: "We embrace new technologies and methodologies to deliver cutting-edge solutions."
  },
]

const leadership = [
  {
    name: "Alexandra Chen",
    role: "Chief Executive Officer",
    bio: "20+ years in enterprise technology and customer experience leadership.",
    initials: "AC",
    image: monicaKurtImage.src
  },
  {
    name: "Marcus Williams",
    role: "Chief Technology Officer",
    bio: "Former VP of Engineering at Fortune 100 companies, cloud architecture expert.",
    initials: "MW",
    image: davidParkImage.src
  },
  {
    name: "Sarah Johnson",
    role: "Chief Operations Officer",
    bio: "Scaled operations at 3 successful startups to IPO.",
    initials: "SJ",
    image: placeholderUserImage.src
  },
  {
    name: "David Park",
    role: "Chief Customer Officer",
    bio: "Pioneer in customer success methodologies with 15+ years experience.",
    initials: "DP",
    image: davidParkImage.src
  },
]

const timeline = [
  { year: "2009", title: "Founded", description: "Started with a team of 5 in San Francisco" },
  { year: "2012", title: "First Enterprise Client", description: "Signed our first Fortune 500 customer" },
  { year: "2015", title: "Global Expansion", description: "Opened offices in London, Singapore, and Sydney" },
  { year: "2018", title: "1000+ Employees", description: "Reached a major milestone in team growth" },
  { year: "2021", title: "Industry Leader", description: "Named #1 call center solution provider" },
  { year: "2024", title: "10,000+ Team", description: "Serving 500+ enterprises across 50 countries" },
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
              Building the Future of Enterprise Support
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              For over 15 years, NexusConnect has been helping enterprises deliver exceptional 
              customer experiences and optimize their IT operations.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Mission</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
                Empowering Businesses to Deliver Exceptional Experiences
              </h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                We believe that every business deserves access to world-class customer support 
                and IT infrastructure. Our mission is to democratize enterprise-grade solutions, 
                making them accessible and affordable for organizations of all sizes.
              </p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Through continuous innovation, rigorous quality standards, and a relentless 
                focus on customer success, we help our clients build lasting relationships 
                with their customers while optimizing operational efficiency.
              </p>
              <div className="mt-8 space-y-3">
                {["Industry-leading customer satisfaction scores", "Continuous innovation and technology adoption", "Commitment to employee development and well-being"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
                <Image
                  src={teamInsightsImage}
                  alt="Team performance insights dashboard"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-card via-card/80 to-transparent p-6 pt-20">
                  <p className="text-2xl font-heading font-bold text-foreground">
                    Growing Together
                  </p>
                  <p className="text-muted-foreground mt-1">Since 2009</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
              What Drives Us Every Day
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border p-6 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
              15 Years of Growth and Innovation
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center gap-6 mb-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`}>
                    <div className="bg-card rounded-xl border border-border p-4">
                      <p className="text-sm text-primary font-medium">{item.year}</p>
                      <p className="font-heading font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10 flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-primary-foreground" />
                  </div>
                  
                  <div className="flex-1 md:hidden">
                    <div className="bg-card rounded-xl border border-border p-4">
                      <p className="text-sm text-primary font-medium">{item.year}</p>
                      <p className="font-heading font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
              Meet Our Executive Team
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border p-6 text-center"
              >
                <Avatar className="h-20 w-20 mx-auto mb-4">
                  <AvatarImage src={person.image} alt={person.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-medium">
                    {person.initials}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-heading font-semibold text-foreground">
                  {person.name}
                </h3>
                <p className="text-sm text-primary mb-2">{person.role}</p>
                <p className="text-sm text-muted-foreground">
                  {person.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Join the NexusConnect Family
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you&apos;re looking for a partner or a career, we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Become a Client
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/careers">View Open Positions</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
