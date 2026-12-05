import { useEffect, useState } from "react";
import { BIBLE_VERSES } from "@/shared/constants/bible-verses";

interface AppLoadingScreenProps {
  isVisible: boolean;
  onComplete?: () => void;
}

export function AppLoadingScreen({ isVisible }: AppLoadingScreenProps) {
  const [currentVerse, setCurrentVerse] = useState(BIBLE_VERSES[0]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * BIBLE_VERSES.length);
    setCurrentVerse(BIBLE_VERSES[randomIndex]);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const verseInterval = setInterval(() => {
      const nextIndex = Math.floor(Math.random() * BIBLE_VERSES.length);
      setCurrentVerse(BIBLE_VERSES[nextIndex]);
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(verseInterval);
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6">
      <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-lg bg-church-navy">
        <svg
          aria-hidden="true"
          className="text-church-gold"
          fill="none"
          height="26"
          viewBox="0 0 24 24"
          width="26"
        >
          <path
            d="M12 2L12 22M2 12L22 12"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      <h2 className="mb-5 font-display font-semibold text-church-navy text-xl">
        Loading.
      </h2>

      <div className="mb-8 max-w-md text-center">
        <p className="font-display text-base text-foreground/80 italic leading-relaxed">
          &ldquo;{currentVerse.verse}&rdquo;
        </p>
        <p className="mt-2 font-medium text-church-orange text-xs uppercase tracking-[0.12em]">
          {currentVerse.reference}
        </p>
      </div>

      <div className="h-1 w-64 overflow-hidden rounded-full bg-border sm:w-80">
        <div
          className="h-full bg-church-orange transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
