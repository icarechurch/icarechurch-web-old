import { BookOpen, Target } from "lucide-react";

export function MissionVision() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
      <div className="flex flex-col justify-between bg-white p-8 md:p-10">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="font-bold font-display text-2xl text-church-navy md:text-3xl">
            Our Mission
          </h3>
          <Target
            aria-hidden="true"
            className="h-5 w-5 text-church-orange"
            strokeWidth={1.75}
          />
        </div>
        <p className="text-base text-muted-foreground leading-relaxed">
          The Refuge Church is determined to Share the Gospel, teach Biblical
          Truth, and encourage disciples to grow in Godly obedience until the
          return of our Lord Jesus Christ.
        </p>
      </div>

      <div className="flex flex-col justify-between bg-white p-8 md:p-10">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="font-bold font-display text-2xl text-church-navy md:text-3xl">
            Our Vision
          </h3>
          <BookOpen
            aria-hidden="true"
            className="h-5 w-5 text-church-orange"
            strokeWidth={1.75}
          />
        </div>
        <p className="text-base text-muted-foreground leading-relaxed">
          The Refuge Church is a unified Church body committed to be a
          reflection of God&apos;s love as a Refuge for the lost to come and be
          Cared for, Lifted up, and Encouraged to Grow in personal relationship
          with the Lord Jesus Christ for the Glory of God.
        </p>
      </div>
    </div>
  );
}
