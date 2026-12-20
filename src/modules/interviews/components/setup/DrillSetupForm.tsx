"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseIcon, ListChecksIcon, Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FieldSet } from "@/components/ui/field";
import { RadioGroupField } from "@/shared/forms/RadioGroupField";
import { SelectField } from "@/shared/forms/SelectField";
import { LoadingOverlay } from "@/shared/ui/LoadingOverlay";

import {
  DEFAULT_DRILL_VALUES,
  DRILL_SETUP_COPY,
  DRILL_TYPE_OPTIONS,
  LEVEL_OPTIONS,
  ROLE_OPTIONS,
} from "../../constants";
import { drillRequestSchema } from "../../schemas/interviews.schema";
import type { DrillRequest } from "../../types/interviews.types";
import { SectionCard } from "./SectionCard";

type DrillSetupFormProps = {
  isPending: boolean;
  /** Starts the drill; errors are shown by the container, so this only has to resolve. */
  onSubmit: (request: DrillRequest) => Promise<void>;
};

/** Presentational setup for a drill (AF4b): role, level and the format to practise. The container starts it. */
export function DrillSetupForm({ isPending, onSubmit }: DrillSetupFormProps) {
  const form = useForm<DrillRequest>({
    resolver: zodResolver(drillRequestSchema),
    defaultValues: DEFAULT_DRILL_VALUES,
    mode: "onTouched",
  });
  const { errors, isSubmitting } = form.formState;
  const isBusy = isPending || isSubmitting;

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      aria-busy={isBusy}
      className="@container flex min-w-0 flex-col gap-6"
    >
      <FieldSet disabled={isBusy} className="grid min-w-0 gap-6">
        <SectionCard
          icon={BriefcaseIcon}
          title={DRILL_SETUP_COPY.roleTitle}
          description={DRILL_SETUP_COPY.roleDescription}
        >
          <SelectField
            name="role"
            label="Role"
            control={form.control}
            options={ROLE_OPTIONS}
            placeholder="Select a role"
            fullWidth
            error={errors.role?.message}
          />
          <RadioGroupField
            name="level"
            label="Level"
            control={form.control}
            options={LEVEL_OPTIONS}
            variant="segmented"
            disabled={isBusy}
            error={errors.level?.message}
          />
        </SectionCard>

        <SectionCard
          icon={ListChecksIcon}
          title={DRILL_SETUP_COPY.typeTitle}
          description={DRILL_SETUP_COPY.typeDescription}
        >
          <RadioGroupField
            name="drill_type"
            label={DRILL_SETUP_COPY.typeLabel}
            control={form.control}
            options={DRILL_TYPE_OPTIONS}
            variant="cards"
            disabled={isBusy}
            error={errors.drill_type?.message}
          />
        </SectionCard>
      </FieldSet>

      <Button
        type="submit"
        size="lg"
        className="h-11 w-full sm:w-fit"
        disabled={isBusy}
      >
        {isBusy && (
          <Loader2Icon
            aria-hidden
            className="animate-spin motion-reduce:animate-none"
          />
        )}
        {isBusy ? DRILL_SETUP_COPY.submitting : DRILL_SETUP_COPY.submit}
      </Button>

      <LoadingOverlay
        open={isBusy}
        title={DRILL_SETUP_COPY.loading.title}
        description={DRILL_SETUP_COPY.loading.description}
      />
    </form>
  );
}
