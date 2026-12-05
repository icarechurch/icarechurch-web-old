import { ArrowDown } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { createChurchStructuredData } from "@/shared/seo/organization-structured-data";
import { EventPopup } from "@/user/home/components/EventPopup";
import { CareGrid } from "@/user/ministries/components/CareGrid";

const Index = () => {
  const { data: churchInfo } = useChurchInfo();

  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Layout hideNavbarUntilSection="about">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(createChurchStructuredData(churchInfo ?? null))}
        </script>
      </Helmet>
      <EventPopup />

      {/* Hero */}
      <section
        className="relative flex min-h-screen flex-col justify-between bg-gradient-to-br from-church-navy via-church-navy/95 to-church-gold/20"
        id="hero"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1920')] bg-center bg-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-church-navy/90 via-black/45 to-black/35" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-20 pb-8 sm:px-6 lg:px-8">
          <div className="my-auto max-w-4xl py-12">
            <h1 className="mb-6 font-bold font-display text-4xl text-white leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Welcome to
              <br />
              <span className="text-church-gold">
                I Care Center - The Refuge Church
              </span>
            </h1>

            <p className="mb-9 max-w-xl text-lg text-white/85 leading-relaxed md:text-xl">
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
                className="h-11 rounded-md border border-white/40 bg-white/5 px-6 font-medium text-white shadow-none transition-colors hover:bg-white hover:text-church-navy"
                size="lg"
                variant="outline"
              >
                <Link to="/sermons">Watch Online</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-white/15 border-t pt-5 text-sm text-white/80 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link className="transition-colors hover:text-white" to="/about">
                About Our Church
              </Link>
              <Link
                className="transition-colors hover:text-white"
                to="/services"
              >
                Service Times
              </Link>
              <Link
                className="transition-colors hover:text-white"
                to="/contact"
              >
                Plan Your Visit
              </Link>
            </div>

            <button
              className="inline-flex items-center gap-2 self-start text-white/80 transition-colors hover:text-white sm:self-auto"
              onClick={handleScrollToAbout}
              type="button"
            >
              <span>Explore our story</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-church-cream py-20" id="about">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 font-bold font-display text-4xl text-foreground md:text-[2.4rem]">
                About Our Church
              </h2>
              <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
                I Care Center welcomes everyone seeking God's love. We are a
                place of acceptance, peace, and joy in Olongapo City where
                people of different ages and backgrounds worship and serve
                together. Join us as we grow in faith and follow Jesus as one
                family.
              </p>
              <Button
                asChild
                className="bg-church-navy hover:bg-church-navy/90"
              >
              <Link to="/about">Explore Our History</Link>
              </Button>
            </div>
            <div className="relative">
              <img
                alt="Church community worshiping together"
                className="rounded-lg shadow-2xl"
                loading="lazy"
                src="/during worship 2.jpeg"
              />
              <div className="absolute -bottom-6 -left-6 rounded-lg bg-church-gold p-6 text-church-navy shadow-xl">
                <p className="font-bold text-3xl">
                  {churchInfo?.pastor_name || "Pastor"}
                </p>
                <p className="text-sm">Senior Pastor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-gradient-to-b from-church-cream to-white py-24"
        id="care"
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-church-gold/10 px-4 py-2 font-semibold text-church-gold text-sm">
              Your Journey With Us
            </span>
            <h2 className="mb-4 font-bold font-display text-4xl text-church-navy md:text-5xl">
              Our C.A.R.E. Pathway
            </h2>
            <p className="text-lg text-muted-foreground">
              A simple path to help you grow spiritually and find your place in
              our church family.
            </p>
          </div>

          <CareGrid />

          <div className="mx-auto mt-16 max-w-2xl rounded-2xl bg-white p-8 text-center shadow-2xl md:p-12">
            <p className="mb-4 font-display text-church-navy text-xl italic md:text-2xl">
              "Come to me, all you who are weary and burdened, and I will give
              you rest."
            </p>
            <p className="font-semibold text-church-gold">- Matthew 11:28</p>
          </div>

          <div className="mt-12 text-center">
            <Button
              asChild
              className="bg-church-gold font-semibold text-church-navy shadow-lg hover:bg-church-gold/90"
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
