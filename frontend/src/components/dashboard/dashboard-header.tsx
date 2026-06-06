import Link from "next/link";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function DashboardHeader({
  title,
  description,
  actionLabel = "Create Assignment",
  actionHref = "/create-assignment",
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>

      <Button
        render={<Link href={actionHref} />}
        className="w-full sm:w-auto"
      >
        <PlusCircle className="size-4" />
        {actionLabel}
      </Button>
    </div>
  );
}
