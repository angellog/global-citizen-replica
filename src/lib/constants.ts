/**
 * Centralized contact info and external links.
 * TODO: Replace all placeholder values with real ones before launch.
 */

export const CONTACT = {
  /** WhatsApp number in international format (no + or spaces) */
  whatsappNumber: "1234567890", // TODO: Replace with actual WhatsApp number
  /** Calendly booking URL */
  calendlyUrl: "https://calendly.com/globalcitizen/strategy-call", // TODO: Replace with actual Calendly URL
  /** Primary contact email */
  email: "info@globalcitizen.com", // TODO: Replace with actual email
  /** Display phone number */
  phoneDisplay: "+1 (234) 567-890", // TODO: Replace with actual phone
  /** Phone number for tel: link */
  phoneHref: "+1234567890", // TODO: Replace with actual phone
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com", // TODO: Add actual profile URL
  twitter: "https://twitter.com", // TODO: Add actual profile URL
  instagram: "https://instagram.com", // TODO: Add actual profile URL
  youtube: "https://youtube.com", // TODO: Add actual profile URL
} as const;

/** Consistent stats used across the site */
export const SITE_STATS = {
  programs: "20+",
  clients: "1,000+",
  countries: "30+",
  successRate: "98%",
  invested: "$300M+",
  netWorth: "$50B+",
  taxSaved: "$30M+",
  yearsExperience: "15+",
} as const;
