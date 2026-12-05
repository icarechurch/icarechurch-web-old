import { Facebook, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "@/shared/navigation";
import { usePastors } from "@/domains/pastors/hooks/usePastors";
import type { Pastor } from "@/domains/pastors/model/pastors.types";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { CORE_VALUES } from "@/shared/constants/core-values";
import { HistoryGallery } from "@/user/about/components/HistoryGallery";
import { MissionVision } from "@/user/about/components/MissionVision";

export default function About() {
  const { data: pastors } = usePastors();
  const [selectedPastor, setSelectedPastor] = useState<Pastor | null>(null);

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
              Who We Are
            </p>
            <h1 className="mb-5 font-bold font-display text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl">
              <span className="text-church-orange">About</span>{" "}
              <span className="text-black">Our Church</span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              For over 40+ years, I Care Center - Refuge has been a beacon of
              hope in our community.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-border/70 border-t pt-5 text-sm">
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#story"
              >
                Our History
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#mission"
              >
                Mission &amp; Vision
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#values"
              >
                Core Values
              </a>
              {pastors && pastors.length > 0 && (
                <a
                  className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                  href="#pastor"
                >
                  Leadership
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="bg-white py-20 md:py-24" id="story">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Heritage
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                Our History
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
              A collection of moments from the life of I Care Center - Refuge,
              shared with gratitude for the people and community who have
              shaped our journey.
            </p>
          </div>
          <HistoryGallery />
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className="border-border/60 border-y bg-church-cream py-20 md:py-24"
        id="mission"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
              Purpose
            </p>
            <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
              Mission &amp; Vision
            </h2>
          </div>
          <MissionVision />
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 md:py-24" id="values">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                What Guides Us
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                Our Core Values
              </h2>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
              Four commitments that shape how we worship, disciple, and care for
              one another.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value) => (
              <div
                className="flex flex-col justify-between bg-white p-7 transition-colors duration-200 hover:bg-church-cream/60"
                key={value.title}
              >
                <div className="mb-8">
                  <value.icon
                    aria-hidden="true"
                    className="h-5 w-5 text-church-orange"
                    strokeWidth={1.75}
                  />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-church-navy text-xl">
                    {value.title}
                  </h4>
                  {value.desc && (
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                      {value.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pastors */}
      {pastors && pastors.length > 0 && (
        <section
          className="border-border/60 border-t bg-church-cream py-20 md:py-24"
          id="pastor"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
              <div>
                <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                  Leadership
                </p>
                <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                  Meet Our {pastors.length === 1 ? "Pastor" : "Pastors"}
                </h2>
              </div>
              <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
                Our leadership team guides our congregation with compassion and
                dedication, helping us grow in spiritual maturity and community
                service.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastors.map((pastor) => (
                <div
                  className="flex flex-col overflow-hidden rounded-lg border border-border/80 bg-white transition-colors hover:border-church-navy/35"
                  key={pastor.id}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-church-navy">
                    {pastor.image_url ? (
                      <img
                        alt={pastor.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        src={pastor.image_url}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="font-bold font-display text-5xl text-church-gold">
                          {pastor.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div>
                      <h3 className="font-display font-semibold text-church-navy text-xl">
                        {pastor.name}
                      </h3>
                      {pastor.title && (
                        <p className="mt-1 text-church-orange text-sm font-medium">
                          {pastor.title}
                        </p>
                      )}
                    </div>

                    <Button
                      className="w-full rounded-md border-border bg-white text-church-navy hover:bg-church-cream hover:text-church-navy"
                      onClick={() => setSelectedPastor(pastor)}
                      variant="outline"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg bg-church-navy p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <h2 className="font-bold font-display text-2xl tracking-tight md:text-3xl">
                Experience a Sunday gathering with us.
              </h2>
              <p className="mt-2 text-sm text-white/80 md:text-base">
                Find service times, directions, and what to expect on your
                first visit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 rounded-md bg-church-orange px-6 font-medium text-white shadow-none hover:bg-church-orange-dark"
              >
                <Link to="/services">Service Times</Link>
              </Button>
              <Button
                asChild
                className="h-11 rounded-md border-white/35 bg-white/5 px-6 font-medium text-white shadow-none hover:bg-white hover:text-church-navy"
                variant="outline"
              >
                <Link to="/contact">Plan Your Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pastor Details Modal */}
      <Dialog
        onOpenChange={(open) => !open && setSelectedPastor(null)}
        open={Boolean(selectedPastor)}
      >
        <DialogContent className="max-w-md border-border/80">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-church-navy">
              {selectedPastor?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedPastor && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-church-navy">
                  {selectedPastor.image_url ? (
                    <img
                      alt={selectedPastor.name}
                      className="h-full w-full object-cover"
                      src={selectedPastor.image_url}
                    />
                  ) : (
                    <span className="font-bold font-display text-3xl text-church-gold">
                      {selectedPastor.name.charAt(0)}
                    </span>
                  )}
                </div>
                {selectedPastor.title && (
                  <p className="font-medium text-church-orange text-sm">
                    {selectedPastor.title}
                  </p>
                )}
              </div>

              {selectedPastor.bio && (
                <div className="space-y-2 border-border/70 border-t pt-4">
                  <h4 className="font-semibold text-church-navy text-sm">
                    About
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedPastor.bio}
                  </p>
                </div>
              )}

              {(selectedPastor.phone ||
                selectedPastor.email ||
                selectedPastor.facebook_url) && (
                <div className="space-y-3 border-border/70 border-t pt-4">
                  {selectedPastor.phone && (
                    <a
                      className="flex items-center gap-3 text-muted-foreground text-sm transition-colors hover:text-foreground"
                      href={`tel:${selectedPastor.phone}`}
                    >
                      <Phone className="h-4 w-4 text-church-orange" />
                      <span>{selectedPastor.phone}</span>
                    </a>
                  )}
                  {selectedPastor.email && (
                    <a
                      className="flex items-center gap-3 text-muted-foreground text-sm transition-colors hover:text-foreground"
                      href={`mailto:${selectedPastor.email}`}
                    >
                      <Mail className="h-4 w-4 text-church-orange" />
                      <span>{selectedPastor.email}</span>
                    </a>
                  )}
                  {selectedPastor.facebook_url && (
                    <a
                      className="flex items-center gap-3 text-muted-foreground text-sm transition-colors hover:text-foreground"
                      href={selectedPastor.facebook_url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Facebook className="h-4 w-4 text-church-orange" />
                      <span>Facebook Profile</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
