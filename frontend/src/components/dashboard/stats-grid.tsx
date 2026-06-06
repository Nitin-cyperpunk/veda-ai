import { CheckCircle2, FilePenLine, FileStack } from "lucide-react";

import type { AssignmentStats } from "@/types/assignment";

import { StatsCard } from "./stats-card";

interface StatsGridProps {
  stats: AssignmentStats | null;
  isLoading?: boolean;
}

const statItems = [
  {
    key: "total" as const,
    title: "Total Assignments",
    description: "All assignments created",
    icon: FileStack,
    accent: "primary" as const,
  },
  {
    key: "published" as const,
    title: "Published",
    description: "Live and ready to use",
    icon: CheckCircle2,
    accent: "success" as const,
  },
  {
    key: "draft" as const,
    title: "Drafts",
    description: "Pending review",
    icon: FilePenLine,
    accent: "muted" as const,
  },
];

export function StatsGrid({ stats, isLoading }: StatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {statItems.map(({ key, title, description, icon, accent }) => (
        <StatsCard
          key={key}
          title={title}
          value={stats?.[key] ?? 0}
          description={description}
          icon={icon}
          accent={accent}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}
