import { format } from "date-fns";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Activity,
  CalendarDays,
  Download,
  FileText,
  Filter,
  ListChecks,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";
import {
  DATE_PRESETS,
  formatActionType,
  ITEMS_PER_PAGE,
} from "@/admin/activity-logs/logging.constants";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { AdminStatCard } from "@/admin/components/AdminStatCard";
import {
  type LogFilters,
  logActivity,
  useClearLogs,
  useLogActionTypes,
  useLogSummary,
  useLogs,
} from "@/domains/activity-logs/hooks/useActivityLogs";
import { LOG_ACTION_TYPES } from "@/domains/activity-logs/model/logging.types";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { useToast } from "@/shared/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Calendar as CalendarComponent } from "@/shared/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

export function AdminLogsPage() {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [filters, setFilters] = useState<LogFilters>({
    limit: ITEMS_PER_PAGE,
    offset: 0,
  });
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({ from: undefined, to: undefined });

  const { data: logsData, isLoading, refetch } = useLogs(filters);
  const { data: actionTypes } = useLogActionTypes();
  const { data: summary } = useLogSummary();
  const { clearLogs, isClearing } = useClearLogs();

  const logs = logsData?.logs || [];
  const totalCount = logsData?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
  const currentPage = Math.floor((filters.offset || 0) / ITEMS_PER_PAGE) + 1;

  const handleDateRangeChange = useCallback(
    (from: Date | undefined, to: Date | undefined) => {
      setDateRange({ from, to });
      setFilters((prev) => ({
        ...prev,
        startDate: from,
        endDate: to,
        offset: 0,
      }));
    },
    []
  );

  const applyDatePreset = useCallback(
    (preset: (typeof DATE_PRESETS)[number]) => {
      const { start, end } = preset.getValue();
      handleDateRangeChange(start, end);
    },
    [handleDateRangeChange]
  );

  const clearDateFilter = useCallback(() => {
    setDateRange({ from: undefined, to: undefined });
    setFilters((prev) => ({
      ...prev,
      startDate: undefined,
      endDate: undefined,
      offset: 0,
    }));
  }, []);

  const handleActionTypeChange = useCallback((value: string) => {
    setFilters((prev) => ({
      ...prev,
      actionType: value === "all" ? undefined : value,
      offset: 0,
    }));
  }, []);

  const goToPage = useCallback((page: number) => {
    setFilters((prev) => ({
      ...prev,
      offset: (page - 1) * ITEMS_PER_PAGE,
    }));
  }, []);

  const exportToPDF = useCallback(async () => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      let yPosition = 15;

      try {
        const logoResponse = await fetch("/icc logo no bg.png");
        const logoBlob = await logoResponse.blob();
        const logoUrl = URL.createObjectURL(logoBlob);
        const img = new Image();
        img.src = logoUrl;
        doc.addImage(logoUrl, "PNG", 14, yPosition, 20, 20);
      } catch {
        // Continue without logo if unavailable
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("I Care Center", 40, yPosition + 5);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text("The Refuge Church", 40, yPosition + 12);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text("Activity Logs Report", 40, yPosition + 18);

      yPosition += 35;

      doc.setDrawColor(41, 128, 185);
      doc.line(14, yPosition, pageWidth - 14, yPosition);
      yPosition += 8;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);

      const dateInfo = dateRange.from
        ? `${format(dateRange.from, "MMM dd, yyyy")} - ${dateRange.to ? format(dateRange.to, "MMM dd, yyyy") : "Present"}`
        : "All Dates";

      const metadataText = [
        { label: "Date Range:", value: dateInfo },
        {
          label: "Generated:",
          value: format(new Date(), "MMM dd, yyyy HH:mm"),
        },
        { label: "Total Records:", value: totalCount.toString() },
      ];

      for (const item of metadataText) {
        doc.setFont("helvetica", "bold");
        doc.text(item.label, 14, yPosition);
        doc.setFont("helvetica", "normal");
        doc.text(item.value, 50, yPosition);
        yPosition += 6;
      }

      yPosition += 4;

      autoTable(doc, {
        startY: yPosition,
        head: [["Date/Time", "Action", "Description", "User", "Entity"]],
        body: logs.map((log) => [
          format(new Date(log.created_at), "MMM dd, yyyy HH:mm"),
          formatActionType(log.action_type),
          log.action_description || "-",
          log.user_email || "System",
          log.entity_type ? `${log.entity_type}` : "-",
        ]),
        styles: {
          fontSize: 8,
          cellPadding: 4,
          textColor: 0,
        },
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: "bold",
          halign: "left",
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { left: 14, right: 14 },
        didDrawPage(data) {
          const footerY = pageHeight - 10;
          doc.setFontSize(8);
          doc.setTextColor(150, 150, 150);
          doc.text(`Page ${data.pageNumber}`, pageWidth / 2, footerY, {
            align: "center",
          });
          doc.text(
            "I Care Center - The Refuge Church",
            pageWidth / 2,
            pageHeight - 5,
            { align: "center" }
          );
        },
      });

      doc.save(`activity-logs-${format(new Date(), "yyyy-MM-dd")}.pdf`);

      await logActivity(LOG_ACTION_TYPES.EXPORT_LOGS, {
        description: `Exported ${totalCount} logs to PDF`,
        metadata: { totalCount, filters },
      });

      toast({
        title: "Export Successful",
        description: "Logs have been exported to PDF.",
      });
    } catch {
      toast({
        title: "Export Failed",
        description: "Failed to export logs to PDF.",
        variant: "destructive",
      });
    }
  }, [logs, dateRange, totalCount, filters, toast]);

  const handleClearLogs = useCallback(async () => {
    const success = await clearLogs();
    if (success) {
      await logActivity(LOG_ACTION_TYPES.CLEAR_LOGS, {
        description: `Cleared ${totalCount} logs`,
        metadata: { totalCount },
      });

      toast({
        title: "Logs Cleared",
        description: "All activity logs have been deleted.",
      });
      refetch();
    } else {
      toast({
        title: "Clear Failed",
        description: "Failed to clear logs. Please try again.",
        variant: "destructive",
      });
    }
  }, [clearLogs, totalCount, toast, refetch]);

  return (
    <div className="space-y-6 pb-6">
      <AdminPageHeader
        actions={
          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <Button
              className="flex-1 sm:flex-initial"
              onClick={() => refetch()}
              size="sm"
              variant="outline"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button
              className="flex-1 sm:flex-initial"
              disabled={logs.length === 0}
              onClick={exportToPDF}
              size="sm"
              variant="outline"
            >
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  className="flex-1 sm:flex-initial"
                  disabled={totalCount === 0 || isClearing}
                  size="sm"
                  variant="destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear All
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear All Logs?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete
                    all <strong>{totalCount}</strong> activity logs from the
                    database.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    onClick={handleClearLogs}
                  >
                    Yes, Clear All Logs
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        }
        badge={`${totalCount} records`}
        description="Audit staff actions, content updates, and system activity across the site."
        icon={FileText}
        title="Activity Logs"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <AdminStatCard
          icon={FileText}
          title="Total Logs"
          tone="primary"
          value={summary?.total || 0}
        />
        <AdminStatCard
          icon={Activity}
          title="Action Types"
          tone="sky"
          value={Object.keys(summary?.byActionType || {}).length}
        />
        <AdminStatCard
          icon={ListChecks}
          title="Showing Records"
          tone="emerald"
          value={`${logs.length} of ${totalCount}`}
        />
      </div>

      {/* Filters */}
      <Card className="border-border/70 shadow-xs">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 font-display text-base sm:text-lg">
            <Filter className="h-4 w-4 text-primary" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
            <div className="flex flex-col gap-1.5">
              <label className="font-medium text-xs sm:text-sm">
                Date Range
              </label>
              <div className="flex items-center gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      className="w-full justify-start text-left font-normal sm:w-[250px]"
                      variant="outline"
                    >
                      <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
                      {dateRange.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "MMM dd, yyyy")} -{" "}
                            {format(dateRange.to, "MMM dd, yyyy")}
                          </>
                        ) : (
                          format(dateRange.from, "MMM dd, yyyy")
                        )
                      ) : (
                        "Select date range"
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent align="start" className="w-auto p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="border-b p-2 md:border-r md:border-b-0">
                        <div className="space-y-1">
                          {DATE_PRESETS.map((preset) => (
                            <Button
                              className="w-full justify-start"
                              key={preset.label}
                              onClick={() => applyDatePreset(preset)}
                              size="sm"
                              variant="ghost"
                            >
                              {preset.label}
                            </Button>
                          ))}
                        </div>
                      </div>
                      <CalendarComponent
                        defaultMonth={dateRange.from}
                        mode="range"
                        numberOfMonths={isMobile ? 1 : 2}
                        onSelect={(range) =>
                          handleDateRangeChange(range?.from, range?.to)
                        }
                        selected={{ from: dateRange.from, to: dateRange.to }}
                      />
                    </div>
                  </PopoverContent>
                </Popover>
                {(dateRange.from || dateRange.to) && (
                  <Button
                    aria-label="Clear date range"
                    onClick={clearDateFilter}
                    size="icon"
                    variant="ghost"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-medium text-xs sm:text-sm">
                Action Type
              </label>
              <Select
                onValueChange={handleActionTypeChange}
                value={filters.actionType || "all"}
              >
                <SelectTrigger className="w-full sm:w-[220px]">
                  <SelectValue placeholder="All Actions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  {actionTypes?.map((type) => (
                    <SelectItem key={type} value={type}>
                      {formatActionType(type)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card className="border-border/70 shadow-xs">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 font-display text-base sm:text-lg">
            <FileText className="h-4 w-4 text-primary" />
            Activity Feed
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Showing {logs.length} of {totalCount} records
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <RefreshCw className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="mb-3 h-10 w-10 text-muted-foreground/60" />
              <p className="font-medium text-foreground">No logs found</p>
              <p className="mt-1 text-muted-foreground text-xs sm:text-sm">
                Activity will appear here as users interact with the
                application.
              </p>
            </div>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date/Time</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Entity</TableHead>
                      <TableHead>Page</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="whitespace-nowrap text-muted-foreground text-xs tabular-nums">
                          {format(
                            new Date(log.created_at),
                            "MMM dd, yyyy HH:mm"
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className="rounded-full border-primary/20 bg-primary/10 font-medium text-primary text-xs"
                            variant="outline"
                          >
                            {formatActionType(log.action_type)}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[220px] truncate text-sm">
                          {log.action_description || "-"}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {log.user_email || "System"}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {log.entity_type || "-"}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-xs">
                          {log.page_path || "-"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile View */}
              <div className="space-y-3 md:hidden">
                {logs.map((log) => (
                  <div
                    className="space-y-2.5 rounded-xl border border-border/70 bg-muted/20 p-3.5 text-card-foreground"
                    key={log.id}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        className="rounded-full border-primary/20 bg-primary/10 font-medium text-primary text-xs"
                        variant="outline"
                      >
                        {formatActionType(log.action_type)}
                      </Badge>
                      <span className="whitespace-nowrap text-[11px] text-muted-foreground tabular-nums">
                        {format(new Date(log.created_at), "MMM dd, HH:mm")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">
                        {log.action_description || "-"}
                      </p>
                      <p className="mt-0.5 text-muted-foreground text-xs">
                        By: {log.user_email || "System"}
                      </p>
                    </div>
                    {(log.entity_type || log.page_path) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 border-border/60 border-t pt-2 text-[11px] text-muted-foreground">
                        {log.entity_type && (
                          <span>Entity: {log.entity_type}</span>
                        )}
                        {log.page_path && (
                          <span className="max-w-full truncate">
                            Path: {log.page_path}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between border-border/60 border-t pt-4">
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    Page {currentPage} of {totalPages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      disabled={currentPage === 1}
                      onClick={() => goToPage(currentPage - 1)}
                      size="sm"
                      variant="outline"
                    >
                      Previous
                    </Button>
                    <Button
                      disabled={currentPage === totalPages}
                      onClick={() => goToPage(currentPage + 1)}
                      size="sm"
                      variant="outline"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
