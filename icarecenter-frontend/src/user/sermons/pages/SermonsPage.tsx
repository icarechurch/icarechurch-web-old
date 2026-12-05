import { format } from "date-fns";
import {
  BookOpen,
  Calendar,
  Clock,
  Music,
  Play,
  User,
  Video,
} from "lucide-react";
import { useSermons } from "@/domains/sermons/hooks/useSermons";
import { Layout } from "@/shared/components/layout/Layout";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { YouTubeLivestream } from "@/user/sermons/components/YouTubeLivestream";

const LOADING_SERMON_KEYS = ["sermon-skeleton-1", "sermon-skeleton-2"];

const Sermons = () => {
  const { data: sermons, isLoading } = useSermons();

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="border-border/70 border-b bg-church-cream py-16 md:py-24"
        id="hero"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
              Watch &amp; Listen
            </p>
            <h1 className="mb-5 font-bold font-display text-4xl text-church-navy leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Sermons &amp;{" "}
              <span className="text-church-orange">Messages</span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              Listen to God&apos;s Word as we dive deep into Scripture and
              discover how it applies to our daily lives.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-border/70 border-t pt-5 text-sm">
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#livestream"
              >
                Watch Live
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#sermons-list"
              >
                Latest Sermons
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Livestream Section */}
      <section
        className="border-border/60 border-b bg-white py-16 md:py-20"
        id="livestream"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 border-border/80 border-b pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Livestream
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                Watch <span className="text-church-orange">Live</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-sm md:text-base">
              Join us live on YouTube for our services and special events.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-border/80 bg-church-navy">
            <YouTubeLivestream />
          </div>

          <p className="mt-4 text-muted-foreground text-sm">
            Can&apos;t see the live stream?{" "}
            <a
              className="font-medium text-church-orange underline-offset-4 hover:underline"
              href="https://www.youtube.com/@ICareCenter-media"
              rel="noopener noreferrer"
              target="_blank"
            >
              Visit our YouTube channel
            </a>
          </p>
        </div>
      </section>

      {/* Sermons Section */}
      <section className="bg-church-cream py-20 md:py-24" id="sermons-list">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Message Archive
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                Latest Sermons
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
              Catch up on recent teachings, sermon series, and Sunday messages.
            </p>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {LOADING_SERMON_KEYS.map((key) => (
                <div
                  className="grid overflow-hidden rounded-lg border border-border/80 bg-white md:grid-cols-12"
                  key={key}
                >
                  <Skeleton className="aspect-video w-full rounded-none md:col-span-4 md:h-full" />
                  <div className="space-y-3 p-6 md:col-span-8 md:p-8">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-7 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-10 w-36" />
                  </div>
                </div>
              ))}
            </div>
          ) : sermons && sermons.length > 0 ? (
            <div className="space-y-6">
              {sermons.map((sermon) => (
                <article
                  className="grid overflow-hidden rounded-lg border border-border/80 bg-white transition-colors duration-200 hover:border-church-navy/35 md:grid-cols-12"
                  key={sermon.id}
                >
                  {/* Thumbnail */}
                  <div className="bg-church-navy md:col-span-4">
                    {sermon.thumbnail_url ? (
                      <div className="relative aspect-video h-full w-full overflow-hidden">
                        <img
                          alt={sermon.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={sermon.thumbnail_url}
                        />
                        {sermon.video_url && (
                          <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-church-navy/90 text-white">
                            <Play aria-hidden="true" className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex aspect-video h-full w-full items-center justify-center bg-church-navy">
                        <BookOpen
                          aria-hidden="true"
                          className="h-10 w-10 text-church-gold/75"
                          strokeWidth={1.5}
                        />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between p-6 md:col-span-8 md:p-8">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-church-orange text-xs uppercase tracking-[0.12em]">
                          <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                          <span className="font-semibold">
                            {format(
                              new Date(sermon.sermon_date),
                              "MMMM d, yyyy"
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {sermon.series_name && (
                            <Badge
                              className="rounded-sm border-border font-normal text-muted-foreground"
                              variant="outline"
                            >
                              {sermon.series_name}
                            </Badge>
                          )}
                          {sermon.is_featured && (
                            <Badge className="rounded-sm bg-church-navy font-medium text-church-gold hover:bg-church-navy">
                              Featured
                            </Badge>
                          )}
                        </div>
                      </div>

                      <h3 className="mb-3 font-bold font-display text-2xl text-church-navy leading-snug">
                        {sermon.title}
                      </h3>

                      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground text-xs sm:text-sm">
                        <div className="flex items-center gap-1.5">
                          <User
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-church-orange"
                          />
                          <span>{sermon.speaker}</span>
                        </div>
                        {sermon.duration_minutes && (
                          <div className="flex items-center gap-1.5">
                            <Clock
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-church-orange"
                            />
                            <span>{sermon.duration_minutes} min</span>
                          </div>
                        )}
                        {sermon.scripture_reference && (
                          <div className="flex items-center gap-1.5">
                            <BookOpen
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-church-orange"
                            />
                            <span>{sermon.scripture_reference}</span>
                          </div>
                        )}
                      </div>

                      {sermon.description && (
                        <p className="mb-6 line-clamp-2 text-muted-foreground text-sm leading-relaxed">
                          {sermon.description}
                        </p>
                      )}
                    </div>

                    {(sermon.video_url || sermon.audio_url) && (
                      <div className="flex flex-wrap gap-3 border-border/60 border-t pt-4">
                        {sermon.video_url && (
                          <Button
                            asChild
                            className="h-10 rounded-md bg-church-navy px-5 font-medium text-white shadow-none hover:bg-church-navy/90"
                          >
                            <a
                              href={sermon.video_url}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              <Video className="h-4 w-4" />
                              <span>Watch Video</span>
                            </a>
                          </Button>
                        )}
                        {sermon.audio_url && (
                          <Button
                            asChild
                            className="h-10 rounded-md border-border px-5 font-medium hover:bg-church-cream"
                            variant="outline"
                          >
                            <a
                              href={sermon.audio_url}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              <Music className="h-4 w-4" />
                              <span>Listen Audio</span>
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-md py-16 text-center">
              <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-lg border border-border/70 bg-white">
                <BookOpen className="h-7 w-7 text-church-navy/60" />
              </div>
              <h3 className="mb-2 font-display font-semibold text-2xl text-church-navy">
                No Sermons Available
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We&apos;re working on adding sermon content. Please check back
                soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Sermons;
