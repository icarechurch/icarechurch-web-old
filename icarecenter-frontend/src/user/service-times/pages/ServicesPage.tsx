import { Accessibility, Baby, Clock, MapPin, Users } from "lucide-react";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { useServiceTimes } from "@/domains/service-times/hooks/useServiceTimes";
import { Link } from "@/shared/navigation";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { expectItems } from "@/shared/constants/expect-items";

const LOADING_CARD_KEYS = ["service-skeleton-1", "service-skeleton-2"];

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=14.848607,120.312585";

export default function ServicesPage() {
  const { data: serviceTimes, isLoading } = useServiceTimes();
  const { data: churchInfo } = useChurchInfo();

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
              Gather With Us
            </p>
            <h1 className="mb-5 font-bold font-display text-4xl text-church-navy leading-tight tracking-tight md:text-5xl lg:text-6xl">
              <span className="text-church-orange">Service</span> Times
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              We offer multiple opportunities throughout the week to worship,
              learn, and grow together in community.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-border/70 border-t pt-5 text-sm">
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#service-times"
              >
                Service Times
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#expect"
              >
                What to Expect
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#location"
              >
                Location
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="bg-white py-20 md:py-24" id="service-times">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Weekly Schedule
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                When We Meet
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
              Join us in person in {churchInfo?.city || "Olongapo City"} or
              connect with our community throughout the week.
            </p>
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2">
              {LOADING_CARD_KEYS.map((key) => (
                <div
                  className="space-y-4 rounded-lg border border-border/80 bg-white p-7"
                  key={key}
                >
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-7 w-2/3" />
                  <Skeleton className="h-8 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : serviceTimes && serviceTimes.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {serviceTimes.map((service) => (
                <div
                  className="flex flex-col justify-between rounded-lg border border-border/80 bg-white p-7 transition-colors duration-200 hover:border-church-navy/35 md:p-8"
                  key={service.id}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-4 border-border/60 border-b pb-4">
                      <div className="flex items-center gap-2 text-church-orange">
                        <Clock aria-hidden="true" className="h-4 w-4" />
                        <span className="font-semibold text-xs uppercase tracking-[0.12em]">
                          Weekly Gathering
                        </span>
                      </div>
                      {service.audience && (
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                          <Users
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                          <span>{service.audience}</span>
                        </div>
                      )}
                    </div>

                    <h3 className="mb-2 font-semibold font-sans text-church-navy text-xl md:text-2xl">
                      {service.name}
                    </h3>
                    <p className="font-bold font-display text-2xl text-church-orange md:text-3xl">
                      {service.time}
                    </p>
                  </div>

                  {service.description && (
                    <p className="mt-4 text-muted-foreground text-sm leading-relaxed md:text-base">
                      {service.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border/80 bg-church-cream/50 p-10 text-center">
              <p className="font-display font-semibold text-church-navy text-xl">
                Service times are being updated.
              </p>
              <p className="mt-2 text-muted-foreground text-sm">
                Please contact us for this week&apos;s gathering schedule.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* What to Expect */}
      <section
        className="border-border/60 border-y bg-church-cream py-20 md:py-24"
        id="expect"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                First Time?
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                What to Expect
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
              We want your first visit to feel comfortable and welcoming.
              Here&apos;s what you can look forward to.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
            {expectItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  className="flex flex-col justify-between bg-white p-8 transition-colors duration-200 hover:bg-church-cream/50"
                  key={item.number}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-medium text-muted-foreground text-xs uppercase tracking-[0.14em]">
                      Step {item.number}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 text-church-orange"
                      strokeWidth={1.75}
                    />
                  </div>
                  <div>
                    <h4 className="mb-2 font-display font-semibold text-church-navy text-xl">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-white py-20 md:py-24" id="location">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                  Visit Us
                </p>
                <h2 className="mb-3 font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                  Planning to visit?
                </h2>
                {churchInfo?.address ? (
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {churchInfo.address}
                    {churchInfo.city ? `, ${churchInfo.city}` : ""}
                    {churchInfo.state ? `, ${churchInfo.state}` : ""}
                    {churchInfo.zip ? ` ${churchInfo.zip}` : ""}
                  </p>
                ) : (
                  <p className="text-base text-muted-foreground leading-relaxed">
                    We would love to welcome you in person this Sunday in
                    Olongapo City.
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-border/80 bg-church-cream/40 p-6">
                  <Accessibility
                    aria-hidden="true"
                    className="mb-4 h-5 w-5 text-church-orange"
                    strokeWidth={1.75}
                  />
                  <h4 className="mb-1.5 font-display font-semibold text-church-navy text-lg">
                    Accessibility
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Our facilities are fully wheelchair accessible with
                    designated seating.
                  </p>
                </div>

                <div className="rounded-lg border border-border/80 bg-church-cream/40 p-6">
                  <Baby
                    aria-hidden="true"
                    className="mb-4 h-5 w-5 text-church-orange"
                    strokeWidth={1.75}
                  />
                  <h4 className="mb-1.5 font-display font-semibold text-church-navy text-lg">
                    Kids Ministry
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Safe, fun, and engaging spaces for children of all ages
                    during service.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-church-navy p-8 text-white md:p-10 lg:col-span-5">
              <div className="mb-6 flex items-center gap-2 text-church-gold">
                <MapPin aria-hidden="true" className="h-5 w-5" />
                <span className="font-semibold text-xs uppercase tracking-[0.14em]">
                  Find Our Campus
                </span>
              </div>
              <h3 className="mb-3 font-bold font-display text-2xl leading-snug">
                See the campus map and let us know you&apos;re coming.
              </h3>
              <p className="mb-8 text-sm text-white/80 leading-relaxed">
                Free parking is available on-site, and our welcome team will be
                happy to assist you when you arrive.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  asChild
                  className="h-11 rounded-md bg-church-orange px-6 font-medium text-white shadow-none hover:bg-church-orange-dark"
                >
                  <Link to="/contact#visit-us">View Our Location</Link>
                </Button>
                <Button
                  asChild
                  className="h-11 rounded-md border-white/35 bg-white/5 px-6 font-medium text-white shadow-none hover:bg-white hover:text-church-navy"
                  variant="outline"
                >
                  <a
                    href={DIRECTIONS_URL}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
