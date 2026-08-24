import { Skeleton } from "@/components/ui/skeleton";
import { YoutuberGridSkeleton } from "@/components/channels/youtuber-grid-skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col">
        <Skeleton className="h-36 w-full rounded-xl sm:h-52" />
        <div className="flex flex-col gap-4 px-1 sm:flex-row sm:items-end sm:gap-6">
          <Skeleton className="-mt-12 size-24 shrink-0 rounded-full ring-4 ring-background sm:size-28" />
          <div className="flex flex-1 flex-col gap-2 pt-2">
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-5 w-48" />
          </div>
        </div>
      </div>
      <YoutuberGridSkeleton count={3} />
    </div>
  );
}
