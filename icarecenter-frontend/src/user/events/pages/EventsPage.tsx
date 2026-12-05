import { format } from "date-fns";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Link } from "@/shared/navigation";
import { useEvents } from "@/domains/events/hooks/useEvents";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";

const LOADING_CARD_KEYS = [
  "event-skeleton-1",
  "event-skeleton-2",
  "event-skeleton-3",
];

export default function EventsPage() {
  const { data: events, isLoading } = useEvents();
  const upcomingEvents = events?.filter((event) => event.status !== "done");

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
              Calendar
            </p>
            <h1 className="mb-5 font-bold font-display text-4xl text-church-navy leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Upcoming <span className="text-church-orange">Events</span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              Stay connected with what&apos;s happening in our church community.
              Join us for special services, fellowship events, and opportunities
              to grow together.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-border/70 border-t pt-5 text-sm">
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#events-list"
              >
                Upcoming Events
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#newsletter"
              >
                Stay Updated
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="bg-white py-20 md:py-24" id="events-list">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Schedule
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                What&apos;s Coming Up
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
              Mark your calendar for upcoming gatherings, outreach days, and
              special church events.
            </p>
          </div>

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {LOADING_CARD_KEYS.map((key) => (
                <div
                  className="overflow-hidden rounded-lg border border-border/80 bg-white"
                  key={key}
                >
                  <Skeleton className="aspect-[16/10] w-full rounded-none" />
                  <div className="space-y-3 p-6">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : upcomingEvents && upcomingEvents.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => {
                const parsedDate = new Date(event.event_date);

                return (
                  <div
                    className="flex h-full flex-col overflow-hidden rounded-lg border border-border/80 bg-white transition-colors duration-200 hover:border-church-navy/35"
                    key={event.id}
                  >
                    {/* Event Image */}
                    <div className="aspect-[16/10] w-full overflow-hidden bg-church-cream">
                      {event.image_url ? (
                        <img
                          alt={event.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={event.image_url}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Calendar
                            aria-hidden="true"
                            className="h-10 w-10 text-church-navy/35"
                            strokeWidth={1.5}
                          />
                        </div>
                      )}
                    </div>

                    {/* Event Details */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="mb-4 flex items-baseline justify-between gap-2 border-border/60 border-b pb-3">
                          <span className="font-bold font-display text-church-orange text-lg">
                            {format(parsedDate, "MMM d")}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {format(parsedDate, "EEEE, yyyy")}
                          </span>
                        </div>

                        <h3 className="mb-2.5 line-clamp-2 font-display font-semibold text-church-navy text-xl leading-snug">
                          {event.title}
                        </h3>

                        {event.description && (
                          <p className="line-clamp-3 text-muted-foreground text-sm leading-relaxed">
                            {event.description}
                          </p>
                        )}
                      </div>

                      {(event.event_time || event.location) && (
                        <div className="mt-5 space-y-1.5 border-border/60 border-t pt-4 text-muted-foreground text-xs">
                          {event.event_time && (
                            <div className="flex items-center gap-2">
                              <Clock
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-church-orange"
                              />
                              <span className="line-clamp-1">
                                {event.event_time}
                              </span>
                            </div>
                          )}
                          {event.location && (
                            <div className="flex items-center gap-2">
                              <MapPin
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-church-orange"
                              />
                              <span className="line-clamp-1">
                                {event.location}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-md py-16 text-center">
              <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-lg border border-border/70 bg-church-cream">
                <Calendar className="h-7 w-7 text-church-navy/60" />
              </div>
              <h3 className="mb-2 font-display font-semibold text-2xl text-church-navy">
                No Upcoming Events
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                There are no events scheduled at this time. Check back soon for
                exciting upcoming events!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stay Updated CTA */}
      <section className="bg-white pb-16 md:pb-20" id="newsletter">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg bg-church-navy p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <h2 className="font-bold font-display text-2xl tracking-tight md:text-3xl">
                Stay Updated
              </h2>
              <p className="mt-2 text-sm text-white/80 leading-relaxed md:text-base">
                Have questions about an upcoming gathering or want to stay in
                the loop with our church family? Reach out or join us online.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 rounded-md bg-church-orange px-6 font-medium text-white shadow-none hover:bg-church-orange-dark"
              >
                <Link to="/contact">Connect With Us</Link>
              </Button>
              <Button
                asChild
                className="h-11 rounded-md border-white/35 bg-white/5 px-6 font-medium text-white shadow-none hover:bg-white hover:text-church-navy"
                variant="outline"
              >
                <Link to="/sermons">Watch Online</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
