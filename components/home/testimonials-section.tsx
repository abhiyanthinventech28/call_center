"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import davidParkImage from "@/app/images/DavidPark.png"
import monicaKurtImage from "@/app/images/MonicaKurt.png"
import placeholderUserImage from "@/app/images/placeholder-user.jpg"

const testimonials = [
  {
    quote: "NexusConnect transformed our customer service operations. We saw a 40% reduction in response times and a 35% increase in customer satisfaction within the first quarter.",
    author: "Sarah Mitchell",
    role: "VP of Operations",
    company: "TechFlow Inc.",
    rating: 5,
    initials: "SM",
    image: monicaKurtImage.src
  },
  {
    quote: "The 24/7 IT support has been a game-changer for our global team. Their average resolution time is under 2 hours, which is exceptional in our industry.",
    author: "David Chen",
    role: "CTO",
    company: "GlobalRetail Co.",
    rating: 5,
    initials: "DC",
    image: davidParkImage.src
  },
  {
    quote: "We migrated our entire call center to NexusConnect and haven&apos;t looked back. The cost savings and quality improvement exceeded our expectations.",
    author: "Jennifer Rodriguez",
    role: "Director of Customer Experience",
    company: "HealthFirst Systems",
    rating: 5,
    initials: "JR",
    image: placeholderUserImage.src
  },
  {
    quote: "Their managed security services give us peace of mind. The SOC team caught and contained a potential breach before it could impact our operations.",
    author: "Michael Thompson",
    role: "CISO",
    company: "FinanceSecure Bank",
    rating: 5,
    initials: "MT",
    image: davidParkImage.src
  },
]

const logos = [
  "Fortune 500 Company",
  "Leading Tech Corp",
  "Global Bank",
  "Health Systems Inc",
  "Retail Giant",
  "Insurance Leader"
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground text-balance">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            See what our clients say about working with NexusConnect
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl border border-border p-6 md:p-8 relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-6">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={testimonial.image} alt={testimonial.author} />
                  <AvatarFallback className="bg-primary/10 text-primary font-medium">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-border pt-12"
        >
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by 500+ enterprises worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {logos.map((logo) => (
              <div 
                key={logo} 
                className="px-6 py-3 rounded-lg bg-muted/50 text-muted-foreground text-sm font-medium"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
