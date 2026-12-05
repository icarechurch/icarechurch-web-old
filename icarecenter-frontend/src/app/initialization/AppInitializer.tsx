import type { ReactNode } from "react";
import { useBibleVerseRotator } from "@/app/initialization/useBibleVerseRotator";
import { useInternetStatus } from "@/app/initialization/useInternetStatus";
import { useLoadingProgress } from "@/app/initialization/useLoadingProgress";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";
import { useEventPopupSettings } from "@/domains/event-popup/hooks/useEventPopup";
import { useEvents } from "@/domains/events/hooks/useEvents";
import { useGallery } from "@/domains/gallery/hooks/useGallery";
import { useGivingSettings } from "@/domains/giving/hooks/useGiving";
import { useMinistries } from "@/domains/ministries/hooks/useMinistries";
import { usePastors } from "@/domains/pastors/hooks/usePastors";
import { useSermons } from "@/domains/sermons/hooks/useSermons";
import { useServiceTimes } from "@/domains/service-times/hooks/useServiceTimes";

type AppInitializerProps = {
  children: ReactNode;
};

export function AppInitializer({ children }: AppInitializerProps) {
  const { isOnline } = useInternetStatus();
  const currentVerse = useBibleVerseRotator();
  const churchInfoQuery = useChurchInfo();
  const ministriesQuery = useMinistries();
  const eventsQuery = useEvents();
  const serviceTimesQuery = useServiceTimes();
  const pastorsQuery = usePastors();
  const galleryQuery = useGallery();
  const sermonsQuery = useSermons();
  const givingSettingsQuery = useGivingSettings();
  const eventPopupSettingsQuery = useEventPopupSettings();
  const criticalQueries = [
    churchInfoQuery,
    ministriesQuery,
    eventsQuery,
    serviceTimesQuery,
    pastorsQuery,
    galleryQuery,
    sermonsQuery,
    givingSettingsQuery,
    eventPopupSettingsQuery,
  ];
  const anyQueryLoading = criticalQueries.some((query) => query.isLoading);
  const { progress, hasInitialData, hasLoadedOnce } = useLoadingProgress(
    criticalQueries,
    isOnline,
  );
  const showLoading = !((isOnline && hasInitialData) || hasLoadedOnce);
  const loadingText = !isOnline
    ? "Connecting..."
    : anyQueryLoading
      ? "Loading church data..."
      : "Loading.";

  return (
    <>
      {showLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
          <div className="mb-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-church-orange">
              <svg
                aria-labelledby="cross-icon-title"
                className="text-white"
                fill="none"
                height="32"
                role="img"
                viewBox="0 0 24 24"
                width="32"
              >
                <title id="cross-icon-title">Cross icon</title>
                <path
                  d="M12 2L12 22M2 12L22 12"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
              </svg>
            </div>
          </div>
          <div className="mb-6">
            <h2 className="font-medium text-gray-800 text-xl">{loadingText}</h2>
          </div>
          <div className="mb-8 max-w-lg px-6 text-center">
            <p className="text-gray-600 text-sm italic leading-relaxed">
              {currentVerse.verse}
            </p>
            <p className="mt-2 text-gray-500 text-xs">
              - {currentVerse.reference}
            </p>
          </div>
          <div className="h-1 w-80 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full bg-church-orange transition-all duration-300 ease-out"
              style={{ width: `${Math.max(progress, 5)}%` }}
            />
          </div>
        </div>
      )}
      {children}
    </>
  );
}
