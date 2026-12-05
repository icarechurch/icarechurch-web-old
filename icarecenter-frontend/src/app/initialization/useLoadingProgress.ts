import { useEffect, useState } from "react";

interface QueryState {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  status: string;
}

export function useLoadingProgress(
  queries: QueryState[],
  isOnline: boolean,
) {
  const [progress, setProgress] = useState(0);
  const [hasInitialData, setHasInitialData] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  const allQueriesLoaded = queries.every((q) => q.isSuccess || q.isError);
  const anyQueryLoading = queries.some((q) => q.isLoading);
  const completedCount = queries.filter((q) => q.isSuccess || q.isError).length;
  const targetProgress =
    queries.length > 0 ? (completedCount / queries.length) * 100 : 100;

  useEffect(() => {
    if (hasLoadedOnce) return;

    if (!isOnline) {
      setProgress(0);
      return;
    }

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (Math.abs(prev - targetProgress) < 1) {
          clearInterval(progressInterval);
          return targetProgress;
        }
        return prev + (targetProgress - prev) * 0.1;
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, [hasLoadedOnce, isOnline, targetProgress]);

  useEffect(() => {
    if (hasLoadedOnce) return;

    if (isOnline && allQueriesLoaded && !anyQueryLoading) {
      const timer = setTimeout(() => {
        setHasInitialData(true);
        setHasLoadedOnce(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [allQueriesLoaded, anyQueryLoading, hasLoadedOnce, isOnline]);

  return { progress, hasInitialData, hasLoadedOnce };
}
