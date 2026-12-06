import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Clock, GripVertical, Pencil, Trash2, User, Users } from "lucide-react";
import { CARD_LABELS } from "@/admin/ministries/ministries.constants";
import type { Ministry } from "@/domains/ministries/model/ministries.types";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";

export function SortableMinistryCard({
  ministry,
  onEdit,
  onDelete,
}: {
  ministry: Ministry;
  onEdit: (m: Ministry) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: ministry.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <Card className="group flex h-full flex-col overflow-hidden border-border/70 shadow-xs transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
        <div className="relative h-32 w-full overflow-hidden bg-muted/40">
          {ministry.image_url ? (
            <img
              alt={ministry.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              src={ministry.image_url}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 via-primary/5 to-church-gold/30">
              <Users className="h-8 w-8 text-primary/40" />
            </div>
          )}
          <button
            {...attributes}
            {...listeners}
            aria-label={`Reorder ${ministry.name}`}
            className="absolute top-2.5 right-2.5 cursor-grab rounded-lg border border-white/20 bg-black/50 p-1.5 text-white backdrop-blur-xs transition-colors hover:bg-black/70 active:cursor-grabbing"
            type="button"
          >
            <GripVertical className="h-4 w-4" />
          </button>
        </div>

        <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
          <CardTitle className="font-display text-base leading-snug sm:text-lg">
            {ministry.name}
          </CardTitle>
          <div className="flex shrink-0 gap-1">
            <Button
              aria-label={`Edit ${ministry.name}`}
              className="h-8 w-8"
              onClick={() => onEdit(ministry)}
              size="icon"
              variant="ghost"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              aria-label={`Delete ${ministry.name}`}
              className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onDelete(ministry.id)}
              size="icon"
              variant="ghost"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="mt-auto space-y-2 pt-0 text-muted-foreground text-xs sm:text-sm">
          {ministry.leader && (
            <div className="flex items-center gap-2 text-foreground/85">
              <User className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate">
                {CARD_LABELS.LEADER}: {ministry.leader}
              </span>
            </div>
          )}
          {ministry.meeting_time && (
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 space-y-0.5">
                {ministry.meeting_time
                  .split(/[\n,;]+/)
                  .map((line) => line.trim())
                  .filter((line) => line.length > 0)
                  .map((line, index) => (
                    <p className="truncate" key={`${line}-${index}`}>
                      {line}
                    </p>
                  ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
