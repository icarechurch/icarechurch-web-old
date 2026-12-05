import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

interface GivingOptionCardProps {
  icon: ReactNode;
  iconBgColorClass?: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export const GivingOptionCard = ({
  icon,
  title,
  description,
  children,
  className,
}: GivingOptionCardProps) => (
  <div
    className={cn(
      "flex h-full flex-col rounded-lg border border-border/80 bg-white p-7 transition-colors duration-200 hover:border-church-navy/35 md:p-8",
      className
    )}
  >
    <div className="mb-6 flex items-start justify-between gap-4 border-border/60 border-b pb-5">
      <div>
        <h2 className="font-bold font-display text-2xl text-church-navy">
          {title}
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">{description}</p>
      </div>
      <div className="shrink-0 text-church-orange">{icon}</div>
    </div>
    <div className="flex flex-1 flex-col gap-5">{children}</div>
  </div>
);
