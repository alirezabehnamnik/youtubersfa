import { Skeleton } from "@/components/ui/skeleton";
import { YoutuberGridSkeleton } from "@/components/channels/youtuber-grid-skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <Skeleton className="size-20 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-48" />
        </div>
      </div>
      <YoutuberGridSkeleton count={3} />
    </div>
  );
}
