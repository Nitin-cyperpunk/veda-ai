import Link from "next/link";
import { FileText, PlusCircle, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title = "No assignments yet",
  description = "Create your first assignment to generate question papers with AI.",
  actionLabel = "Create Assignment",
  actionHref = "/create-assignment",
}: EmptyStateProps) {
  return (
    <Card className="border-dashed bg-muted/30">
      <CardHeader className="items-center text-center">
        <EmptyStateIllustration />
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription className="max-w-sm">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center pb-8">
        <Button render={<Link href={actionHref} />}>
          <PlusCircle className="size-4" />
          {actionLabel}
        </Button>
      </CardContent>
    </Card>
  );
}

function EmptyStateIllustration() {
  return (
    <div
      className="relative mx-auto mb-2 flex size-32 items-center justify-center"
      aria-hidden
    >
      <div className="absolute inset-0 rounded-full bg-muted" />
      <div className="absolute inset-3 rounded-full border border-dashed border-border" />
      <FileText className="relative size-12 text-muted-foreground" />
      <div className="absolute -right-1 -bottom-1 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm ring-4 ring-background">
        <Sparkles className="size-4" />
      </div>
    </div>
  );
}
