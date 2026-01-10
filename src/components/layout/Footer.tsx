import { Link } from "react-router-dom";
import { Globe, Mail, Phone, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import { Newsletter } from "@/components/home/Newsletter";

const footerLinks = {
  programs: [
    { name: "Citizenship Programs", href: "/programs?category=citizenship" },
    { name: "Residency Programs", href: "/programs?category=residency" },
    { name: "Program Finder Quiz", href: "/quiz" },
    { name: "Compare Programs", href: "/programs" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/legal" },
    { name: "Terms of Service", href: "/legal" },
    { name: "Disclaimer", href: "/legal" },
    { name: "Cookie Policy", href: "/legal" },
  ],
};

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { name: "Twitter", href: "https://twitter.com", icon: Twitter },
  { name: "Instagram", href: "https://instagram.com", icon: Instagram },
  { name: "YouTube", href: "https://youtube.com", icon: Youtube },
];

export function Footer() {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div className="container-tight py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <Globe className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Global Citizen</span>
            </Link>
            <p className="text-hero-foreground/70 text-sm">
              Your trusted partner for citizenship and residency by investment programs worldwide. 
              Protecting wealth and expanding freedom since 2009.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-3">
              <p className="font-medium text-sm">Subscribe to our newsletter</p>
              <Newsletter />
            </div>

            {/* Contact Info */}
            <div className="space-y-2 pt-4">
              <a
                href="mailto:info@globalcitizen.com"
                className="flex items-center gap-2 text-sm text-hero-foreground/70 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@globalcitizen.com
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-2 text-sm text-hero-foreground/70 hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                +1 (234) 567-890
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-hero-foreground/5 hover:bg-hero-foreground/10 hover:text-primary transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold mb-4">Programs</h3>
            <ul className="space-y-2">
              {footerLinks.programs.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-hero-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-hero-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-hero-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-hero-foreground/10">
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <div className="flex items-center gap-2 text-hero-foreground/40">
              <div className="w-10 h-10 rounded bg-hero-foreground/10 flex items-center justify-center text-xs font-bold">
                SSL
              </div>
              <span className="text-xs">Secure Connection</span>
            </div>
            <div className="flex items-center gap-2 text-hero-foreground/40">
              <div className="w-10 h-10 rounded bg-hero-foreground/10 flex items-center justify-center text-xs font-bold">
                GDPR
              </div>
              <span className="text-xs">Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-hero-foreground/40">
              <div className="w-10 h-10 rounded bg-hero-foreground/10 flex items-center justify-center text-xs font-bold">
                ISO
              </div>
              <span className="text-xs">Certified</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-hero-foreground/50">
              © {new Date().getFullYear()} Global Citizen. All rights reserved.
            </p>
            <Link
              to="/admin"
              className="text-xs text-hero-foreground/30 hover:text-hero-foreground/50 transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
