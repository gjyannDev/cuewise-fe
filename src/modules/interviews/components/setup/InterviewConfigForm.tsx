"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BriefcaseIcon,
  CodeXmlIcon,
  FileTextIcon,
  FileUserIcon,
  LayersIcon,
  ListChecksIcon,
  ListOrderedIcon,
  Loader2Icon,
  MessagesSquareIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { CheckBoxFieldWithDescription } from "@/shared/forms/CheckBoxFieldWithDescription";
import { InputWithActionField } from "@/shared/forms/InputWithActionField";
import { RadioGroupField } from "@/shared/forms/RadioGroupField";
import { SelectField } from "@/shared/forms/SelectField";
import { TextAreaField } from "@/shared/forms/TextAreaField";
import { LoadingOverlay } from "@/shared/ui/LoadingOverlay";

import {
  DEFAULT_START_VALUES,
  DURATION_MINUTES_OPTIONS,
  INTERVIEW_TYPE_LABELS,
  INTERVIEW_TYPE_OPTIONS,
  JOB_DESCRIPTION_MAX_LENGTH,
  JOB_DESCRIPTION_PLACEHOLDER,
  JOB_IMPORT_TRUNCATED_MESSAGE,
  JOB_LINK_ACTION_LABEL,
  JOB_LINK_DESCRIPTION,
  JOB_LINK_LABEL,
  JOB_LINK_PLACEHOLDER,
  LEVEL_LABELS,
  LEVEL_OPTIONS,
  ROLE_LABELS,
  ROLE_OPTIONS,
  SETUP_FORMAT_HINT_COPY,
  SETUP_LOADING_COPY,
  SETUP_RESUME_COPY,
} from "@/modules/interviews/constants";
import {
  type JobImportActions,
  useJobDescriptionImport,
} from "@/modules/interviews/hooks/use-job-description-import";
import { startInterviewFormSchema } from "@/modules/interviews/schemas/interviews.schema";
import type {
  ResumeStatus,
  StartInterviewFieldErrors,
  StartInterviewFormValues,
  StartInterviewRequest,
} from "@/modules/interviews/types/interviews.types";
import { formatDurationMinutes } from "@/modules/interviews/utils/format.utils";
import {
  RESUME_PROVIDER_NOTICE,
  RESUME_ROUTE,
} from "@/modules/profile/constants";

import { SectionCard } from "./SectionCard";

type InterviewConfigFormProps = {
  isPending: boolean;
  /** Resolves with field errors to show, or nothing on success / when the error was already toasted. */
  onSubmit: (
    request: StartInterviewRequest,
  ) => Promise<StartInterviewFieldErrors | void>;
  /** Fills the job description from a posting link or a whole pasted page (the container owns the requests). */
  jobImport: JobImportActions;
  /** Whether a résumé profile is stored: only then can the interview use it. */
  resumeStatus: ResumeStatus;
};

const TYPE_ICONS = {
  technical: CodeXmlIcon,
  behavioral: UsersIcon,
  mixed: LayersIcon,
};
const TYPE_OPTIONS = INTERVIEW_TYPE_OPTIONS.map((option) => ({
  ...option,
  icon: TYPE_ICONS[option.value],
}));

const notChosen = (
  <span className="font-normal text-muted-foreground">Not chosen</span>
);

