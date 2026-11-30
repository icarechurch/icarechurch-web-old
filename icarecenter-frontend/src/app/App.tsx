import { ErrorBoundary } from "@/shared/components/system/ErrorBoundary";
import { AppInitializer } from "@/app/initialization/AppInitializer";
import { PageTracker } from "@/app/initialization/PageTracker";
import ScrollToTop from "@/shared/components/navigation/ScrollToTop";
import { AppProviders } from "@/app/providers/AppProviders";
import { AppRoutes } from "@/app/router/RouteContent";

const App = () => (
  <ErrorBoundary>
    <AppProviders>
      <AppInitializer>
        <PageTracker />
        <ScrollToTop />
        <AppRoutes />
      </AppInitializer>
    </AppProviders>
</ErrorBoundary>
);

export default App;
