import { Clock, User, Users } from "lucide-react";
import type { Ministry } from "@/domains/ministries/model/ministries.types";

interface MinistryCardProps {
  ministry: Ministry;
}

const parseMeetingLines = (meetingTime: string) =>
  meetingTime
    .split(/[\n,;]+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

export function MinistryCard({ ministry }: MinistryCardProps) {
  const scheduleLines = ministry.meeting_time
    ? parseMeetingLines(ministry.meeting_time)
    : [];

  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-lg border border-border/80 bg-white transition-colors duration-200 hover:border-church-navy/35"
      id={ministry.id}
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-church-cream">
        {ministry.image_url ? (
          <img
            alt={ministry.name}
            className="h-full w-full object-cover"
            loading="lazy"
            src={ministry.image_url}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Users
              aria-hidden="true"
              className="h-10 w-10 text-church-navy/35"
              strokeWidth={1.5}
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display font-semibold text-church-navy text-xl">
            {ministry.name}
          </h3>
          {ministry.description && (
            <p className="mt-2.5 text-muted-foreground text-sm leading-relaxed">
              {ministry.description}
            </p>
          )}
        </div>

        {(ministry.leader || scheduleLines.length > 0) && (
          <div className="mt-6 space-y-2.5 border-border/60 border-t pt-4 text-sm">
            {ministry.leader && (
              <div className="flex items-start gap-2.5">
                <User
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-church-orange"
                />
                <span className="text-foreground/85">{ministry.leader}</span>
              </div>
            )}
            {scheduleLines.length > 0 && (
              <div className="flex items-start gap-2.5">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-church-orange"
                />
                <div className="space-y-0.5 text-muted-foreground">
                  {scheduleLines.map((line, index) => (
                    <p key={`${ministry.id}-schedule-${index}-${line}`}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
