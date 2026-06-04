"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle2,
  Calendar,
  MessageSquare,
  Headphones
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team directly",
    value: "1-800-NEXUS",
    action: "tel:1-800-NEXUS",
    actionLabel: "Call Now"
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Get a response within 24 hours",
    value: "sales@nexusconnect.com",
    action: "mailto:sales@nexusconnect.com",
    actionLabel: "Send Email"
  },
  {
    icon: Calendar,
    title: "Schedule a Demo",
    description: "Book a 30-minute consultation",
    value: "Pick a time that works",
    action: "#booking",
    actionLabel: "Book Time"
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with support 24/7",
    value: "Average response: 2 min",
    action: "#chat",
    actionLabel: "Start Chat"
  },
]

const services = [
  "Call Center Services",
  "IT Support & Help Desk",
  "Managed Security",
  "24/7 Help Desk",
  "Cloud Solutions",
  "Business Analytics",
  "Other"
]

const companySizes = [
  "1-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1000+ employees"
]

const bookingDays = [
  { day: "Mon", date: "10" },
  { day: "Tue", date: "11" },
  { day: "Wed", date: "12" },
  { day: "Thu", date: "13" },
  { day: "Fri", date: "14" },
]

const timeSlots = ["9:00 AM", "11:30 AM", "2:00 PM", "4:00 PM"]

export default function ContactPage() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle")
  const [selectedDay, setSelectedDay] = useState(bookingDays[1])
  const [selectedTime, setSelectedTime] = useState(timeSlots[1])
  const [bookingState, setBookingState] = useState<"idle" | "confirmed">("idle")
  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
  })
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    companySize: "",
    service: "",
    message: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState("submitting")
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setFormState("success")
  }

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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground text-balance">
              Let&apos;s Build Something Great Together
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground text-pretty">
              Get in touch with our team. We typically respond within 24 hours on business days.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl border border-border p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <method.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">
                  {method.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {method.description}
                </p>
                <p className="text-sm font-medium text-foreground mb-4">
                  {method.value}
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <a href={method.action}>{method.actionLabel}</a>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                  Get a Custom Quote
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>

                {formState === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      Thank You!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Your message has been received. A member of our team will contact you within 24 hours.
                    </p>
                    <Button onClick={() => setFormState("idle")}>
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          First Name *
                        </label>
                        <Input
                          required
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Last Name *
                        </label>
                        <Input
                          required
                          placeholder="Smith"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Work Email *
                        </label>
                        <Input
                          required
                          type="email"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Company Name *
                        </label>
                        <Input
                          required
                          placeholder="Acme Inc."
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Company Size *
                        </label>
                        <Select
                          value={formData.companySize}
                          onValueChange={(value) => value && setFormData({ ...formData, companySize: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select size" />
                          </SelectTrigger>
                          <SelectContent>
                            {companySizes.map((size) => (
                              <SelectItem key={size} value={size}>
                                {size}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        Service Interested In *
                      </label>
                      <Select
                        value={formData.service}
                        onValueChange={(value) => value && setFormData({ ...formData, service: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        How Can We Help? *
                      </label>
                      <Textarea
                        required
                        placeholder="Tell us about your needs and any specific requirements..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full"
                      disabled={formState === "submitting"}
                    >
                      {formState === "submitting" ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting this form, you agree to our{" "}
                      <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
                      {" "}and{" "}
                      <Link href="#" className="text-primary hover:underline">Terms of Service</Link>.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Office Info */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">
                  Global Headquarters
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-foreground">100 Market Street, Suite 300</p>
                      <p className="text-muted-foreground">San Francisco, CA 94105</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href="tel:1-800-NEXUS" className="text-foreground hover:text-primary">
                      1-800-NEXUS (639-87)
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:info@nexusconnect.com" className="text-foreground hover:text-primary">
                      info@nexusconnect.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">
                      24/7 Support Available
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking Widget */}
              <div id="booking" className="bg-primary/5 rounded-2xl border border-primary/20 p-6">
                <h3 className="font-heading font-semibold text-foreground mb-2">
                  Schedule a Demo
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Book a 30-minute call with our solutions team to discuss your needs.
                </p>
                <div className="bg-card rounded-xl p-4 border border-border">
                  {bookingState === "confirmed" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-4 text-center"
                    >
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                        <CheckCircle2 className="h-6 w-6 text-accent" />
                      </div>
                      <p className="font-heading font-semibold text-foreground">Booking Confirmed</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {bookingData.name || "Your"} consultation is set for {selectedDay.day}, June {selectedDay.date} at {selectedTime}.
                      </p>
                      <Button
                        className="mt-4"
                        variant="outline"
                        onClick={() => setBookingState("idle")}
                      >
                        Pick Another Time
                      </Button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 mb-4">
                        <Headphones className="h-8 w-8 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">Solutions Consultation</p>
                          <p className="text-sm text-muted-foreground">30 minutes</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-5 gap-2 mb-4">
                        {bookingDays.map((day) => (
                          <button
                            key={day.day}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            className={`p-2 text-xs rounded-lg border transition-colors text-center ${
                              selectedDay.day === day.day
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border hover:border-primary hover:bg-primary/5"
                            }`}
                          >
                            <span className="block">{day.day}</span>
                            <span className="block font-medium mt-1">{day.date}</span>
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                              selectedTime === time
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                      <div className="grid gap-3 mb-4">
                        <Input
                          placeholder="Your name"
                          value={bookingData.name}
                          onChange={(event) => setBookingData({ ...bookingData, name: event.target.value })}
                        />
                        <Input
                          type="email"
                          placeholder="Work email"
                          value={bookingData.email}
                          onChange={(event) => setBookingData({ ...bookingData, email: event.target.value })}
                        />
                      </div>
                      <Button
                        className="w-full"
                        onClick={() => setBookingState("confirmed")}
                        disabled={!bookingData.name || !bookingData.email}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Confirm {selectedTime}
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* Support Info */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">
                  Existing Customer?
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  For technical support or billing inquiries, please contact your dedicated account team or use these channels:
                </p>
                <div className="space-y-2">
                  <a href="mailto:support@nexusconnect.com" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <Mail className="h-4 w-4" />
                    support@nexusconnect.com
                  </a>
                  <a href="tel:1-800-NEXUS-2" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <Phone className="h-4 w-4" />
                    1-800-NEXUS-2 (Support Line)
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
