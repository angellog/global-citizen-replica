import { Link } from "react-router-dom";
import { Globe, Mail, Phone } from "lucide-react";

const footerLinks = {
  programs: [
    { name: "Citizenship Programs", href: "/#programs" },
    { name: "Residency Programs", href: "/#programs" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/legal" },
    { name: "Terms of Service", href: "/legal" },
    { name: "Disclaimer", href: "/legal" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div className="container-tight py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Globe className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Global Citizen</span>
            </Link>
            <p className="text-hero-foreground/70 text-sm">
              Your trusted partner for citizenship and residency by investment programs worldwide.
            </p>
            <div className="space-y-2">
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

        <div className="mt-12 pt-8 border-t border-hero-foreground/10">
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