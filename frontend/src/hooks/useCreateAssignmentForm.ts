"use client";

import { useEffect, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useCreateAssignmentStore } from "@/store/create-assignment-store";
import {
  createAssignmentDefaultValues,
  createAssignmentSchema,
  type CreateAssignmentFormValues,
} from "@/types/assignment";

export function useCreateAssignmentForm() {
  const { setDraft, setUploadedFileName, setSubmitted, resetDraft } =
    useCreateAssignmentStore();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  const form = useForm<CreateAssignmentFormValues>({
    resolver: zodResolver(
      createAssignmentSchema,
    ) as Resolver<CreateAssignmentFormValues>,
    defaultValues: createAssignmentDefaultValues,
    mode: "onBlur",
  });

  useEffect(() => {
    const hydrateForm = () => {
      const persistedDraft = useCreateAssignmentStore.getState().draft;
      form.reset(persistedDraft);
      setIsHydrated(true);
    };

    if (useCreateAssignmentStore.persist.hasHydrated()) {
      hydrateForm();
      return;
    }

    return useCreateAssignmentStore.persist.onFinishHydration(hydrateForm);
  }, [form]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const subscription = form.watch((values) => {
      setDraft(values as CreateAssignmentFormValues);
    });

    return () => subscription.unsubscribe();
  }, [form, setDraft, isHydrated]);

  const handleFileChange = (file: File | null) => {
    setSelectedFile(file);
    setUploadedFileName(file?.name ?? null);
  };

  const handleSubmit = (values: CreateAssignmentFormValues) => {
    setDraft(values);
    setSubmitted(true);
  };

  const handleReset = () => {
    resetDraft();
    setSelectedFile(null);
    form.reset(createAssignmentDefaultValues);
  };

  return {
    form,
    selectedFile,
    isHydrated,
    handleFileChange,
    handleSubmit,
    handleReset,
  };
}
