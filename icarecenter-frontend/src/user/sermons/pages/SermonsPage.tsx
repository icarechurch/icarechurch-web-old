import { format } from "date-fns";
import { BookOpen, Calendar, Clock, Music, Play, Video } from "lucide-react";
import { YouTubeLivestream } from "@/user/sermons/components/YouTubeLivestream";
import { Layout } from "@/shared/components/layout/Layout";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { useSermons } from "@/domains/sermons/hooks/useSermons";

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
      <section className="bg-background py-20" id="sermons-list">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="py-12 text-center text-muted-foreground">
              Loading sermons...
            </div>
          ) : sermons && sermons.length > 0 ? (
            <div className="mx-auto grid max-w-4xl gap-8">
              {sermons.map((sermon) => (
                <Card
                  className="overflow-hidden transition-shadow hover:shadow-lg"
                  key={sermon.id}
                >
                  <div className="md:flex">
                    {/* Thumbnail */}
                    <div className="md:w-1/3">
                      {sermon.thumbnail_url ? (
                        <div className="relative h-48 md:h-full">
                          <img
                            alt={sermon.title}
                            className="h-full w-full object-cover"
                            src={sermon.thumbnail_url}
                          />
                          {sermon.video_url && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="rounded-full bg-black/50 p-3 backdrop-blur-sm">
                                <Play className="h-6 w-6 text-white" />
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-church-navy to-church-teal md:h-full">
                          <BookOpen className="h-12 w-12 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 md:w-2/3">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-church-gold">
                          <Calendar className="h-4 w-4" />
                          <span className="font-medium text-sm">
                            {format(
                              new Date(sermon.sermon_date),
                              "MMMM d, yyyy"
                            )}
                          </span>
                        </div>
                        {sermon.is_featured && (
                          <Badge
                            className="bg-church-gold text-church-navy"
                            variant="default"
                          >
                            Featured
                          </Badge>
                        )}
                      </div>

                      <h2 className="mb-3 font-bold font-sans text-foreground text-xl md:text-2xl">
                        {sermon.title}
                      </h2>

                      <div className="mb-3 flex flex-wrap gap-4 text-muted-foreground text-sm">
                        <div className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          <span>{sermon.speaker}</span>
                        </div>
                        {sermon.duration_minutes && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{sermon.duration_minutes} min</span>
                          </div>
                        )}
                        {sermon.scripture_reference && (
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            <span>{sermon.scripture_reference}</span>
                          </div>
                        )}
                      </div>

                      {sermon.series_name && (
                        <Badge className="mb-3" variant="outline">
                          {sermon.series_name}
                        </Badge>
                      )}

                      {sermon.description && (
                        <p className="mb-4 line-clamp-2 text-muted-foreground">
                          {sermon.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-3">
                        {sermon.video_url && (
                          <Button
                            asChild
                            className="bg-church-gold text-black hover:bg-church-gold/90"
                          >
                            <a
                              href={sermon.video_url}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              <Video className="mr-2 h-4 w-4" />
                              Watch Video
                            </a>
                          </Button>
                        )}
                        {sermon.audio_url && (
                          <Button asChild variant="outline">
                            <a
                              href={sermon.audio_url}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              <Music className="mr-2 h-4 w-4" />
                              Listen Audio
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <BookOpen className="mx-auto mb-6 h-16 w-16 text-muted-foreground" />
              <h2 className="mb-4 font-bold font-display text-2xl">
                No Sermons Available
              </h2>
              <p className="mx-auto max-w-md text-muted-foreground">
                We're working on adding sermon content. Please check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Sermons;
