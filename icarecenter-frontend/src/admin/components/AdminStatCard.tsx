import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { cn } from "@/shared/lib/utils";

type StatTone = "primary" | "emerald" | "amber" | "sky" | "rose";

const TONE_CLASSES: Record<StatTone, string> = {
  primary: "bg-primary/10 text-primary border-primary/15",
  emerald: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  sky: "bg-sky-500/10 text-sky-600 border-sky-500/20",
  rose: "bg-rose-500/10 text-rose-600 border-rose-500/20",
};

interface AdminStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  tone?: StatTone;
  className?: string;
}

export function AdminStatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = "primary",
  className,
}: AdminStatCardProps) {
  return (
    <Card
      className={cn(
        "border-border/70 bg-card shadow-xs transition-all duration-200 hover:border-primary/25 hover:shadow-sm",
        className
      )}
    >
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="truncate font-medium text-muted-foreground text-xs uppercase tracking-wider">
              {title}
            </p>
            <p className="break-all font-bold text-2xl text-foreground tracking-tight tabular-nums sm:text-[1.75rem]">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border sm:h-10 sm:w-10",
              TONE_CLASSES[tone]
            )}
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </div>
        {subtitle && (
          <p className="mt-2.5 line-clamp-1 text-muted-foreground text-xs">
            {subtitle}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
