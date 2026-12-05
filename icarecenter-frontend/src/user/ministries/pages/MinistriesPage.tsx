import { Users } from "lucide-react";
import { useMinistries } from "@/domains/ministries/hooks/useMinistries";
import { Link } from "@/shared/navigation";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { MinistryCard } from "@/user/ministries/components/MinistryCard";

const LOADING_CARD_KEYS = [
  "ministry-skeleton-1",
  "ministry-skeleton-2",
  "ministry-skeleton-3",
];

export default function Ministries() {
  const { data: ministries, isLoading } = useMinistries();

  const churchMinistries =
    ministries?.filter((m) => m.category === "ministry" || !m.category) || [];
  const outreaches = ministries?.filter((m) => m.category === "outreach") || [];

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
              Our <span className="text-church-orange">Ministries</span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              Discover the many ways you can connect, serve, and grow in your
              faith journey with us.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-border/70 border-t pt-5 text-sm">
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#church-ministries"
              >
                Church Ministries
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#outreaches"
              >
                Outreaches
              </a>
              <a
                className="font-medium text-foreground/80 transition-colors hover:text-church-orange"
                href="#get-involved"
              >
                Get Involved
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Ministries List */}
      <div id="ministries-list">
        {isLoading ? (
          <section className="bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {LOADING_CARD_KEYS.map((key) => (
                  <div
                    className="overflow-hidden rounded-lg border border-border/80 bg-white"
                    key={key}
                  >
                    <Skeleton className="aspect-[16/10] w-full rounded-none" />
                    <div className="space-y-3 p-6">
                      <Skeleton className="h-6 w-2/3" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-4/5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : ministries && ministries.length > 0 ? (
          <>
            {/* Church Ministries Section */}
            <section className="bg-white py-20 md:py-24" id="church-ministries">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
                  <div>
                    <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                      Inside the Church
                    </p>
                    <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                      Church Ministries
                    </h2>
                  </div>
                  <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
                    Find a fellowship group or ministry team where you can grow
                    and serve alongside others.
                  </p>
                </div>

                {churchMinistries.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {churchMinistries.map((ministry) => (
                      <MinistryCard key={ministry.id} ministry={ministry} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg border border-border/80 bg-church-cream/40 p-10 text-center text-muted-foreground">
                    No ministries found.
                  </div>
                )}
              </div>
            </section>

            {/* Outreaches Section */}
            <section
              className="border-border/60 border-y bg-church-cream py-20 md:py-24"
              id="outreaches"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col justify-between gap-4 border-border/80 border-b pb-8 md:flex-row md:items-end">
                  <div>
                    <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                      Serving Beyond
                    </p>
                    <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
                      Outreaches
                    </h2>
                  </div>
                  <p className="max-w-md text-muted-foreground text-sm leading-relaxed md:text-base">
                    Extending Christ&apos;s love through local compassion and
                    community outreach.
                  </p>
                </div>

                {outreaches.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {outreaches.map((ministry) => (
                      <MinistryCard key={ministry.id} ministry={ministry} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg border border-border/80 bg-white p-10 text-center text-muted-foreground">
                    No outreaches found.
                  </div>
                )}
              </div>
            </section>
          </>
        ) : (
          <section className="bg-white py-20 md:py-24">
            <div className="mx-auto max-w-md px-4 text-center">
              <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-lg border border-border/70 bg-church-cream">
                <Users className="h-7 w-7 text-church-navy/60" />
              </div>
              <h2 className="font-display font-semibold text-2xl text-church-navy">
                Ministries Coming Soon
              </h2>
              <p className="mt-2 text-muted-foreground text-sm">
                No ministries listed yet. Check back soon!
              </p>
            </div>
          </section>
        )}
      </div>

      {/* Get Involved CTA */}
      <section className="bg-white py-16 md:py-20" id="get-involved">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg bg-church-navy p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <h2 className="font-bold font-display text-2xl tracking-tight md:text-3xl">
                Get Involved
              </h2>
              <p className="mt-2 text-sm text-white/80 leading-relaxed md:text-base">
                Interested in joining a ministry or starting a new one?
                We&apos;d love to hear from you and help you find your place to
                serve.
              </p>
            </div>
            <Button
              asChild
              className="h-11 shrink-0 rounded-md bg-church-orange px-6 font-medium text-white shadow-none hover:bg-church-orange-dark"
              size="lg"
            >
              <Link to="/contact#hero">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
