import type { format } from "date-fns";

// Royal Violet & Church-inspired data visualization palette
export const CHART_COLORS = [
  "#6C45A1",
  "#8E6AC8",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EC4899",
] as const;

// Page path mappings for display names
export const PAGE_MAPPINGS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/ministries": "Ministries",
  "/services": "Services",
  "/events": "Events",
  "/sermons": "Sermons",
  "/gallery": "Gallery",
  "/giving": "Giving",
  "/contact": "Contact",
  "/auth": "Authentication",
  "/admin": "Admin Dashboard",
  "/moderator": "Moderator Dashboard",
} as const;

/**
 * Converts a page path to a human-readable display name
 */
export function formatPagePath(path: string): string {
  return PAGE_MAPPINGS[path] || path;
}

/**
 * Safely parses a referrer hostname without throwing on malformed URLs
 */
export function formatReferrerHost(referrer: string | null): string {
  if (!referrer) return "Direct visit";
  try {
    return new URL(referrer).hostname;
  } catch {
    return "External link";
  }
}

/**
 * Formats chart data by converting dates to readable format
 */
export function formatChartData(
  data: Array<{ date: string; [key: string]: unknown }>,
  formatFn: typeof format
): Array<{ date: string; [key: string]: unknown }> {
  return (
    data?.map((item) => ({
      ...item,
      date: formatFn(new Date(item.date), "MMM dd"),
    })) || []
  );
}

/**
 * Creates pie chart data from page popularity data
 */
export function createPieChartData(
  pagePopularity: Array<{ page_path: string; total_visits: number }> | undefined,
  maxItems = 6
): Array<{ name: string; value: number; color: string }> {
  return (
    pagePopularity?.slice(0, maxItems).map((page, index) => ({
      name: formatPagePath(page.page_path),
      value: page.total_visits,
      color: CHART_COLORS[index % CHART_COLORS.length],
    })) || []
  );
}
