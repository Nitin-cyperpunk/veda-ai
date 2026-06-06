import Link from "next/link";
import { CalendarDays } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Assignment } from "@/types/assignment";

interface AssignmentCardProps {
  assignment: Assignment;
}

const difficultyVariant = {
  easy: "secondary",
  medium: "default",
  hard: "destructive",
} as const;

export function AssignmentCard({ assignment }: AssignmentCardProps) {
  return (
    <Link href={`/assignments/${assignment.id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="line-clamp-1 text-base">
              {assignment.title}
            </CardTitle>
            <Badge variant={difficultyVariant[assignment.difficulty]}>
              {assignment.difficulty}
            </Badge>
          </div>
          <CardDescription className="line-clamp-2">
            {assignment.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
          <Badge variant="outline">{assignment.status}</Badge>
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" />
            {new Date(assignment.createdAt).toLocaleDateString()}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
