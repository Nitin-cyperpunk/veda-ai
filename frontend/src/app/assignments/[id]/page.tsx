"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { PaperHeader } from "@/components/question-paper/paper-header";
import { SectionCard } from "@/components/question-paper/section-card";
import { StudentInfoPanel } from "@/components/question-paper/student-info";
import { Button } from "@/components/ui/button";
import { useAssignmentSocket } from "@/hooks/useAssignmentSocket";
import { useSocketContext } from "@/providers/socket-provider";
import { useAssignmentStore } from "@/store/assignment-store";
import type { QuestionPaper } from "@/types/question-paper";

interface AssignmentDetailPageProps {
  params: Promise<{ id: string }>;
}

const emptyPaper = (id: string, title: string): QuestionPaper => ({
  id,
  assignmentId: id,
  title,
  durationMinutes: 60,
  totalMarks: 100,
  sections: [],
});

export default function AssignmentDetailPage({
  params,
}: AssignmentDetailPageProps) {
  const { id } = use(params);
  const { currentAssignment, isLoading, error, fetchAssignmentById } =
    useAssignmentStore();
  const { isConnected } = useSocketContext();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    void fetchAssignmentById(id);
  }, [id, fetchAssignmentById]);

  const handleProcessing = useCallback((payload: { message?: string }) => {
    setIsProcessing(true);
    setStatusMessage(payload.message ?? "Generating question paper...");
  }, []);

  const handleCompleted = useCallback(() => {
    setIsProcessing(false);
    setStatusMessage(null);
    void fetchAssignmentById(id);
  }, [fetchAssignmentById, id]);

  const handleFailed = useCallback((payload: { message: string }) => {
    setIsProcessing(false);
    setStatusMessage(payload.message);
  }, []);

  useAssignmentSocket({
    assignmentId: id,
    onProcessing: handleProcessing,
    onCompleted: handleCompleted,
    onFailed: handleFailed,
  });

  const paper = currentAssignment
    ? emptyPaper(id, currentAssignment.title)
    : null;

  return (
    <DashboardLayout>
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="flex items-center justify-between gap-4">
          <Button variant="ghost" render={<Link href="/" />}>
            <ArrowLeft className="size-4" />
            Back to Dashboard
          </Button>

          <span className="text-xs text-muted-foreground">
            Socket: {isConnected ? "Connected" : "Disconnected"}
          </span>
        </div>

        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading assignment...</p>
        ) : null}

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        {isProcessing ? (
          <div className="flex items-center gap-2 rounded-lg border bg-muted/40 p-4 text-sm">
            <Loader2 className="size-4 animate-spin" />
            {statusMessage ?? "Processing assignment..."}
          </div>
        ) : null}

        {!isProcessing && statusMessage ? (
          <p className="text-sm text-destructive">{statusMessage}</p>
        ) : null}

        {paper && currentAssignment ? (
          <div className="mx-auto max-w-4xl space-y-6">
            <PaperHeader paper={paper} />
            <StudentInfoPanel
              student={{ name: "", rollNumber: "", className: "" }}
            />

            <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
              Question paper sections will appear here once generated.
            </div>
          </div>
        ) : null}
      </div>
    </DashboardLayout>
  );
}
