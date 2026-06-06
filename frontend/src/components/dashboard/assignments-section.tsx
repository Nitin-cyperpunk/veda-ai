import { AssignmentCard } from "@/components/dashboard/assignment-card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { Assignment } from "@/types/assignment";

interface AssignmentsSectionProps {
  assignments: Assignment[];
  isLoading: boolean;
  error: string | null;
}

export function AssignmentsSection({
  assignments,
  isLoading,
  error,
}: AssignmentsSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
          Recent Assignments
        </h2>
        {!isLoading && assignments.length > 0 ? (
          <span className="text-sm text-muted-foreground">
            {assignments.length} total
          </span>
        ) : null}
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {isLoading ? <AssignmentsSkeleton /> : null}

      {!isLoading && assignments.length === 0 ? <EmptyState /> : null}

      {!isLoading && assignments.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {assignments.map((assignment) => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function AssignmentsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="space-y-3 rounded-xl p-4 ring-1 ring-foreground/10">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
          <div className="flex justify-between pt-2">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}
