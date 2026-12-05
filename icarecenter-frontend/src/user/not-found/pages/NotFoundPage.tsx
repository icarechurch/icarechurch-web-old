import { Home } from "lucide-react";
import { Link } from "@/shared/navigation";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";

const NotFound = () => (
  <Layout>
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center bg-church-navy py-20 text-white">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=1920')] bg-center bg-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-t from-church-navy via-church-navy/85 to-black/50" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-3 font-semibold text-church-gold text-xs uppercase tracking-[0.16em]">
            Error 404
          </p>
          <h1 className="mb-6 font-bold font-display text-5xl text-white leading-tight tracking-tight md:text-7xl">
            This Page Has Gone Astray
          </h1>

          <div className="mb-8 border-church-gold/60 border-l-2 pl-5">
            <p className="font-display text-lg text-white/90 italic leading-relaxed md:text-xl">
              &ldquo;What man of you, having a hundred sheep, if he has lost one
              of them, does not leave the ninety-nine in the open country, and
              go after the one that is lost, until he finds it?&rdquo;
            </p>
            <p className="mt-2 font-medium text-church-gold text-sm">
              Luke 15:4
            </p>
          </div>

          <p className="mb-9 max-w-xl text-base text-white/75 leading-relaxed">
            Like a lost sheep, the page you are looking for has wandered off.
            Let us guide you back to the safety of the fold.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-11 rounded-md bg-church-orange px-6 font-medium text-white shadow-none hover:bg-church-orange-dark"
              size="lg"
            >
              <Link to="/">
                <Home className="h-4 w-4" />
                <span>Return to the Fold</span>
              </Link>
            </Button>
            <Button
              asChild
              className="h-11 rounded-md border-white/40 bg-white/5 px-6 font-medium text-white shadow-none hover:bg-white hover:text-church-navy"
              size="lg"
              variant="outline"
            >
              <Link to="/about">Join the Flock</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default NotFound;
