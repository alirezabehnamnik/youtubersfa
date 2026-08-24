import { Skeleton } from "@/components/ui/skeleton";
import { YoutuberGridSkeleton } from "@/components/channels/youtuber-grid-skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-5 w-72" />
      </div>
      <Skeleton className="h-10 w-full" />
      <YoutuberGridSkeleton />
    </div>
  );
}
