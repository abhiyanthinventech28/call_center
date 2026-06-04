import Link from "next/link"
import Image from "next/image"
import { 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  Clock,
  Shield
} from "lucide-react"

// Custom social media icons since lucide-react doesn't include brand icons
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import logoImage from "@/app/images/logo.png"

const footerLinks = {
  services: [
    { name: "Call Center Services", href: "/services#call-center" },
    { name: "IT Support", href: "/services#it-support" },
    { name: "Managed Security", href: "/services#security" },
    { name: "24/7 Help Desk", href: "/services#helpdesk" },
    { name: "Cloud Solutions", href: "/services#cloud" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Locations", href: "/locations" },
    { name: "Contact", href: "/contact" },
  ],
  resources: [
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
}

const socialLinks = [
  { name: "LinkedIn", icon: LinkedInIcon, href: "#" },
  { name: "Twitter", icon: TwitterIcon, href: "#" },
  { name: "Facebook", icon: FacebookIcon, href: "#" },
  { name: "YouTube", icon: YouTubeIcon, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* CTA Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-lg text-background/70 mb-8">
              Get a customized quote within 24 hours. No commitment required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Schedule a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-background/40 bg-transparent text-background hover:bg-background/10 hover:text-background" asChild>
                <Link href="tel:1-800-NEXUS" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Call 1-800-NEXUS
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative h-11 w-11 overflow-hidden rounded-lg bg-background shadow-sm">
                <Image
                  src={logoImage}
                  alt="NexusConnect logo"
                  fill
                  sizes="44px"
                  className="object-contain p-1"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl tracking-tight">
                  NexusConnect
                </span>
                <span className="text-xs text-background/60 -mt-1">
                  Enterprise Solutions
                </span>
              </div>
            </Link>
            <p className="text-background/70 mb-6 max-w-sm">
              Industry-leading call center services and IT solutions. Trusted by 500+ 
              enterprises worldwide with 24/7 support and 99.9% uptime guarantee.
            </p>
            <div className="mb-6 grid grid-cols-2 gap-3 max-w-sm">
              <div className="rounded-xl border border-background/10 bg-background/5 p-3">
                <Clock className="mb-2 h-5 w-5 text-primary" />
                <p className="text-sm font-semibold">24/7/365 SLA</p>
                <p className="text-xs text-background/60">Live coverage in every plan</p>
              </div>
              <div className="rounded-xl border border-background/10 bg-background/5 p-3">
                <Shield className="mb-2 h-5 w-5 text-primary" />
                <p className="text-sm font-semibold">99.9% Uptime</p>
                <p className="text-xs text-background/60">Monitored response teams</p>
              </div>
            </div>
            <div className="space-y-3">
              <a href="tel:1-800-NEXUS" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                <Phone className="h-5 w-5 text-primary" />
                1-800-NEXUS (639-87)
              </a>
              <a href="mailto:info@nexusconnect.com" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                <Mail className="h-5 w-5 text-primary" />
                info@nexusconnect.com
              </a>
              <div className="flex items-center gap-3 text-background/70">
                <MapPin className="h-5 w-5 text-primary" />
                San Francisco, CA (HQ)
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Stay Updated</h3>
            <p className="text-background/70 text-sm mb-4">
              Get the latest industry insights and company news.
            </p>
            <form className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
              />
              <Button className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/60">
              {new Date().getFullYear()} NexusConnect. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-6 text-sm">
              {footerLinks.resources.slice(2).map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-background/60 hover:text-background transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
