"use client";

import { useEffect } from "react";

import { AssignmentsSection } from "@/components/dashboard/assignments-section";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { useAssignmentStore } from "@/store/assignment-store";

export default function DashboardPage() {
  const {
    assignments,
    stats,
    isLoading,
    error,
    fetchAssignments,
    fetchStats,
  } = useAssignmentStore();

  useEffect(() => {
    void fetchAssignments();
    void fetchStats();
  }, [fetchAssignments, fetchStats]);

  return (
    <DashboardLayout>
      <div className="space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
        <DashboardHeader
          title="Dashboard"
          description="Manage and review your assignments"
        />

        <StatsGrid stats={stats} isLoading={isLoading} />

        <AssignmentsSection
          assignments={assignments}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </DashboardLayout>
  );
}
