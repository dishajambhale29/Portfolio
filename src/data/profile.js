/**
 * Personal links live here so the interface stays free of hardcoded URLs.
 * Leave a value empty until you have the real address. The site will say
 * the link is not set yet instead of opening a fake page.
 */
export const profile = {
  name: "Disha",
  initials: "D",
  role: "Full Stack Java Developer",
  location: "Mumbai, India",
  availability: "Available for opportunities",
  email: "dishajambhale29@gmail.com",
  emailPlaceholder: "hello@example.com",
  whatsapp: "8652315259",
  whatsappPlaceholder: "+91 xxxxxxxxxx",
  github: "https://github.com/dishajambhale29",
  linkedin: "https://www.linkedin.com/in/disha-jambhale",
  resume: "/Disha Resume.pdf",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export function isConfiguredUrl(url) {
  if (!url || typeof url !== "string") return false;
  const value = url.trim();
  if (!value || /your[-_]?username|example\.com|placeholder|YOUR_/i.test(value)) {
    return false;
  }

  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isConfiguredEmail(email) {
  if (!email || typeof email !== "string") return false;
  const value = email.trim();
  if (!value || /example\.com|your-email|placeholder|YOUR_/i.test(value)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function normalizeWhatsAppNumber(number) {
  if (!number || typeof number !== "string") return "";
  return number.replace(/\D/g, "");
}

export function isConfiguredWhatsApp(number) {
  if (!number || typeof number !== "string") return false;
  if (/x|placeholder|YOUR_/i.test(number)) return false;
  const digits = normalizeWhatsAppNumber(number);
  return digits.length >= 8 && digits.length <= 15;
}

export function buildWhatsAppUrl(number, message = "") {
  const digits = normalizeWhatsAppNumber(number);
  if (!digits) return "";
  const query = message.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
  return `https://wa.me/${digits}${query}`;
}
