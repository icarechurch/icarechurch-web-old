import { careItems } from "@/shared/constants/care";

export function CareGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {careItems.map((item) => (
        <div
          className="flex flex-col justify-between bg-white p-7 transition-colors duration-200 hover:bg-church-cream/60"
          key={item.letter}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold font-display text-3xl text-church-navy">
              {item.letter}
            </span>
            <item.icon
              aria-hidden="true"
              className="h-5 w-5 text-church-orange"
              strokeWidth={1.75}
            />
          </div>

          <div className="mt-10">
            <h3 className="mb-2 font-sans font-semibold text-church-navy text-lg">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
