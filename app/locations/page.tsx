"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Users,
  ArrowRight,
  Building2,
  Globe
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import earthBlueMarbleImage from "@/app/images/earth-blue-marble.jpg"

const regions = [
  { id: "all", name: "All Locations" },
  { id: "americas", name: "Americas" },
  { id: "europe", name: "Europe" },
  { id: "asia-pacific", name: "Asia Pacific" },
]

const locations = [
  {
    id: "san-francisco",
    city: "San Francisco",
    country: "United States",
    region: "americas",
    type: "Global Headquarters",
    address: "100 Market Street, Suite 300, San Francisco, CA 94105",
    phone: "+1 (415) 555-0100",
    email: "sf@nexusconnect.com",
    employees: "500+",
    services: ["Executive Leadership", "R&D Center", "Sales HQ"],
    timezone: "PST (UTC-8)",
    featured: true
  },
  {
    id: "new-york",
    city: "New York",
    country: "United States",
    region: "americas",
    type: "Regional Office",
    address: "350 Fifth Avenue, 21st Floor, New York, NY 10118",
    phone: "+1 (212) 555-0200",
    email: "nyc@nexusconnect.com",
    employees: "350+",
    services: ["Enterprise Sales", "Financial Services"],
    timezone: "EST (UTC-5)",
    featured: false
  },
  {
    id: "austin",
    city: "Austin",
    country: "United States",
    region: "americas",
    type: "Operations Center",
    address: "500 W 2nd Street, Austin, TX 78701",
    phone: "+1 (512) 555-0300",
    email: "austin@nexusconnect.com",
    employees: "800+",
    services: ["Call Center Operations", "Technical Support"],
    timezone: "CST (UTC-6)",
    featured: false
  },
  {
    id: "toronto",
    city: "Toronto",
    country: "Canada",
    region: "americas",
    type: "Regional Office",
    address: "100 King Street West, Toronto, ON M5X 1A1",
    phone: "+1 (416) 555-0400",
    email: "toronto@nexusconnect.com",
    employees: "200+",
    services: ["Canadian Operations", "Bilingual Support"],
    timezone: "EST (UTC-5)",
    featured: false
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    region: "europe",
    type: "EMEA Headquarters",
    address: "30 St Mary Axe, London EC3A 8BF",
    phone: "+44 20 7946 0500",
    email: "london@nexusconnect.com",
    employees: "400+",
    services: ["EMEA Leadership", "European Sales"],
    timezone: "GMT (UTC+0)",
    featured: true
  },
  {
    id: "dublin",
    city: "Dublin",
    country: "Ireland",
    region: "europe",
    type: "Operations Center",
    address: "1 Grand Canal Square, Dublin D02 P820",
    phone: "+353 1 234 5600",
    email: "dublin@nexusconnect.com",
    employees: "600+",
    services: ["EU Operations", "Multilingual Support"],
    timezone: "GMT (UTC+0)",
    featured: false
  },
  {
    id: "berlin",
    city: "Berlin",
    country: "Germany",
    region: "europe",
    type: "Regional Office",
    address: "Friedrichstraße 123, 10117 Berlin",
    phone: "+49 30 1234 5700",
    email: "berlin@nexusconnect.com",
    employees: "250+",
    services: ["DACH Region", "Technical Excellence"],
    timezone: "CET (UTC+1)",
    featured: false
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    region: "asia-pacific",
    type: "APAC Headquarters",
    address: "1 Raffles Place, #40-02, Singapore 048616",
    phone: "+65 6234 5800",
    email: "singapore@nexusconnect.com",
    employees: "450+",
    services: ["APAC Leadership", "Regional Sales"],
    timezone: "SGT (UTC+8)",
    featured: true
  },
  {
    id: "manila",
    city: "Manila",
    country: "Philippines",
    region: "asia-pacific",
    type: "Operations Center",
    address: "BGC Corporate Center, Taguig City, Metro Manila",
    phone: "+63 2 8234 5900",
    email: "manila@nexusconnect.com",
    employees: "2,500+",
    services: ["Call Center Hub", "24/7 Operations"],
    timezone: "PHT (UTC+8)",
    featured: false
  },
  {
    id: "sydney",
    city: "Sydney",
    country: "Australia",
    region: "asia-pacific",
    type: "Regional Office",
    address: "1 Martin Place, Sydney NSW 2000",
    phone: "+61 2 9234 5100",
    email: "sydney@nexusconnect.com",
    employees: "200+",
    services: ["ANZ Operations", "Enterprise Sales"],
    timezone: "AEST (UTC+10)",
    featured: false
  },
]

