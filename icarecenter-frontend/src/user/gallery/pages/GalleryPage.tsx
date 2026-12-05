import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useGallery } from "@/domains/gallery/hooks/useGallery";
import type { GalleryImage } from "@/domains/gallery/model/gallery.types";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Marquee } from "@/shared/components/ui/marquee";
import { Skeleton } from "@/shared/components/ui/skeleton";

const LOADING_CARD_KEYS = [
  "skeleton-1",
  "skeleton-2",
  "skeleton-3",
  "skeleton-4",
];

const Gallery = () => {
  const { data: images, isLoading } = useGallery();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const allImages = images ?? [];
  const midpoint = Math.ceil(allImages.length / 2);
  const firstRow = allImages.slice(0, midpoint);
  const secondRow = allImages.slice(midpoint);

  const selectedImage =
    selectedIndex !== null ? (allImages[selectedIndex] ?? null) : null;

  const showPrevious = () => {
    if (allImages.length === 0) {
      return;
    }
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + allImages.length) % allImages.length
    );
  };

  const showNext = () => {
    if (allImages.length === 0) {
      return;
    }
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % allImages.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null || allImages.length === 0) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + allImages.length) % allImages.length
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % allImages.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [allImages.length, selectedIndex]);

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
              Community Moments
            </p>
            <h1 className="mb-5 font-bold font-display text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl">
              <span className="text-black">Photo</span>{" "}
              <span className="text-church-orange">Gallery</span>
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground leading-relaxed md:text-lg">
              Glimpses of our life together in worship and community.
            </p>
          </div>
        </div>
      </section>

      {/* Scrolling Marquee Gallery */}
      <section className="overflow-hidden bg-white py-16 md:py-24" id="gallery-grid">
        {isLoading ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LOADING_CARD_KEYS.map((key) => (
                <div
                  className="overflow-hidden rounded-lg border border-border/70 bg-white"
                  key={key}
                >
                  <Skeleton className="aspect-[16/10] w-full rounded-none" />
                  <div className="space-y-2 p-4">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : allImages.length > 0 ? (
          <div className="relative flex w-full flex-col gap-5 overflow-hidden">
            <Marquee className="[--duration:28s]" pauseOnHover>
              {firstRow.map((image, idx) => (
                <GalleryCard
                  image={image}
                  key={image.id}
                  onSelect={() => setSelectedIndex(idx)}
                />
              ))}
            </Marquee>
            {secondRow.length > 0 && (
              <Marquee className="[--duration:28s]" pauseOnHover reverse>
                {secondRow.map((image, idx) => (
                  <GalleryCard
                    image={image}
                    key={image.id}
                    onSelect={() => setSelectedIndex(midpoint + idx)}
                  />
                ))}
              </Marquee>
            )}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
          </div>
        ) : (
          <div className="mx-auto max-w-md px-4 py-16 text-center">
            <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-lg border border-border/70 bg-church-cream">
              <ImageIcon className="h-7 w-7 text-church-navy/60" />
            </div>
            <h3 className="mb-2 font-bold font-display text-2xl text-church-navy">
              Gallery Coming Soon
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We haven&apos;t uploaded any photos yet. Check back later!
            </p>
          </div>
        )}
      </section>

      {/* Lightbox */}
      <Dialog
        onOpenChange={(open) => !open && setSelectedIndex(null)}
        open={selectedIndex !== null}
      >
        <DialogContent className="max-w-5xl border-border/80 bg-background p-4 sm:p-6">
          <DialogHeader className="sr-only">
            <DialogTitle>{selectedImage?.title ?? "Gallery Photo"}</DialogTitle>
          </DialogHeader>
          {selectedImage && selectedIndex !== null && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-md bg-muted/40">
                <img
                  alt={selectedImage.title}
                  className="max-h-[75vh] w-full object-contain"
                  src={selectedImage.image_url}
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-border/70 border-t pt-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display font-semibold text-church-navy text-lg">
                    {selectedImage.title}
                  </h3>
                  {selectedImage.description && (
                    <p className="mt-1 text-muted-foreground text-sm">
                      {selectedImage.description}
                    </p>
                  )}
                  <p className="mt-1 text-muted-foreground text-xs">
                    Photo {selectedIndex + 1} of {allImages.length}
                  </p>
                </div>

                {allImages.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      aria-label="Previous gallery photo"
                      onClick={showPrevious}
                      size="sm"
                      variant="outline"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Prev</span>
                    </Button>
                    <Button
                      aria-label="Next gallery photo"
                      onClick={showNext}
                      size="sm"
                      variant="outline"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

interface GalleryCardProps {
  image: GalleryImage;
  onSelect: () => void;
}

const GalleryCard = ({ image, onSelect }: GalleryCardProps) => (
  <button
    aria-label={`View ${image.title}`}
    className="group w-80 shrink-0 overflow-hidden rounded-lg border border-border/80 bg-white text-left transition-colors duration-200 hover:border-church-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-96"
    onClick={onSelect}
    type="button"
  >
    <div className="aspect-[16/10] w-full overflow-hidden bg-church-cream">
      <img
        alt={image.title}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        loading="lazy"
        src={image.image_url}
      />
    </div>
    <div className="border-border/60 border-t px-4 py-3">
      <h3 className="line-clamp-1 font-display font-semibold text-base text-church-navy">
        {image.title}
      </h3>
      {image.description && (
        <p className="mt-0.5 line-clamp-1 text-muted-foreground text-xs">
          {image.description}
        </p>
      )}
    </div>
  </button>
);

export default Gallery;
