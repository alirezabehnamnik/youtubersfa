import { Skeleton } from "@/components/ui/skeleton";

export function YoutuberGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
          <Skeleton className="h-28 w-full rounded-none" />
          <div className="flex flex-col gap-3 px-4 pb-4">
            <Skeleton className="-mt-10 size-20 shrink-0 rounded-full ring-4 ring-card" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
