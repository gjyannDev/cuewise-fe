import { Suspense } from "react";

import { requireUser } from "@/modules/auth/session/current-user.server";
import { CUSTOM_INTERVIEWER_ROUTE } from "@/modules/interviews/constants";

import { CustomInterviewContainer } from "./_components/CustomInterviewContainer";

export default function CustomInterviewerPage() {
  return (
    // Fills the shell's content area; the page title and description live in the shell header.
    <div className="flex w-full flex-col gap-6">
      {/* The session check reads cookies (request-time data), so it streams in behind a boundary. */}
      <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <CustomInterviewerContent />
      </Suspense>
    </div>
  );
}

async function CustomInterviewerContent() {
  await requireUser(CUSTOM_INTERVIEWER_ROUTE);
  return <CustomInterviewContainer />;
}
