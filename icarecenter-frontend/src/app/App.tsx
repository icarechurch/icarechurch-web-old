"use client";

import type { ReactNode } from "react";
import { AppInitializer } from "@/app/initialization/AppInitializer";
import { PageTracker } from "@/app/initialization/PageTracker";
import { AppProviders } from "@/app/providers/AppProviders";
import ScrollToTop from "@/shared/components/navigation/ScrollToTop";
import { ErrorBoundary } from "@/shared/components/system/ErrorBoundary";

interface AppProps {
  children: ReactNode;
}

const App = ({ children }: AppProps) => (
  <ErrorBoundary>
    <AppProviders>
      <AppInitializer>
        <PageTracker />
        <ScrollToTop />
        {children}
      </AppInitializer>
    </AppProviders>
  </ErrorBoundary>
);

export default App;
