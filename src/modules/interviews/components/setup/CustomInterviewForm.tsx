"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseIcon, ClipboardListIcon, CodeXmlIcon, Loader2Icon, MessagesSquareIcon, UsersIcon } from "lucide-react";
import { useId, useMemo } from "react";
import { type Control, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { RadioGroupField } from "@/shared/forms/RadioGroupField";
import { SelectField } from "@/shared/forms/SelectField";
import { TextAreaField } from "@/shared/forms/TextAreaField";

import {
  CUSTOM_INTERVIEW_COPY,
  CUSTOM_QUESTIONS_MAX,
  INTERVIEW_TYPE_LABELS,
  INTERVIEW_TYPE_OPTIONS,
  LEVEL_LABELS,
  LEVEL_OPTIONS,
  ROLE_LABELS,
  ROLE_OPTIONS,
} from "@/modules/interviews/constants";
import { customInterviewFormSchema } from "@/modules/interviews/schemas/interviews.schema";
import type {
  CustomInterviewFieldErrors,
  CustomInterviewFormValues,
  StartCustomInterviewRequest,
} from "@/modules/interviews/types/interviews.types";
import { cleanQuestionLines } from "@/modules/interviews/utils/custom.utils";
import { formatQuestionCount } from "@/modules/interviews/utils/format.utils";

import { SectionCard } from "./SectionCard";

type CustomInterviewFormProps = {
  isPending: boolean;
  /** Resolves with field errors to show, or nothing on success / when the error was already toasted. */
  onSubmit: (request: StartCustomInterviewRequest) => Promise<CustomInterviewFieldErrors | void>;
};

const TYPE_ICONS = { technical: CodeXmlIcon, behavioral: UsersIcon };
// One category covers the whole list, so "mixed" isn't offered.
const TYPE_OPTIONS = INTERVIEW_TYPE_OPTIONS.filter((option) => option.value !== "mixed").map((option) => ({
  ...option,
  icon: TYPE_ICONS[option.value as keyof typeof TYPE_ICONS],
}));

const notChosen = <span className="font-normal text-muted-foreground">Not chosen</span>;

/** Presentational setup screen for an interview made of the candidate's own questions. The container starts it. */
export function CustomInterviewForm({ isPending, onSubmit }: CustomInterviewFormProps) {
  const formId = useId();
  const form = useForm<CustomInterviewFormValues, unknown, StartCustomInterviewRequest>({
    resolver: zodResolver(customInterviewFormSchema),
    defaultValues: { role: undefined, level: undefined, interview_type: undefined, questions: "" },
    mode: "onTouched",
  });
  // The shared fields type `control` by the form's values alone; this form's output differs (the lines are an array).
  const control = form.control as unknown as Control<CustomInterviewFormValues>;
  const { errors, isSubmitting } = form.formState;
  const [role, level, interviewType, questions] = useWatch({
    control,
    name: ["role", "level", "interview_type", "questions"],
  });
  const count = useMemo(() => cleanQuestionLines(questions ?? "").length, [questions]);
  const isBusy = isPending || isSubmitting;

  const submit = form.handleSubmit(async (request) => {
    const fieldErrors = await onSubmit(request);
    if (!fieldErrors) {
      return;
    }
    for (const [field, message] of Object.entries(fieldErrors) as [keyof CustomInterviewFormValues, string][]) {
      form.setError(field, { message }, { shouldFocus: true });
    }
  });

  const summaryItems = [
    { label: "Role", value: role ? ROLE_LABELS[role] : notChosen },
    { label: "Level", value: level ? LEVEL_LABELS[level] : notChosen },
    { label: "Style", value: interviewType ? INTERVIEW_TYPE_LABELS[interviewType] : notChosen },
    { label: "Questions", value: formatQuestionCount(count) },
  ];

  return (
    // Same layout as the generated setup: form plus a sticky summary from `xl`, stacked below that.
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <form id={formId} noValidate onSubmit={submit} aria-busy={isBusy} className="@container min-w-0">
        <FieldSet disabled={isBusy} className="grid min-w-0 gap-6 @2xl:grid-cols-2">
          <SectionCard
            icon={ClipboardListIcon}
            title="Your questions"
            description="Paste the questions you were given. The interviewer asks them in this order."
            className="@2xl:col-span-2"
          >
            <TextAreaField
              name="questions"
              label={CUSTOM_INTERVIEW_COPY.questionsLabel}
              placeholder={CUSTOM_INTERVIEW_COPY.questionsPlaceholder}
              rows={8}
              className="min-h-48"
              register={form.register}
              error={errors.questions?.message}
              description={
                <span className="flex justify-between gap-4">
                  <span>{CUSTOM_INTERVIEW_COPY.questionsDescription}</span>
                  <span
                    className={cn("shrink-0 tabular-nums", count > CUSTOM_QUESTIONS_MAX && "text-destructive")}
                  >
                    {count} / {CUSTOM_QUESTIONS_MAX}
                  </span>
                </span>
              }
            />
          </SectionCard>

          <SectionCard
            icon={BriefcaseIcon}
            title="Role & level"
            description="The job you're interviewing for and your experience."
          >
            <SelectField
              name="role"
              label="Role"
              control={control}
              options={ROLE_OPTIONS}
              placeholder="Select a role"
              fullWidth
              error={errors.role?.message}
            />
            <RadioGroupField
              name="level"
              label="Level"
              control={control}
              options={LEVEL_OPTIONS}
              variant="segmented"
              disabled={isBusy}
              error={errors.level?.message}
            />
          </SectionCard>

          <SectionCard
            icon={MessagesSquareIcon}
            title="Interview style"
            description="What kind of questions these are."
          >
            <RadioGroupField
              name="interview_type"
              label="Question type"
              control={control}
              options={TYPE_OPTIONS}
              variant="cards"
              disabled={isBusy}
              error={errors.interview_type?.message}
            />
          </SectionCard>
        </FieldSet>
      </form>
      {/* Offset by the sticky app header so the panel never slides under it. */}
      <aside
        aria-label="Interview summary"
        className="flex flex-col gap-6 xl:sticky xl:top-[calc(var(--app-header-height)+1.5rem)]"
      >
        <Card>
          <CardHeader>
            <CardTitle>
              <h2 className="text-base font-semibold">Summary</h2>
            </CardTitle>
            <CardDescription>Check your choices before you start.</CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-3 text-sm">
              {summaryItems.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted-foreground">{item.label}</dt>
                  <dd className="text-right font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-3">
            <Button type="submit" form={formId} size="lg" className="h-11 w-full" disabled={isBusy}>
              {isBusy && <Loader2Icon aria-hidden className="animate-spin motion-reduce:animate-none" />}
              {isBusy ? CUSTOM_INTERVIEW_COPY.starting : CUSTOM_INTERVIEW_COPY.start}
            </Button>
            <p className="text-center text-xs text-muted-foreground">You can end the interview at any time.</p>
          </CardFooter>
        </Card>
      </aside>
    </div>
  );
}