/** Presentational setup screen: the form plus a live summary with the Start button. The container starts the interview. */
export function InterviewConfigForm({
  isPending,
  onSubmit,
  jobImport,
  resumeStatus,
}: InterviewConfigFormProps) {
  const formId = useId();
  const form = useForm<
    StartInterviewFormValues,
    unknown,
    StartInterviewRequest
  >({
    resolver: zodResolver(startInterviewFormSchema),
    defaultValues: DEFAULT_START_VALUES,
    mode: "onTouched",
  });
  const { errors, isSubmitting } = form.formState;
  const [
    role,
    level,
    interviewType,
    durationMinutes,
    jobDescription,
    useProfile,
  ] = useWatch({
    control: form.control,
    name: [
      "role",
      "level",
      "interview_type",
      "duration_minutes",
      "job_description",
      "use_profile",
    ],
  });
  const jobDescriptionLength = jobDescription?.length ?? 0;
  const { setValue, setFocus } = form;
  // The form owns the toggle's value, so it can't be derived: when the résumé goes away (deleted in another tab, or a
  // PROFILE_REQUIRED start), switch it off so a disabled box never stays checked. The field error is kept.
  useEffect(() => {
    if (resumeStatus !== "available") {
      setValue("use_profile", false);
    }
  }, [resumeStatus, setValue]);
  const setJobDescription = useCallback(
    (text: string) =>
      setValue("job_description", text, {
        shouldDirty: true,
        shouldValidate: true,
      }),
    [setValue],
  );
  const focusJobDescription = useCallback(
    () => setFocus("job_description"),
    [setFocus],
  );
  const importer = useJobDescriptionImport({
    ...jobImport,
    jobDescription: jobDescription ?? "",
    setJobDescription,
    focusJobDescription,
  });
  // An import in progress locks the form and Start: starting now would send a half-filled job description.
  const isStarting = isPending || isSubmitting;
  const isBusy = isStarting || importer.isImporting;
  const loading = isStarting
    ? SETUP_LOADING_COPY.start
    : importer.isImportingLink
      ? SETUP_LOADING_COPY.importLink
      : importer.isImportingPaste
        ? SETUP_LOADING_COPY.importPaste
        : null;

  const submit = form.handleSubmit(async (request) => {
    const fieldErrors = await onSubmit(request);
    if (!fieldErrors) {
      return;
    }
    for (const [field, message] of Object.entries(fieldErrors) as [
      keyof StartInterviewFormValues,
      string,
    ][]) {
      form.setError(field, { message }, { shouldFocus: true });
    }
  });

  const summaryItems = [
    { label: "Role", value: role ? ROLE_LABELS[role] : notChosen },
    { label: "Level", value: level ? LEVEL_LABELS[level] : notChosen },
    {
      label: "Style",
      value: interviewType ? INTERVIEW_TYPE_LABELS[interviewType] : notChosen,
    },
    {
      label: "Length",
      value: durationMinutes
        ? formatDurationMinutes(durationMinutes)
        : notChosen,
    },
    {
      label: "Job description",
      value: jobDescription?.trim() ? "Added" : notChosen,
    },
    { label: "Résumé", value: useProfile ? "Used" : notChosen },
  ];

  return (
    // Form plus a sticky summary from `xl` (the sidebar takes ~16rem); stacked, form first, below that.
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      {/* @container: the grid follows the form column's width (which the sidebar and summary panel squeeze), not the viewport. */}
      <form
        id={formId}
        noValidate
        onSubmit={submit}
        aria-busy={isBusy}
        className="@container min-w-0"
      >
        <FieldSet
          disabled={isBusy}
          className="grid min-w-0 gap-6 @2xl:grid-cols-2"
        >
          <SectionCard
            icon={BriefcaseIcon}
            title="Role & level"
            description="The job you're interviewing for and your experience."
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
            icon={ListOrderedIcon}
            title="Length"
            description="Pick the time you have; the interview fits it."
          >
            <RadioGroupField
              name="duration_minutes"
              label="How long do you have?"
              control={form.control}
              options={DURATION_MINUTES_OPTIONS}
              variant="segmented"
              disabled={isBusy}
              error={errors.duration_minutes?.message}
            />
          </SectionCard>

          <SectionCard
            icon={MessagesSquareIcon}
            title="Interview style"
            description="What kind of questions you want to practice."
            className="@2xl:col-span-2"
          >
            <RadioGroupField
              name="interview_type"
              label="Question type"
              control={form.control}
              options={TYPE_OPTIONS}
              variant="cards"
              disabled={isBusy}
              error={errors.interview_type?.message}
            />
          </SectionCard>

          <SectionCard
            icon={FileTextIcon}
            title="Job description"
            description="Paste the posting to get questions closer to the real role."
            badge={<Badge variant="outline">Optional</Badge>}
            className="@2xl:col-span-2"
          >
            <InputWithActionField
              name="job_url"
              label={JOB_LINK_LABEL}
              description={JOB_LINK_DESCRIPTION}
              placeholder={JOB_LINK_PLACEHOLDER}
              type="url"
              value={importer.link}
              onChange={importer.setLink}
              actionLabel={JOB_LINK_ACTION_LABEL}
              onAction={() => void importer.importFromLink()}
              pending={importer.isImportingLink}
              disabled={isBusy}
              error={importer.linkError}
            />
            <TextAreaField
              name="job_description"
              label="Job posting"
              placeholder={JOB_DESCRIPTION_PLACEHOLDER}
              rows={5}
              className="min-h-32"
              register={form.register}
              error={
                errors.job_description?.message ?? importer.jobDescriptionError
              }
              onPaste={(event) => void importer.handlePaste(event)}
              busy={importer.isImportingPaste}
              description={
                <span className="flex justify-between gap-4">
                  <span>Used only to tailor your questions.</span>
                  <span
                    className={cn(
                      "shrink-0 tabular-nums",
                      jobDescriptionLength > JOB_DESCRIPTION_MAX_LENGTH &&
                        "text-destructive",
                    )}
                  >
                    {jobDescriptionLength} / {JOB_DESCRIPTION_MAX_LENGTH}
                  </span>
                </span>
              }
            />
            {/* Always rendered (empty when hidden), so screen readers announce the note when it appears. */}
            <p
              role="status"
              className="-mt-4 text-xs text-muted-foreground empty:hidden"
            >
              {importer.showTruncatedNote ? JOB_IMPORT_TRUNCATED_MESSAGE : null}
            </p>
          </SectionCard>

          <SectionCard
            icon={FileUserIcon}
            title="Your résumé"
            description="Get questions about your own projects and roles."
            badge={<Badge variant="outline">Optional</Badge>}
            className="@2xl:col-span-2"
          >
            <CheckBoxFieldWithDescription
              name="use_profile"
              control={form.control}
              checkboxLabel={SETUP_RESUME_COPY.toggleLabel}
              description={RESUME_PROVIDER_NOTICE}
              disabled={isBusy || resumeStatus !== "available"}
              error={errors.use_profile?.message}
            />
            {resumeStatus !== "available" && (
              <p role="status" className="-mt-4 text-sm text-muted-foreground">
                {resumeStatus === "checking" && SETUP_RESUME_COPY.checking}
                {resumeStatus === "error" && SETUP_RESUME_COPY.checkFailed}
                {resumeStatus === "missing" && (
                  <>
                    {SETUP_RESUME_COPY.missing}{" "}
                    <Link
                      href={RESUME_ROUTE}
                      className="font-medium text-primary-text underline underline-offset-4"
                    >
                      {SETUP_RESUME_COPY.uploadLink}
                    </Link>
                  </>
                )}
              </p>
            )}
          </SectionCard>

          <SectionCard
            icon={ListChecksIcon}
            title={SETUP_FORMAT_HINT_COPY.title}
            description={SETUP_FORMAT_HINT_COPY.description}
            badge={<Badge variant="outline">Optional</Badge>}
            className="@2xl:col-span-2"
          >
            <CheckBoxFieldWithDescription
              name="show_format_hint"
              control={form.control}
              checkboxLabel={SETUP_FORMAT_HINT_COPY.toggleLabel}
              description={SETUP_FORMAT_HINT_COPY.toggleDescription}
              disabled={isBusy}
              error={errors.show_format_hint?.message}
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
            <CardDescription>
              Check your choices before you start.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-3 text-sm">
              {summaryItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-muted-foreground">{item.label}</dt>
                  <dd className="text-right font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-3">
            <Button
              type="submit"
              form={formId}
              size="lg"
              className="h-11 w-full"
              disabled={isBusy}
            >
              {isStarting && (
                <Loader2Icon
                  aria-hidden
                  className="animate-spin motion-reduce:animate-none"
                />
              )}
              {isStarting ? "Preparing your questions…" : "Start AI Interview"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              You can end the interview at any time.
            </p>
          </CardFooter>
        </Card>
      </aside>
      {/* Blocks the whole screen while it must wait: starting the interview, or importing the job description. */}
      <LoadingOverlay
        open={loading !== null}
        title={loading?.title ?? ""}
        description={loading?.description}
      />
    </div>
  );
}
