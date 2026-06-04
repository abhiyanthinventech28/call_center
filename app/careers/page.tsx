"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  MapPin, 
  Briefcase, 
  Clock,
  DollarSign,
  Heart,
  Zap,
  Users,
  GraduationCap,
  Globe,
  Coffee,
  Search,
  ArrowRight,
  Building2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive medical, dental, and vision coverage for you and your family"
  },
  {
    icon: DollarSign,
    title: "Competitive Pay",
    description: "Industry-leading salaries with performance bonuses and equity options"
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    description: "$5,000 annual learning budget plus access to courses and certifications"
  },
  {
    icon: Clock,
    title: "Flexible Work",
    description: "Remote-first culture with flexible hours and unlimited PTO"
  },
  {
    icon: Users,
    title: "Great Team",
    description: "Work with talented, supportive colleagues from diverse backgrounds"
  },
  {
    icon: Coffee,
    title: "Work-Life Balance",
    description: "We respect your time with no after-hours expectations"
  },
]

const departments = [
  "All Departments",
  "Engineering",
  "Operations",
  "Sales",
  "Customer Success",
  "Product",
  "Marketing",
  "HR & Admin",
]

const locations = [
  "All Locations",
  "San Francisco, CA",
  "New York, NY",
  "Austin, TX",
  "London, UK",
  "Dublin, IE",
  "Singapore",
  "Remote"
]

const jobs = [
  {
    id: "1",
    title: "Senior Software Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    remote: true,
    salary: "$160k - $220k",
    posted: "2 days ago"
  },
  {
    id: "2",
    title: "Call Center Team Lead",
    department: "Operations",
    location: "Austin, TX",
    type: "Full-time",
    remote: false,
    salary: "$55k - $75k",
    posted: "3 days ago"
  },
  {
    id: "3",
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "New York, NY",
    type: "Full-time",
    remote: true,
    salary: "$90k - $120k",
    posted: "1 week ago"
  },
  {
    id: "4",
    title: "IT Support Specialist",
    department: "Operations",
    location: "Remote",
    type: "Full-time",
    remote: true,
    salary: "$50k - $70k",
    posted: "4 days ago"
  },
  {
    id: "5",
    title: "Enterprise Account Executive",
    department: "Sales",
    location: "San Francisco, CA",
    type: "Full-time",
    remote: true,
    salary: "$120k - $180k + comm",
    posted: "1 week ago"
  },
  {
    id: "6",
    title: "Security Operations Analyst",
    department: "Operations",
    location: "Dublin, IE",
    type: "Full-time",
    remote: false,
    salary: "€50k - €70k",
    posted: "5 days ago"
  },
  {
    id: "7",
    title: "Product Manager",
    department: "Product",
    location: "San Francisco, CA",
    type: "Full-time",
    remote: true,
    salary: "$140k - $190k",
    posted: "2 weeks ago"
  },
  {
    id: "8",
    title: "Technical Support Engineer",
    department: "Operations",
    location: "Singapore",
    type: "Full-time",
    remote: false,
    salary: "SGD 60k - 90k",
    posted: "1 week ago"
  },
  {
    id: "9",
    title: "Marketing Manager",
    department: "Marketing",
    location: "London, UK",
    type: "Full-time",
    remote: true,
    salary: "£60k - £85k",
    posted: "3 days ago"
  },
  {
    id: "10",
    title: "HR Business Partner",
    department: "HR & Admin",
    location: "Austin, TX",
    type: "Full-time",
    remote: true,
    salary: "$80k - $110k",
    posted: "1 week ago"
  },
]

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")
  const [selectedLocation, setSelectedLocation] = useState("All Locations")

  const filteredJobs = jobs.filter(job => {
    const matchesDepartment = selectedDepartment === "All Departments" || job.department === selectedDepartment
    const matchesLocation = selectedLocation === "All Locations" || 
      job.location === selectedLocation || 
      (selectedLocation === "Remote" && job.remote)
    const matchesSearch = searchQuery === "" || 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesDepartment && matchesLocation && matchesSearch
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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Careers</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Join Our Growing Team
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              Help us build the future of enterprise support. We&apos;re always looking for 
              talented people who share our passion for excellence.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="#openings" className="flex items-center gap-2">
                  View Open Positions
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">Learn About Us</Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { value: "10,000+", label: "Team Members" },
              { value: "25", label: "Office Locations" },
              { value: "4.5/5", label: "Glassdoor Rating" },
              { value: "92%", label: "Employee Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Benefits</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
              Why You&apos;ll Love Working Here
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl border border-border p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="openings" className="py-16 md:py-24 scroll-mt-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Open Positions</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold text-foreground">
              Find Your Next Role
            </h2>
          </motion.div>

          {/* Filters */}
          <div className="bg-card rounded-2xl border border-border p-4 md:p-6 mb-8">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger>
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-muted-foreground mb-6">
            Showing {filteredJobs.length} open position{filteredJobs.length !== 1 ? "s" : ""}
          </p>

          {/* Job Listings */}
          <div className="space-y-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-colors group"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                          {job.title}
                        </h3>
                        {job.remote && (
                          <Badge variant="secondary" className="text-xs">Remote OK</Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-4 w-4" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-muted-foreground">{job.posted}</span>
                      <Button asChild>
                        <Link href={`/careers/${job.id}`}>
                          Apply Now
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12 bg-card rounded-xl border border-border">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No positions found
                </h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or check back later for new openings.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedDepartment("All Departments")
                    setSelectedLocation("All Locations")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Don&apos;t See the Right Role?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            We&apos;re always interested in hearing from talented people. Send us your resume 
            and we&apos;ll reach out when we have a position that matches your skills.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="mailto:careers@nexusconnect.com" className="flex items-center gap-2">
              Send Your Resume
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
    </>
  )
}
