"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  MapPin, 
  Mail, 
  Building2,
  ArrowRight,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const headquarters = {
  name: "Praraj Consulting Services Private Limited",
  type: "Headquarters",
  address: "8th Floor, Tower 1, Vasavi Shalom Sky City",
  city: "Gachibowli, Serilingampally, Rangareddy",
  state: "Telangana – 500032, India",
  email: "support@praraj.org",
  services: [
    "Medical Transcription",
    "Medical Coding",
    "Language Translation",
    "Call Center Services",
    "Technology Consulting",
  ],
}

const futureLocations = [
  { city: "Bangalore", state: "Karnataka, India" },
  { city: "Chennai", state: "Tamil Nadu, India" },
  { city: "Pune", state: "Maharashtra, India" },
  { city: "Remote Delivery Centers", state: "Global" },
]

export default function LocationsPage() {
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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Locations</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Where We Operate
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              Headquartered in Hyderabad, Telangana, Praraj delivers services to clients 
              across healthcare, insurance, enterprise, and technology sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Headquarters */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-card rounded-3xl border border-primary/20 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 px-8 py-6 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <Badge className="mb-1">{headquarters.type}</Badge>
                    <h2 className="text-xl font-heading font-bold text-foreground">
                      {headquarters.name}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">{headquarters.address}</p>
                    <p className="text-muted-foreground">{headquarters.city}</p>
                    <p className="text-muted-foreground">{headquarters.state}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                  <a 
                    href={`mailto:${headquarters.email}`}
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    {headquarters.email}
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Mon – Fri, 9:00 AM – 6:00 PM IST</span>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Services at HQ</p>
                  <div className="flex flex-wrap gap-2">
                    {headquarters.services.map((service) => (
                      <span
                        key={service}
                        className="text-xs font-medium bg-primary/10 text-primary px-3 py-1.5 rounded-full"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <Button asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                    Request Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you&apos;re local to Hyderabad or connecting remotely, we&apos;re here to help.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact" className="flex items-center gap-2">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
