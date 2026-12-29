import emailjs from "@emailjs/browser";
import { Loader2, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "../components/Reveal.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { SocialLinks } from "../components/SocialLinks.jsx";
import {
  buildWhatsAppUrl,
  isConfiguredEmail,
  isConfiguredWhatsApp,
  profile,
} from "../data/profile.js";

const initialForm = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return errors;
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const hasRealEmail = isConfiguredEmail(profile.email);
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || profile.whatsapp;
  const whatsappConfigured = isConfiguredWhatsApp(whatsappNumber);
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  const emailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields before sending.");
      return;
    }

    if (!emailJsConfigured) {
      toast.error("Email service is not configured yet", {
        description:
          "Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file to send messages.",
      });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_name: profile.name,
        },
        { publicKey },
      );

      toast.success("Message sent successfully", {
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setForm(initialForm);
      setErrors({});
    } catch {
      toast.error("Failed to send message", {
        description:
          "Please verify your EmailJS configuration and try again.",
      });
    } finally {
      setSending(false);
    }
  };

  const handleWhatsAppSend = () => {
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields before opening WhatsApp.");
      return;
    }

    if (!whatsappConfigured) {
      toast.error("WhatsApp number is not configured yet", {
        description:
          "Set VITE_WHATSAPP_NUMBER in your .env file or update whatsapp in src/data/profile.js (include country code, e.g. 919876543210).",
      });
      return;
    }

    const formattedMessage = [
      `Hello ${profile.name},`,
      "",
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Subject: ${form.subject.trim()}`,
      "",
      form.message.trim(),
    ].join("\n");

    const url = buildWhatsAppUrl(whatsappNumber, formattedMessage);
    window.open(url, "_blank", "noopener,noreferrer");

    toast.message("Opening WhatsApp", {
      description: "Your message is pre-filled and ready to send.",
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="05 / CONTACT"
            headingId="contact-heading"
            title="Let's Build Something Together"
            description="Have an opportunity, project idea, or collaboration in mind? I'd love to hear from you."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-5" delay={0.05}>
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3.5 rounded-lg border border-line bg-surface p-4 sm:gap-4 sm:p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-canvas text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Email
                  </p>
                  {hasRealEmail ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block truncate text-sm font-medium text-ink hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted">
                      {profile.emailPlaceholder}{" "}
                      <span className="text-xs">(set in src/data/profile.js)</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-lg border border-line bg-surface p-4 sm:gap-4 sm:p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-canvas text-accent">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    WhatsApp
                  </p>
                  {whatsappConfigured ? (
                    <a
                      href={buildWhatsAppUrl(
                        whatsappNumber,
                        `Hello ${profile.name}, I'd like to connect regarding an opportunity.`,
                      )}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-1 inline-block text-sm font-medium text-ink hover:text-accent"
                    >
                      Chat on WhatsApp
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-muted">
                      {profile.whatsappPlaceholder}{" "}
                      <span className="text-xs">(set in .env or src/data/profile.js)</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-lg border border-line bg-surface p-4 sm:gap-4 sm:p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-canvas text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">{profile.location}</p>
                </div>
              </div>

              <div className="pt-2">
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  Profiles
                </p>
                <div className="mt-3">
                  <SocialLinks />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-line bg-surface p-5 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-ink">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="field mt-2"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  />
                  {errors.fullName ? (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="field mt-2"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="block text-sm font-medium text-ink">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, project idea, or collaboration"
                  className="field mt-2"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject ? (
                  <p id="subject-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about your project or role..."
                  className="field mt-2 resize-y"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="btn btn-primary w-full sm:w-auto"
                    disabled={sending}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send via WhatsApp
                  </button>
                  <button
                    type="submit"
                    className="btn btn-secondary w-full sm:w-auto"
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send via Email
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
                {!whatsappConfigured || !emailJsConfigured ? (
                  <p className="text-xs text-muted">
                    {!whatsappConfigured && !emailJsConfigured
                      ? "Configure VITE_WHATSAPP_NUMBER or EmailJS env variables to deliver messages."
                      : !whatsappConfigured
                        ? "Set VITE_WHATSAPP_NUMBER (or profile.whatsapp) to enable WhatsApp."
                        : "Set EmailJS env variables to enable direct email delivery."}
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
