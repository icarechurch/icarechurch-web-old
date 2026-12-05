import { Accessibility, Baby, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { useServiceTimes } from "@/domains/service-times/hooks/useServiceTimes";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { expectItems } from "@/shared/constants/expect-items";

const LOADING_CARD_KEYS = ["service-skeleton-1", "service-skeleton-2"];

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
        className="section-padding bg-gradient-to-b from-white to-secondary/20"
        id="expect"
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 font-semibold text-primary text-sm">
                First Time?
              </span>
              <h2 className="mb-4 font-bold font-display text-3xl md:text-4xl">
                What to Expect
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                We want your first visit to feel comfortable and welcoming.
                Here's what you can look forward to.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {expectItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Card
                    className="group relative overflow-hidden border-none bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    key={item.number}
                  >
                    {/* Gradient accent bar */}
                    <div
                      className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${item.gradient}`}
                    />

                    <CardContent className="p-6 md:p-8">
                      <div className="flex items-start gap-4">
                        {/* Icon container */}
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${item.bgGlow} transition-transform duration-300 group-hover:scale-110`}
                        >
                          <Icon
                            className="h-7 w-7"
                            style={{ color: item.iconColor }}
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r ${item.gradient} font-bold text-white text-xs`}
                            >
                              {item.number}
                            </span>
                            <h4 className="font-bold text-lg">{item.title}</h4>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding bg-secondary/30" id="location">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-12">
            <div className="space-y-6 text-center">
              <h2 className="font-bold font-display text-3xl">
                Planning to visit?
              </h2>
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <Link to="/contact#visit-us">
                  <Button
                    className="font-semibold text-lg"
                    size="lg"
                    variant="default"
                  >
                    View Our Location
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="group border-none text-center shadow-md transition-all hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-church-gold/20 transition-transform group-hover:scale-110">
                    <Accessibility className="h-6 w-6 text-church-gold-dark" />
                  </div>
                  <div>
                    <h4 className="mb-2 font-bold text-lg">Accessibility</h4>
                    <p className="text-muted-foreground text-sm">
                      Our facilities are fully wheelchair accessible with
                      designated seating.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="group border-none text-center shadow-md transition-all hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-church-gold/20 transition-transform group-hover:scale-110">
                    <Baby className="h-6 w-6 text-church-gold-dark" />
                  </div>
                  <div>
                    <h4 className="mb-2 font-bold text-lg">Kids Ministry</h4>
                    <p className="text-muted-foreground text-sm">
                      Safe, fun, and engaging spaces for children of all ages
                      during service.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
// Force rebuild
