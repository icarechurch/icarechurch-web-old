import { format } from "date-fns";
import {
  Activity,
  BarChart3,
  BookOpen,
  Calendar,
  CalendarDays,
  CalendarX,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  Globe,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  createPieChartData,
  formatChartData,
  formatPagePath,
  formatReferrerHost,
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
import { Progress } from "@/shared/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";

export function AdminAnalyticsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { data: overview, isLoading } = useAnalyticsOverview(30, 20);
  const summary = overview?.summary;
  const dailyVisits = overview?.dailyVisits;
  const pagePopularity = overview?.pagePopularity;
  const recentVisits = overview?.recentVisits;
  const contentAnalytics = overview?.contentAnalytics;

  if (isLoading) {
    return <DashboardSkeleton cards={4} rows={2} />;
  }

  const chartData = formatChartData(dailyVisits || [], format);
  const pieChartData = createPieChartData(pagePopularity);
  const totalPieVisits = pieChartData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const totalEvents = contentAnalytics?.total_events || 0;
  const doneEvents = contentAnalytics?.done_events || 0;
  const postponedEvents = contentAnalytics?.postponed_events || 0;
  const completionRate =
    totalEvents > 0 ? Math.round((doneEvents / totalEvents) * 100) : 0;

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
        description="Track church website reach, visitor trends, and ministry content health."
        icon={BarChart3}
        title="Overview & Analytics"
      />

      {/* Primary Visitor Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AdminStatCard
          icon={Eye}
          subtitle="All-time page views"
          title="Total Visits"
          tone="primary"
          value={summary?.total_visits?.toLocaleString() || "0"}
        />
        <AdminStatCard
          icon={Users}
          subtitle="Individual visitors tracked"
          title="Unique Visitors"
          tone="sky"
          value={summary?.unique_visitors?.toLocaleString() || "0"}
        />
        <AdminStatCard
          icon={Globe}
          subtitle="Distinct routes visited"
          title="Pages Tracked"
          tone="amber"
          value={summary?.total_pages || "0"}
        />
        <AdminStatCard
          icon={TrendingUp}
          subtitle="Daily visits (30d avg)"
          title="Daily Average"
          tone="emerald"
          value={Math.round(Number(summary?.avg_daily_visits) || 0)}
        />
      </div>

      {/* Ministry & Event Content Pulse */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-base text-foreground sm:text-lg">
            Ministry & Event Pulse
          </h3>
          <span className="text-muted-foreground text-xs">
            Live database totals
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <AdminStatCard
            icon={BookOpen}
            subtitle="Active church ministries"
            title="Ministries"
            tone="primary"
            value={contentAnalytics?.total_ministries?.toLocaleString() || "0"}
          />
          <AdminStatCard
            icon={Calendar}
            subtitle="All recorded events"
            title="Total Events"
            tone="sky"
            value={totalEvents.toLocaleString()}
          />
          <AdminStatCard
            icon={CalendarDays}
            subtitle="Upcoming on calendar"
            title="Scheduled"
            tone="amber"
            value={contentAnalytics?.scheduled_events?.toLocaleString() || "0"}
          />
          <AdminStatCard
            icon={CheckCircle2}
            subtitle="Successfully completed"
            title="Completed"
            tone="emerald"
            value={doneEvents.toLocaleString()}
          />
        </div>
      </div>

      {/* Charts & Breakdown Tabs */}
      <Tabs
        className="space-y-4"
        onValueChange={setActiveTab}
        value={activeTab}
      >
        <div className="w-full">
          {/* Mobile Selector */}
          <div className="w-full md:hidden">
            <Select onValueChange={setActiveTab} value={activeTab}>
              <SelectTrigger className="w-full bg-card">
                <SelectValue placeholder="Select analytics view" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">Traffic & Distribution</SelectItem>
                <SelectItem value="pages">Page Performance</SelectItem>
                <SelectItem value="content">Event Status</SelectItem>
                <SelectItem value="recent">Recent Visits</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Tabs */}
          <div className="hidden md:block">
            <TabsList className="inline-flex h-10 rounded-xl border border-border/70 bg-card p-1 shadow-2xs">
              <TabsTrigger className="rounded-lg text-sm" value="overview">
                Traffic & Distribution
              </TabsTrigger>
              <TabsTrigger className="rounded-lg text-sm" value="pages">
                Page Performance
              </TabsTrigger>
              <TabsTrigger className="rounded-lg text-sm" value="content">
                Event Status
              </TabsTrigger>
              <TabsTrigger className="rounded-lg text-sm" value="recent">
                Recent Visits
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-5">
            <Card className="overflow-hidden border-border/70 shadow-xs lg:col-span-3">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-base sm:text-lg">
                  Daily Website Visits (30 Days)
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Total views compared with unique church site visitors
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-hidden pt-2">
                <div className="w-full">
                  <ResponsiveContainer height={270} width="100%">
                    <AreaChart
                      data={chartData}
                      margin={{ left: -16, right: 10, top: 8, bottom: 5 }}
                    >
                      <defs>
                        <linearGradient
                          id="adminVisitsFill"
                          x1="0"
                          x2="0"
                          y1="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#6C45A1"
                            stopOpacity={0.32}
                          />
                          <stop
                            offset="95%"
                            stopColor="#6C45A1"
                            stopOpacity={0.02}
                          />
                        </linearGradient>
                        <linearGradient
                          id="adminUniqueFill"
                          x1="0"
                          x2="0"
                          y1="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#10B981"
                            stopOpacity={0.28}
                          />
                          <stop
                            offset="95%"
                            stopColor="#10B981"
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
                      <Legend
                        iconSize={10}
                        wrapperStyle={{ fontSize: "12px" }}
                      />
                      <Area
                        dataKey="total_visits"
                        fill="url(#adminVisitsFill)"
                        name="Total Visits"
                        stroke="#6C45A1"
                        strokeWidth={2.2}
                        type="monotone"
                      />
                      <Area
                        dataKey="unique_visitors"
                        fill="url(#adminUniqueFill)"
                        name="Unique Visitors"
                        stroke="#10B981"
                        strokeWidth={2}
                        type="monotone"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-border/70 shadow-xs lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-base sm:text-lg">
                  Top Page Share
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Where visitors spend time on your site
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="w-full">
                  <ResponsiveContainer height={190} width="100%">
                    <PieChart>
                      <Pie
                        cx="50%"
                        cy="50%"
                        data={pieChartData}
                        dataKey="value"
                        innerRadius={48}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {pieChartData.map((entry) => (
                          <Cell fill={entry.color} key={entry.name} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          borderRadius: "0.75rem",
                          border: "1px solid hsl(var(--border))",
                          backgroundColor: "hsl(var(--popover))",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-2 space-y-1.5">
                  {pieChartData.map((entry) => {
                    const share =
                      totalPieVisits > 0
                        ? Math.round((entry.value / totalPieVisits) * 100)
                        : 0;
                    return (
                      <div
                        className="flex items-center justify-between text-xs"
                        key={entry.name}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          <span className="truncate font-medium text-foreground">
                            {entry.name}
                          </span>
                        </span>
                        <span className="shrink-0 text-muted-foreground tabular-nums">
                          {entry.value.toLocaleString()} ({share}%)
                        </span>
                      </div>
                    );
                  })}
                  {pieChartData.length === 0 && (
                    <p className="py-4 text-center text-muted-foreground text-xs">
                      No page traffic recorded yet.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent className="space-y-4" value="pages">
          <Card className="overflow-hidden border-border/70 shadow-xs">
            <CardHeader>
              <CardTitle className="font-display text-base sm:text-lg">
                Page Performance (Last 30 Days)
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Detailed breakdown of total views and unique visitors per route
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full">
                <ResponsiveContainer height={300} width="100%">
                  <BarChart
                    data={pagePopularity?.slice(0, 8) || []}
                    margin={{ left: -16, right: 10, top: 8, bottom: 5 }}
                  >
                    <CartesianGrid
                      stroke="hsl(var(--border))"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      angle={-35}
                      axisLine={false}
                      dataKey="page_path"
                      height={65}
                      interval={0}
                      textAnchor="end"
                      tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                      tickFormatter={formatPagePath}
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
                      formatter={(value: number, name: string) => [
                        value.toLocaleString(),
                        name === "total_visits"
                          ? "Total Visits"
                          : "Unique Visitors",
                      ]}
                      labelFormatter={(label) => formatPagePath(String(label))}
                    />
                    <Legend
                      iconSize={10}
                      wrapperStyle={{ fontSize: "12px" }}
                    />
                    <Bar
                      dataKey="total_visits"
                      fill="#6C45A1"
                      name="Total Visits"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="unique_visitors"
                      fill="#10B981"
                      name="Unique Visitors"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-xs">
            <CardHeader>
              <CardTitle className="font-display text-base sm:text-lg">
                Top Pages Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {pagePopularity?.slice(0, 10).map((page, index) => (
                  <div
                    className="flex flex-col gap-2 rounded-xl border border-border/70 bg-muted/20 p-3 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
                    key={page.page_path}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <Badge
                        className="flex h-6 w-7 shrink-0 items-center justify-center rounded-md border-primary/20 bg-primary/10 font-semibold text-primary text-xs tabular-nums"
                        variant="outline"
                      >
                        {index + 1}
                      </Badge>
                      <div className="min-w-0">
                        <span className="block truncate font-medium text-sm">
                          {formatPagePath(page.page_path)}
                        </span>
                        <span className="block truncate text-muted-foreground text-xs">
                          {page.page_path}
                        </span>
                      </div>
                    </div>
                    <div className="ml-10 flex shrink-0 gap-4 text-xs tabular-nums sm:ml-0 sm:text-sm">
                      <span>
                        <strong className="text-foreground">
                          {page.total_visits.toLocaleString()}
                        </strong>{" "}
                        <span className="text-muted-foreground">visits</span>
                      </span>
                      <span>
                        <strong className="text-foreground">
                          {page.unique_visitors.toLocaleString()}
                        </strong>{" "}
                        <span className="text-muted-foreground">unique</span>
                      </span>
                    </div>
                  </div>
                ))}
                {(!pagePopularity || pagePopularity.length === 0) && (
                  <p className="py-8 text-center text-muted-foreground text-sm">
                    No page analytics data available yet.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-border/70 shadow-xs">
              <CardHeader>
                <CardTitle className="font-display text-base sm:text-lg">
                  Church Content Summary
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Published ministries and calendar totals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/20 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-sm sm:text-base">
                        Active Ministries
                      </div>
                      <div className="text-muted-foreground text-xs">
                        Church ministries & outreaches
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 font-bold text-2xl tabular-nums">
                    {contentAnalytics?.total_ministries || 0}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/20 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-sm sm:text-base">
                        Total Events
                      </div>
                      <div className="text-muted-foreground text-xs">
                        Scheduled, postponed & completed
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 font-bold text-2xl tabular-nums">
                    {totalEvents}
                  </div>
                </div>

                {totalEvents > 0 && (
                  <div className="space-y-2 rounded-xl border border-border/70 bg-background p-4">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-foreground">
                        Event Completion Progress
                      </span>
                      <span className="font-semibold text-primary tabular-nums">
                        {completionRate}%
                      </span>
                    </div>
                    <Progress className="h-2" value={completionRate} />
                    {postponedEvents > 0 && (
                      <p className="text-muted-foreground text-xs">
                        {Math.round((postponedEvents / totalEvents) * 100)}% of
                        events are currently postponed.
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/70 shadow-xs">
              <CardHeader>
                <CardTitle className="font-display text-base sm:text-lg">
                  Event Status Breakdown
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Current status distribution across church events
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-sky-200/80 bg-sky-50/70 p-4 dark:border-sky-900 dark:bg-sky-950/30">
                  <div className="flex min-w-0 items-center gap-3">
                    <CalendarDays className="h-5 w-5 shrink-0 text-sky-600" />
                    <div className="min-w-0">
                      <div className="font-medium text-sky-950 text-sm dark:text-sky-100">
                        Scheduled Events
                      </div>
                      <div className="text-sky-700 text-xs dark:text-sky-300">
                        Ready to happen as planned
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 font-bold text-2xl text-sky-900 tabular-nums dark:text-sky-100">
                    {contentAnalytics?.scheduled_events || 0}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                  <div className="flex min-w-0 items-center gap-3">
                    <CalendarX className="h-5 w-5 shrink-0 text-amber-600" />
                    <div className="min-w-0">
                      <div className="font-medium text-amber-950 text-sm dark:text-amber-100">
                        Postponed Events
                      </div>
                      <div className="text-amber-700 text-xs dark:text-amber-300">
                        Rescheduled or paused
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 font-bold text-2xl text-amber-900 tabular-nums dark:text-amber-100">
                    {postponedEvents}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <div className="flex min-w-0 items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    <div className="min-w-0">
                      <div className="font-medium text-emerald-950 text-sm dark:text-emerald-100">
                        Completed Events
                      </div>
                      <div className="text-emerald-700 text-xs dark:text-emerald-300">
                        Successfully finished
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 font-bold text-2xl text-emerald-900 tabular-nums dark:text-emerald-100">
                    {doneEvents}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recent">
          <Card className="border-border/70 shadow-xs">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-base sm:text-lg">
                <Clock className="h-4 w-4 text-primary" />
                Recent Visitor Activity
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Latest recorded page visits across your public website
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
                {recentVisits?.map((visit) => (
                  <div
                    className="flex flex-col gap-1.5 rounded-xl border border-border/70 bg-muted/20 p-3 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:justify-between"
                    key={visit.id}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium text-sm">
                          {formatPagePath(visit.page_path)}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {format(
                            new Date(visit.visited_at),
                            "MMM dd, yyyy · h:mm a"
                          )}
                        </div>
                      </div>
                    </div>
                    <Badge
                      className="ml-11 w-fit max-w-[200px] truncate rounded-full text-xs sm:ml-0"
                      variant="secondary"
                    >
                      {formatReferrerHost(visit.referrer)}
                    </Badge>
                  </div>
                ))}
                {(!recentVisits || recentVisits.length === 0) && (
                  <div className="py-10 text-center text-muted-foreground text-sm">
                    No recent visitor activity recorded yet.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
