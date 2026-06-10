import Link from "next/link"
import { 
  Mail, 
  MapPin,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Custom social media icons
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

const footerLinks = {
  services: [
    { name: "Medical Transcription", href: "/services#medical-transcription" },
    { name: "Medical Coding", href: "/services#medical-coding" },
    { name: "Language Translation", href: "/services#language-translation" },
    { name: "Call Center Services", href: "/services#call-center-services" },
    { name: "Technology Consulting", href: "/services#technology-consulting" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Locations", href: "/locations" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ],
  resources: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
}

const socialLinks = [
  { name: "LinkedIn", icon: LinkedInIcon, href: "#" },
  { name: "Twitter", icon: TwitterIcon, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* CTA Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 id="footer-cta" className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Ready to Streamline Your Operations?
            </h2>
            <p className="text-lg text-background/70 mb-8">
              Let us help you improve efficiency, accuracy, and growth. Get in touch today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact" className="flex items-center gap-2">
                  Schedule a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-background/40 bg-transparent text-background hover:bg-background/10 hover:text-background" asChild>
                <Link href="mailto:support@praraj.org" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <span className="text-primary-foreground font-heading font-bold text-xl">P</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl tracking-tight">
                  Praraj
                </span>
                <span className="text-xs text-background/60 -mt-1 tracking-wider uppercase">
                  Consulting Services
                </span>
              </div>
            </Link>
            <p className="text-background/70 mb-6 max-w-sm text-sm leading-relaxed">
              Healthcare support services, call center operations, language solutions, 
              and technology consulting designed to help organizations improve efficiency, 
              accuracy, and growth.
            </p>
            <div className="space-y-3">
              <a href="mailto:support@praraj.org" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors text-sm">
                <Mail className="h-5 w-5 text-primary" />
                support@praraj.org
              </a>
              <div className="flex items-center gap-3 text-background/70 text-sm">
                <MapPin className="h-5 w-5 text-primary" />
                Hyderabad, Telangana, India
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
                    className="text-background/70 hover:text-background transition-colors text-sm"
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
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Legal */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/60">
              © {new Date().getFullYear()} Praraj Consulting Services Private Limited. All rights reserved.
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
          </div>
        </div>
      </div>
    </footer>
  )
}
