import { Car, Clock, Mail, MapPin, Phone } from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { contactApi } from "@/domains/contact/api/contact.api";
import type { ContactMessageInput } from "@/domains/contact/model/contact.types";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { cn } from "@/shared/lib/utils";
import { Map as ChurchMap } from "@/user/contact/components/Map";

const EMPTY_FORM_DATA: ContactMessageInput = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=14.848607,120.312585";

export default function Contact() {
  const { data: churchInfo } = useChurchInfo();
  const [formData, setFormData] = useState<ContactMessageInput>(EMPTY_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage("");
    setIsError(false);

    try {
      await contactApi.sendMessage(formData);
      const successMessage =
        "Thank you for your message! We will get back to you soon.";
      setFormData(EMPTY_FORM_DATA);
      setFormMessage(successMessage);
      toast.success(successMessage);
    } catch {
      const errorMessage = "Unable to send your message right now.";
      setIsError(true);
      setFormMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section
        className="border-border/70 border-b bg-church-cream py-16 md:py-24"
        id="hero"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
              Connect
            </p>
            <h1 className="mb-5 font-bold font-display text-4xl text-church-navy leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Get In <span className="text-church-orange">Touch</span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              We&apos;re here to help and would love to connect with you. Reach
              out with questions, prayer requests, or just to say hello.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-border/70 border-t pt-5 text-sm">
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#contact-info"
              >
                Contact Info
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#visit-us"
              >
                Visit Us
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#contact-form"
              >
                Send a Message
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info, Visit Us & Form */}
      <section className="bg-white py-16 md:py-24" id="contact-info">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Contact Info & Visit Us */}
            <div className="space-y-8 lg:col-span-5">
              {/* Contact Information */}
              <div className="rounded-lg border border-border/80 bg-white p-7">
                <h2 className="mb-6 font-bold font-display text-2xl text-church-navy">
                  Contact Information
                </h2>

                <div className="divide-y divide-border/70">
                  {churchInfo?.phone && (
                    <div className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <Phone
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-church-orange"
                        strokeWidth={1.75}
                      />
                      <div>
                        <h4 className="font-semibold text-church-navy text-sm">
                          Phone
                        </h4>
                        <a
                          className="mt-0.5 block text-foreground transition-colors hover:text-church-orange"
                          href={`tel:${churchInfo.phone.replace(/\s+/g, "")}`}
                        >
                          {churchInfo.phone}
                        </a>
                        <p className="mt-0.5 text-muted-foreground text-xs">
                          Call us anytime
                        </p>
                      </div>
                    </div>
                  )}

                  {churchInfo?.email && (
                    <div className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <Mail
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-church-orange"
                        strokeWidth={1.75}
                      />
                      <div>
                        <h4 className="font-semibold text-church-navy text-sm">
                          Email
                        </h4>
                        <a
                          className="mt-0.5 block text-foreground transition-colors hover:text-church-orange"
                          href={`mailto:${churchInfo.email}`}
                        >
                          {churchInfo.email}
                        </a>
                        <p className="mt-0.5 text-muted-foreground text-xs">
                          We&apos;d love to hear from you
                        </p>
                      </div>
                    </div>
                  )}

                  {churchInfo?.office_hours && (
                    <div className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <Clock
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-church-orange"
                        strokeWidth={1.75}
                      />
                      <div>
                        <h4 className="font-semibold text-church-navy text-sm">
                          Office Hours
                        </h4>
                        <p className="mt-0.5 whitespace-pre-line text-muted-foreground text-sm leading-relaxed">
                          {churchInfo.office_hours}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Visit Us */}
              <div
                className="overflow-hidden rounded-lg border border-border/80 bg-white"
                id="visit-us"
              >
                <div className="space-y-4 p-7">
                  <h2 className="font-bold font-display text-2xl text-church-navy">
                    Visit Us
                  </h2>

                  {churchInfo?.address && (
                    <div className="flex items-start gap-3.5">
                      <MapPin
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-church-orange"
                        strokeWidth={1.75}
                      />
                      <div className="text-sm leading-relaxed">
                        <p className="font-medium text-church-navy">
                          {churchInfo.address}
                        </p>
                        <p className="text-muted-foreground">
                          {churchInfo.city}, {churchInfo.state} {churchInfo.zip}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 rounded-md border border-border/70 bg-church-cream/60 px-4 py-3">
                    <Car
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-church-orange"
                    />
                    <div>
                      <p className="font-medium text-church-navy text-sm">
                        Free Parking Available
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Ample parking space for all visitors
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-border/70 border-y">
                  <ChurchMap
                    address="2057 Jose Abad Santos Avenue, Brgy. Old Cabalan, Olongapo City, Zambales 2200"
                    className="rounded-none"
                    latitude={14.848_607}
                    longitude={120.312_585}
                  />
                </div>

                <div className="p-5">
                  <Button
                    asChild
                    className="h-11 w-full rounded-md bg-church-navy font-medium text-white shadow-none hover:bg-church-navy/90"
                  >
                    <a
                      href={DIRECTIONS_URL}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Get Directions</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7" id="contact-form">
              <div className="rounded-lg border border-border/80 bg-white p-7 md:p-10">
                <div className="mb-8 border-border/70 border-b pb-5">
                  <h2 className="font-bold font-display text-2xl text-church-navy md:text-3xl">
                    Send us a Message
                  </h2>
                  <p className="mt-1.5 text-muted-foreground text-sm">
                    Have a question or prayer request? Fill out the form below
                    and our team will respond soon.
                  </p>
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block font-medium text-church-navy text-sm"
                        htmlFor="firstName"
                      >
                        First Name
                      </label>
                      <Input
                        id="firstName"
                        name="firstName"
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            firstName: event.target.value,
                          }))
                        }
                        required
                        value={formData.firstName}
                      />
                    </div>
                    <div>
                      <label
                        className="mb-1.5 block font-medium text-church-navy text-sm"
                        htmlFor="lastName"
                      >
                        Last Name
                      </label>
                      <Input
                        id="lastName"
                        name="lastName"
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            lastName: event.target.value,
                          }))
                        }
                        required
                        value={formData.lastName}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block font-medium text-church-navy text-sm"
                        htmlFor="email"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            email: event.target.value,
                          }))
                        }
                        required
                        type="email"
                        value={formData.email}
                      />
                    </div>
                    <div>
                      <label
                        className="mb-1.5 block font-medium text-church-navy text-sm"
                        htmlFor="phone"
                      >
                        Phone (Optional)
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            phone: event.target.value,
                          }))
                        }
                        type="tel"
                        value={formData.phone}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="mb-1.5 block font-medium text-church-navy text-sm"
                      htmlFor="subject"
                    >
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      onChange={(event) =>
                        setFormData((current) => ({
                          ...current,
                          subject: event.target.value,
                        }))
                      }
                      required
                      value={formData.subject}
                    />
                  </div>

                  <div>
                    <label
                      className="mb-1.5 block font-medium text-church-navy text-sm"
                      htmlFor="message"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      onChange={(event) =>
                        setFormData((current) => ({
                          ...current,
                          message: event.target.value,
                        }))
                      }
                      required
                      rows={6}
                      value={formData.message}
                    />
                  </div>

                  <div aria-hidden="true" className="absolute -left-[9999px]">
                    <label htmlFor="website">Website</label>
                    <Input
                      autoComplete="off"
                      id="website"
                      name="website"
                      onChange={(event) =>
                        setFormData((current) => ({
                          ...current,
                          website: event.target.value,
                        }))
                      }
                      tabIndex={-1}
                      value={formData.website}
                    />
                  </div>

                  {formMessage && (
                    <p
                      aria-live="polite"
                      className={cn(
                        "rounded-md border px-4 py-3 text-sm",
                        isError
                          ? "border-destructive/40 bg-destructive/5 text-destructive"
                          : "border-emerald-600/30 bg-emerald-50 text-emerald-800"
                      )}
                      role="status"
                    >
                      {formMessage}
                    </p>
                  )}

                  <Button
                    className="h-11 w-full rounded-md bg-church-navy font-medium text-white shadow-none hover:bg-church-navy/90 sm:w-auto sm:px-8"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
