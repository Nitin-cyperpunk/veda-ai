import { LucideIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const iconAccentVariants = cva(
  "flex size-10 shrink-0 items-center justify-center rounded-lg",
  {
    variants: {
      accent: {
        primary: "bg-primary/10 text-primary",
        success: "bg-secondary text-secondary-foreground",
        muted: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      accent: "primary",
    },
  },
);

interface StatsCardProps {
  title: string;
  value: number;
  description?: string;
  icon: LucideIcon;
  accent?: VariantProps<typeof iconAccentVariants>["accent"];
  isLoading?: boolean;
}

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  accent = "primary",
  isLoading = false,
}: StatsCardProps) {
  if (isLoading) {
    return <StatsCardSkeleton />;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <div className={cn(iconAccentVariants({ accent }))}>
          <Icon className="size-5" />
        </div>
      </CardHeader>
      {description ? (
        <CardContent className="pt-0">
          <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
      ) : null}
    </Card>
  );
}

function StatsCardSkeleton() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-16" />
        </div>
        <Skeleton className="size-10 rounded-lg" />
      </CardHeader>
      <CardContent className="pt-0">
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );
}