export default function LocationsPage() {
  const [activeRegion, setActiveRegion] = useState("all")

  const filteredLocations = locations.filter(
    loc => activeRegion === "all" || loc.region === activeRegion
  )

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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Locations</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Global Presence, Local Expertise
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              With offices and operations centers across the Americas, Europe, and Asia-Pacific, 
              we provide follow-the-sun support and local market expertise.
            </p>
          </motion.div>

          {/* Global Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { value: "25", label: "Office Locations" },
              { value: "10,000+", label: "Team Members" },
              { value: "50+", label: "Countries Served" },
              { value: "24/7", label: "Global Coverage" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Explore Our Global Network
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Click on any region to explore our offices and operations centers
            </p>
          </div>

          {/* Interactive World Map Visualization */}
          <div className="bg-card rounded-2xl border border-border p-4 md:p-8 mb-8">
            <div
              className="relative aspect-[2/1] max-w-4xl mx-auto overflow-hidden rounded-xl border border-border/70"
              style={{
                backgroundImage: `url(${earthBlueMarbleImage.src})`,
                backgroundPosition: "center",
                backgroundSize: "100% 100%",
              }}
            >
              {/* Simplified World Map SVG */}
              <svg viewBox="0 0 800 400" className="relative z-10 w-full h-full drop-shadow-sm">
                {/* Background */}
                <rect fill="transparent" width="800" height="400" />
                
                {/* Americas Region */}
                <g 
                  className={`cursor-pointer transition-opacity ${activeRegion === "all" || activeRegion === "americas" ? "opacity-100" : "opacity-30"}`}
                  onClick={() => setActiveRegion(activeRegion === "americas" ? "all" : "americas")}
                >
                  <ellipse cx="178" cy="122" rx="86" ry="48" className="fill-primary/15 stroke-primary stroke-2" />
                  <text x="178" y="188" textAnchor="middle" className="fill-foreground text-sm font-semibold">Americas</text>
                  {/* Location dots */}
                  <circle cx="128" cy="116" r="7" className="fill-primary stroke-background stroke-[3]" /> {/* SF */}
                  <circle cx="235" cy="109" r="6" className="fill-primary/80 stroke-background stroke-[3]" /> {/* NYC */}
                  <circle cx="183" cy="133" r="6" className="fill-primary/80 stroke-background stroke-[3]" /> {/* Austin */}
                  <circle cx="224" cy="103" r="6" className="fill-primary/80 stroke-background stroke-[3]" /> {/* Toronto */}
                </g>

                {/* Europe Region */}
                <g 
                  className={`cursor-pointer transition-opacity ${activeRegion === "all" || activeRegion === "europe" ? "opacity-100" : "opacity-30"}`}
                  onClick={() => setActiveRegion(activeRegion === "europe" ? "all" : "europe")}
                >
                  <ellipse cx="405" cy="86" rx="50" ry="31" className="fill-accent/15 stroke-accent stroke-2" />
                  <text x="405" y="140" textAnchor="middle" className="fill-foreground text-sm font-semibold">Europe</text>
                  {/* Location dots */}
                  <circle cx="400" cy="86" r="7" className="fill-accent stroke-background stroke-[3]" /> {/* London */}
                  <circle cx="386" cy="81" r="6" className="fill-accent/80 stroke-background stroke-[3]" /> {/* Dublin */}
                  <circle cx="430" cy="83" r="6" className="fill-accent/80 stroke-background stroke-[3]" /> {/* Berlin */}
                </g>

                {/* Asia Pacific Region */}
                <g 
                  className={`cursor-pointer transition-opacity ${activeRegion === "all" || activeRegion === "asia-pacific" ? "opacity-100" : "opacity-30"}`}
                  onClick={() => setActiveRegion(activeRegion === "asia-pacific" ? "all" : "asia-pacific")}
                >
                  <ellipse cx="680" cy="214" rx="88" ry="92" className="fill-primary/15 stroke-primary stroke-2" />
                  <text x="680" y="333" textAnchor="middle" className="fill-foreground text-sm font-semibold">Asia Pacific</text>
                  {/* Location dots */}
                  <circle cx="631" cy="197" r="7" className="fill-primary stroke-background stroke-[3]" /> {/* Singapore */}
                  <circle cx="669" cy="168" r="6" className="fill-primary/80 stroke-background stroke-[3]" /> {/* Manila */}
                  <circle cx="736" cy="275" r="6" className="fill-primary/80 stroke-background stroke-[3]" /> {/* Sydney */}
                </g>
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-4 rounded-lg border border-border/70 bg-background/85 px-3 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span>Headquarters</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary/70" />
                  <span>Regional Office</span>
                </div>
              </div>
            </div>
          </div>

          {/* Region Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setActiveRegion(region.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeRegion === region.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>

          {/* Location Count */}
          <p className="text-center text-muted-foreground mb-8">
            Showing {filteredLocations.length} location{filteredLocations.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-card rounded-2xl border overflow-hidden ${
                  location.featured ? "border-primary" : "border-border"
                }`}
              >
                {location.featured && (
                  <div className="bg-primary text-primary-foreground text-xs font-medium px-4 py-1 text-center">
                    Regional Headquarters
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-heading font-semibold text-foreground">
                        {location.city}
                      </h3>
                      <p className="text-sm text-muted-foreground">{location.country}</p>
                    </div>
                    <Badge variant="secondary">{location.type}</Badge>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-sm">
                      <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{location.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                      <a href={`tel:${location.phone}`} className="text-muted-foreground hover:text-foreground">
                        {location.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                      <a href={`mailto:${location.email}`} className="text-muted-foreground hover:text-foreground">
                        {location.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{location.timezone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{location.employees} employees</span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground mb-2">Key Services:</p>
                    <div className="flex flex-wrap gap-1">
                      {location.services.map((service) => (
                        <span 
                          key={service}
                          className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Globe className="h-16 w-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Find Your Nearest Office
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Ready to discuss how we can support your business? Connect with our local team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact" className="flex items-center gap-2">
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
              <Link href="/careers">View Open Positions</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
