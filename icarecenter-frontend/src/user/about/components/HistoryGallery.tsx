import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";

const HISTORY_IMAGE_DIRECTORY =
  "/history%20of%20i%20care%20center%20-%20olongapo";

const HISTORY_IMAGES = Array.from({ length: 15 }, (_, index) => {
  const photoNumber = index + 1;

  return {
    alt: `I Care Center history photo ${photoNumber}`,
    src: `${HISTORY_IMAGE_DIRECTORY}/${photoNumber}.jpg`,
  };
});

export function HistoryGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedImage =
    selectedIndex !== null ? HISTORY_IMAGES[selectedIndex] : null;

  const showPrevious = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + HISTORY_IMAGES.length) % HISTORY_IMAGES.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % HISTORY_IMAGES.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + HISTORY_IMAGES.length) % HISTORY_IMAGES.length
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % HISTORY_IMAGES.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-4">
        {HISTORY_IMAGES.map((image, index) => (
          <button
            aria-label={`Open ${image.alt}`}
            className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg border border-border/70 bg-white p-1.5 text-left transition-colors duration-200 hover:border-church-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            key={image.src}
            onClick={() => setSelectedIndex(index)}
            type="button"
          >
            <div className="overflow-hidden rounded-md bg-church-cream/60">
              <img
                alt={image.alt}
                className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                loading={index === 0 ? "eager" : "lazy"}
                src={image.src}
              />
            </div>
          </button>
        ))}
      </div>

      <Dialog
        onOpenChange={(open) => !open && setSelectedIndex(null)}
        open={selectedIndex !== null}
      >
        <DialogContent className="max-w-5xl border-border/80 bg-background p-4 sm:p-6">
          <DialogHeader className="sr-only">
            <DialogTitle>{selectedImage?.alt ?? "History Photo"}</DialogTitle>
          </DialogHeader>
          {selectedImage && selectedIndex !== null && (
            <div className="space-y-4">
              <div className="relative flex items-center justify-center overflow-hidden rounded-md bg-muted/40">
                <img
                  alt={selectedImage.alt}
                  className="max-h-[75vh] w-full object-contain"
                  src={selectedImage.src}
                />
              </div>

              <div className="flex items-center justify-between border-border/70 border-t pt-3">
                <p className="text-muted-foreground text-sm">
                  Archive Photo {selectedIndex + 1} of {HISTORY_IMAGES.length}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    aria-label="Previous history photo"
                    onClick={showPrevious}
                    size="sm"
                    variant="outline"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </Button>
                  <Button
                    aria-label="Next history photo"
                    onClick={showNext}
                    size="sm"
                    variant="outline"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
