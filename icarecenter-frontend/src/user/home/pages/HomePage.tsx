import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Link } from "@/shared/navigation";
import { createChurchStructuredData } from "@/shared/seo/organization-structured-data";
import { EventPopup } from "@/user/home/components/EventPopup";
import { CareGrid } from "@/user/ministries/components/CareGrid";

const HERO_BACKGROUND_IMAGES = [
  {
    alt: "Worship leader singing during church service",
    objectPositionClass: "object-[65%_center]",
    src: "/hero-worship-1.jpg",
  },
  {
    alt: "Congregant raising hands in worship",
    objectPositionClass: "object-[42%_center]",
    src: "/hero-worship-2.jpg",
  },
] as const;

const HERO_QUICK_LINKS = [
  { label: "About Our Church", to: "/about" },
  { label: "Service Times", to: "/services" },
  { label: "Plan Your Visit", to: "/contact" },
] as const;

const HERO_IMAGE_ROTATION_MS = 60_000;

const Index = () => {
  const { data: churchInfo } = useChurchInfo();
  const [activeHeroImageIndex, setActiveHeroImageIndex] = useState(0);

  useEffect(() => {
    const rotationTimer = setInterval(() => {
      setActiveHeroImageIndex(
        (currentIndex) => (currentIndex + 1) % HERO_BACKGROUND_IMAGES.length
      );
    }, HERO_IMAGE_ROTATION_MS);

    return () => clearInterval(rotationTimer);
  }, []);

  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout hideNavbarUntilSection="about">
      <script type="application/ld+json">
        {JSON.stringify(createChurchStructuredData(churchInfo ?? null))}
      </script>
      <EventPopup />

      {/* Hero */}
      <section
        className="relative flex min-h-svh flex-col justify-between bg-gradient-to-br from-[#2B1B40] via-[#483060] to-[#604880]"
        id="hero"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {HERO_BACKGROUND_IMAGES.map((image, index) => {
            const isActive = index === activeHeroImageIndex;
            return (
              <img
                alt={image.alt}
                className={`absolute inset-0 h-full w-full object-cover ${image.objectPositionClass} transition-opacity duration-1000 motion-reduce:transition-none ${
                  isActive ? "opacity-45" : "opacity-0"
                }`}
                data-hero-active={isActive ? "true" : "false"}
                decoding="async"
                key={image.src}
                loading="eager"
                src={image.src}
              />
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#26173B]/85 via-[#483060]/50 to-[#584078]/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-church-navy/85 via-transparent to-[#26173B]/35" />

        <div className="relative z-10 mx-auto flex w-full max-w-[92rem] flex-1 flex-col justify-between px-4 pt-12 pb-6 sm:px-6 sm:pt-20 sm:pb-8 lg:px-8">
          <div className="my-auto max-w-lg py-8 sm:py-12 lg:max-w-[33rem]">
            <h1 className="mb-6 font-bold font-display text-4xl text-white leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]">
              Welcome to
              <br />
              <span className="text-church-gold">
                I Care Center - The Refuge Church
              </span>
            </h1>

            <p className="mb-9 max-w-md text-lg text-white/90 leading-relaxed md:text-xl">
              A Christ-centered church family in{" "}
              {churchInfo?.city || "Olongapo City"} where people worship, grow,
              and serve together.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-11 rounded-md bg-church-orange px-6 font-medium text-white shadow-none transition-colors hover:bg-church-orange-dark"
                size="lg"
              >
                <Link to="/services">Join Us This Sunday</Link>
              </Button>
              <Button
                asChild
                className="h-11 rounded-md border border-white/50 bg-white/10 px-6 font-medium text-white shadow-none transition-colors hover:bg-white hover:text-church-navy"
                size="lg"
                variant="outline"
              >
                <Link to="/sermons">Watch Online</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 border-white/15 border-t pt-3 text-white/80 text-xs sm:flex-row sm:items-center sm:gap-4 sm:pt-5 sm:text-sm">
            <nav
              aria-label="Hero quick links"
              className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:justify-start sm:gap-x-6 sm:gap-y-2"
            >
              {HERO_QUICK_LINKS.map((link) => (
                <Link
                  className="inline-flex min-h-9 items-center whitespace-nowrap transition-colors hover:text-white active:text-white sm:min-h-0"
                  key={link.to}
                  to={link.to}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              className="inline-flex min-h-9 items-center gap-2 self-start text-sm text-white/80 transition-colors hover:text-white active:text-white sm:min-h-0 sm:self-auto"
              onClick={handleScrollToAbout}
              type="button"
            >
              <span>Explore our story</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-church-cream py-20 md:py-28" id="about">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-3 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                About Our Church
              </p>
              <h2 className="mb-6 font-bold font-display text-3xl text-church-navy leading-tight tracking-tight md:text-4xl lg:text-[2.65rem]">
                A place of acceptance, peace, and joy.
              </h2>
              <p className="mb-8 max-w-prose text-base text-muted-foreground leading-relaxed md:text-lg">
                I Care Center welcomes everyone seeking God&apos;s love. We are
                a place of acceptance, peace, and joy in Olongapo City where
                people of different ages and backgrounds worship and serve
                together. Join us as we grow in faith and follow Jesus as one
                family.
              </p>
              <Button
                asChild
                className="h-11 rounded-md bg-church-navy px-6 font-medium text-white shadow-none transition-colors hover:bg-church-navy/90"
              >
                <Link to="/about">Explore Our History</Link>
              </Button>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-border/70 bg-white shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    alt="Church community worshiping together"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    src="/during worship 2.jpeg"
                  />
                </div>
                <div className="flex flex-col justify-between gap-2 border-border/60 border-t px-6 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display font-semibold text-church-navy text-lg">
                      {churchInfo?.pastor_name || "Pastor"}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Senior Pastor
                    </p>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {churchInfo?.city || "Olongapo City"} · Over 40 Years of
                    Ministry
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C.A.R.E. Pathway */}
      <section className="bg-white py-20 md:py-28" id="care">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 border-border/80 border-b pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Your Journey With Us
              </p>
              <h2 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl lg:text-5xl">
                Our C.A.R.E. Pathway
              </h2>
            </div>
            <p className="max-w-md text-base text-muted-foreground leading-relaxed">
              A simple path to help you grow spiritually and find your place in
              our church family.
            </p>
          </div>

          <CareGrid />

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-lg bg-church-navy p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <p className="font-display text-white/95 text-xl italic leading-relaxed md:text-2xl">
                &ldquo;Come to me, all you who are weary and burdened, and I
                will give you rest.&rdquo;
              </p>
              <p className="mt-3 font-medium text-church-gold text-sm">
                Matthew 11:28
              </p>
            </div>

            <Button
              asChild
              className="h-11 shrink-0 rounded-md bg-church-orange px-6 font-medium text-white shadow-none transition-colors hover:bg-church-orange-dark"
              size="lg"
            >
              <Link to="/contact">Start Your Journey Today</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
