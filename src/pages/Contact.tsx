import { Layout } from "@/components/layout/Layout";
import { ContactForm } from "@/components/forms/ContactForm";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import { CalendlyButton } from "@/components/common/CalendlyButton";
import { CONTACT } from "@/lib/constants";

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/12 blur-[120px] animate-float" />
          <div className="absolute bottom-0 -right-1/6 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-float" style={{ animationDelay: "1.5s" }} />
        </div>

        {/* Grid dot overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

        <div className="container-tight relative text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-hero-foreground mb-4 animate-fade-in-up">
            Let's Start Your Journey
          </h1>
          <p className="text-hero-foreground/70 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Book a free consultation with our citizenship experts and discover the best path to global freedom.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container-tight">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
                <p className="text-muted-foreground">
                  Have questions about citizenship or residency programs? Our team is ready to help you navigate your options.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Book a Strategy Call</p>
                    <p className="text-sm text-muted-foreground">Free 30-minute consultation</p>
                  </div>
                </div>
                <CalendlyButton />
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Contact Information</h3>
                <div className="space-y-4">
                  <a 
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border hover:border-primary/50 transition-colors group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">{CONTACT.email}</p>
                    </div>
                  </a>
                  <a 
                    href={`tel:${CONTACT.phoneHref}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border hover:border-primary/50 transition-colors group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground">{CONTACT.phoneDisplay}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-card border">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Office</p>
                      <p className="text-muted-foreground">Dubai, United Arab Emirates</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-success/5 border border-success/20">
                <MessageSquare className="h-5 w-5 text-success" />
                <p className="text-sm">
                  <span className="font-medium">Quick Response:</span>{" "}
                  <span className="text-muted-foreground">We typically respond within 24 hours</span>
                </p>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-card p-8 rounded-2xl shadow-xl border">
                <h2 className="text-xl font-bold mb-2">Send us a message</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Fill out the form below and we'll get back to you shortly.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;