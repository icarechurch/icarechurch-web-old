import { format } from "date-fns";
import {
  Activity,
  BarChart3,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Eye,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  formatChartData,
  formatPagePath,
} from "@/admin/analytics/analytics.constants";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { AdminStatCard } from "@/admin/components/AdminStatCard";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import { useAnalyticsOverview } from "@/domains/analytics/hooks/useAnalytics";
import { Badge } from "@/shared/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";

export function ModeratorAnalyticsPage() {
  const { data: overview, isLoading } = useAnalyticsOverview(30, 10);
  const summary = overview?.summary;
  const dailyVisits = overview?.dailyVisits;
  const recentVisits = overview?.recentVisits;
  const contentAnalytics = overview?.contentAnalytics;

  if (isLoading) {
    return <DashboardSkeleton cards={4} rows={2} />;
  }

  const formattedDailyVisits = formatChartData(dailyVisits || [], format);

  return (
    <div className="max-w-full space-y-6 overflow-x-hidden pb-6">
      <AdminPageHeader
        actions={
          <Badge
            className="gap-1.5 rounded-full border-primary/20 bg-background px-3 py-1 font-medium text-xs shadow-2xs"
            variant="outline"
          >
            <Activity className="h-3.5 w-3.5 text-primary" />
            Last 30 Days
          </Badge>
        }
        description="Quick overview of church website reach and published content."
        icon={BarChart3}
        title="Moderator Overview"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AdminStatCard
          icon={Eye}
          subtitle="All-time page views"
          title="Total Visits"
          tone="primary"
          value={summary?.total_visits?.toLocaleString() || "0"}
        />
        <AdminStatCard
          icon={TrendingUp}
          subtitle="Visits per day (30d)"
          title="Daily Average"
          tone="emerald"
          value={Math.round(Number(summary?.avg_daily_visits) || 0)}
        />
        <AdminStatCard
          icon={Calendar}
          subtitle="Total events created"
          title="Events"
          tone="amber"
          value={contentAnalytics?.total_events?.toLocaleString() || "0"}
        />
        <AdminStatCard
          icon={BookOpen}
          subtitle="Active ministries"
          title="Ministries"
          tone="sky"
          value={contentAnalytics?.total_ministries?.toLocaleString() || "0"}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Main Chart */}
        <Card className="overflow-hidden border-border/70 shadow-xs lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base sm:text-lg">
              Daily Visits (30 Days)
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Website traffic trend over the past month
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-hidden pt-2">
            <div className="w-full">
              <ResponsiveContainer height={260} width="100%">
                <AreaChart
                  data={formattedDailyVisits}
                  margin={{ left: -16, right: 10, top: 8, bottom: 5 }}
                >
                  <defs>
                    <linearGradient
                      id="modVisitsFill"
                      x1="0"
                      x2="0"
                      y1="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#6C45A1" stopOpacity={0.32} />
                      <stop
                        offset="95%"
                        stopColor="#6C45A1"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="hsl(var(--border))"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    angle={-35}
                    axisLine={false}
                    dataKey="date"
                    height={48}
                    interval="preserveStartEnd"
                    textAnchor="end"
                    tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                    tickLine={false}
                  />
                  <YAxis
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                    tickLine={false}
                    width={40}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "1px solid hsl(var(--border))",
                      backgroundColor: "hsl(var(--popover))",
                      fontSize: "12px",
                    }}
                  />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: "12px" }} />
                  <Area
                    dataKey="total_visits"
                    fill="url(#modVisitsFill)"
                    name="Total Visits"
                    stroke="#6C45A1"
                    strokeWidth={2.2}
                    type="monotone"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-border/70 shadow-xs lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 font-display text-base sm:text-lg">
              <Clock className="h-4 w-4 text-primary" />
              Recent Activity
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Latest visitor page views
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-[260px] space-y-2 overflow-y-auto pr-1">
              {recentVisits?.map((visit) => (
                <div
                  className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/20 p-2.5 transition-colors hover:bg-muted/40"
                  key={visit.id}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <ExternalLink className="h-3 w-3" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium text-xs sm:text-sm">
                        {formatPagePath(visit.page_path)}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                    {format(new Date(visit.visited_at), "MMM dd, HH:mm")}
                  </div>
                </div>
              ))}
              {(!recentVisits || recentVisits.length === 0) && (
                <div className="py-8 text-center text-muted-foreground text-xs">
                  No recent activity
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
