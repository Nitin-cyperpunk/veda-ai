"use client";

import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

import { AssignmentForm } from "@/components/assignment/assignment-form";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCreateAssignmentForm } from "@/hooks/useCreateAssignmentForm";
import { useCreateAssignmentStore } from "@/store/create-assignment-store";

export default function CreateAssignmentPage() {
  const { isSubmitted } = useCreateAssignmentStore();
  const { form, selectedFile, isHydrated, handleFileChange, handleSubmit, handleReset } =
    useCreateAssignmentForm();

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="space-y-4">
            <Button variant="ghost" size="sm" render={<Link href="/" />}>
              <ArrowLeft className="size-4" />
              Back to Dashboard
            </Button>

            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Create Assignment
              </h1>
              <p className="text-sm text-muted-foreground sm:text-base">
                Configure your assignment details. Progress is saved automatically.
              </p>
            </div>
          </div>

          {isSubmitted ? (
            <div
              role="status"
              className="flex items-start gap-3 rounded-lg border border-border bg-secondary/50 p-4"
            >
              <CheckCircle2
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden
              />
              <div className="space-y-1">
                <p className="font-medium">Assignment saved locally</p>
                <p className="text-sm text-muted-foreground">
                  Your form data is stored in the browser. API integration will
                  be added in a future step.
                </p>
              </div>
            </div>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle>Assignment Configuration</CardTitle>
              <CardDescription>
                All required fields are marked with an asterisk
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!isHydrated ? (
                <p className="text-sm text-muted-foreground">Loading saved draft...</p>
              ) : (
                <AssignmentForm
                  form={form}
                  selectedFile={selectedFile}
                  onFileChange={handleFileChange}
                  onSubmit={handleSubmit}
                  onReset={handleReset}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
